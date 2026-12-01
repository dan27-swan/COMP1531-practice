#!/usr/bin/env python3
"""
check.py - autotests for the COMP1531 exam practice set.

  python3 check.py                list every topic and problem
  python3 check.py 06             run every problem in topic 06
  python3 check.py 06 q2          run one problem   (also: 06/q2, 06.q2)
  python3 check.py all            run everything and print a summary table
  python3 check.py 06 q2 -v       show every failing test, not just the first 3

What each kind of problem checks (like the exam's `npm run tsc`, `npm run lint`, `npm run test`):
  code         type-checks (tsc), runs the autotests, checks restrictions; lint is a warning only
  server       as above, but starts YOUR server on a free port first (PORT env var) and runs HTTP tests
  tests        runs the tests YOU wrote: they must pass, reach the coverage target, and/or catch buggy versions
  http-tests   starts the given server under c8, runs YOUR HTTP tests, measures server coverage
  written      checks answers against stored hashes (it never shows the answers)
  short        short answers: checks you wrote something; marking is by the tutor agent or the rubric

Run `npm install` once in this folder before the first check.
Like the real autotests, passing these doesn't guarantee your answer is right. Test your own edge cases too.
"""

import hashlib
import json
import os
import re
import shutil
import signal
import socket
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.abspath(__file__))
BIN = os.path.join(ROOT, "node_modules", ".bin")
TMP_ROOT = os.path.join(ROOT, ".tmp")
CHECK_CONFIG = os.path.join(ROOT, ".tools", "vitest.check.config.ts")
SALT = "comp1531-practice"
COLOUR = sys.stdout.isatty() and os.environ.get("NO_COLOR") is None


def c(text, code):
    return f"\033[{code}m{text}\033[0m" if COLOUR else text


def green(t):
    return c(t, "32")


def red(t):
    return c(t, "31")


def yellow(t):
    return c(t, "33")


def bold(t):
    return c(t, "1")


def dim(t):
    return c(t, "2")


TICK, CROSS, NOTE = green("✓"), red("✗"), yellow("•")

# --------------------------------------------------------------------------
# written-answer normalisation (shared with the answer keys)
# --------------------------------------------------------------------------


def normalise(answer, mode="exact"):
    a = answer.strip().lower()
    a = a.strip("`\"' ")
    a = re.sub(r"\s+", " ", a)
    a = re.sub(r"\s*,\s*", ",", a)
    a = a.rstrip(".")
    if mode == "letters":
        a = "".join(sorted(set(ch for ch in a.upper() if ch.isalpha())))
    elif mode == "int":
        b = a.replace("_", "").replace(" ", "").replace("%", "")
        try:
            a = str(int(float(b))) if re.fullmatch(r"[+-]?\d+(\.0+)?", b) else b
        except ValueError:
            pass
    elif mode == "nospace":
        a = a.replace(" ", "")
    elif mode == "unordered":
        a = ",".join(sorted(x for x in re.split(r"[,\s]+", a) if x))
    return a


def answer_hash(qid, part, answer, mode="exact"):
    return hashlib.sha256(f"{SALT}:{qid}:{part}:{normalise(answer, mode)}".encode()).hexdigest()[:16]


# --------------------------------------------------------------------------
# finding topics and problems
# --------------------------------------------------------------------------


def topics():
    out = []
    for name in sorted(os.listdir(ROOT)):
        path = os.path.join(ROOT, name)
        if re.match(r"^\d\d_", name) and os.path.isfile(os.path.join(path, "tests.json")):
            with open(os.path.join(path, "tests.json")) as f:
                spec = json.load(f)
            out.append((name[:2], name, path, spec))
    return out


def find(args):
    all_topics = topics()
    if not args:
        return None
    if args == ["all"]:
        return [(n, p, s, pid) for _, n, p, s in all_topics for pid in s["order"]]
    words = []
    for a in args:
        words.extend(re.split(r"[/.]", a) if re.match(r"^\d\d[/.]", a) else [a])
    num = words[0]
    if re.match(r"^\d{1,2}$", num):
        num = num.zfill(2)
        for tnum, name, path, spec in all_topics:
            if tnum == num:
                pids = spec["order"]
                if len(words) > 1:
                    want = words[1].lower()
                    pids = [p for p in pids if p == want or spec["problems"][p]["name"] == want or p == "q" + want]
                    if not pids:
                        sys.exit(f"no problem '{words[1]}' in topic {num} (try: {', '.join(spec['order'])})")
                return [(name, path, spec, p) for p in pids]
        sys.exit(f"no topic {num}")
    hits = []
    for tnum, name, path, spec in all_topics:
        for pid, prob in spec["problems"].items():
            files = [os.path.basename(f) for f in prob.get("student_files", [])] + [prob["name"]]
            if num in files or num == f"{pid}_{prob['name']}":
                hits.append((name, path, spec, pid))
    if not hits:
        sys.exit(f"couldn't find '{num}'. Run `python3 check.py` to list problems.")
    return hits


# --------------------------------------------------------------------------
# running node tools
# --------------------------------------------------------------------------


def tool(name):
    path = os.path.join(BIN, name)
    if not os.path.exists(path):
        sys.exit(red(f"can't find node_modules/.bin/{name}. Run `npm install` in {ROOT} first."))
    return path


def run(cmd, env=None, timeout=120, cwd=ROOT):
    full_env = dict(os.environ)
    full_env["NO_COLOR"] = "1"
    full_env["FORCE_COLOR"] = "0"
    if env:
        full_env.update(env)
    try:
        p = subprocess.run(cmd, cwd=cwd, env=full_env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=timeout)
        return p.returncode, p.stdout.decode("utf-8", "replace")
    except subprocess.TimeoutExpired as e:
        out = (e.stdout or b"").decode("utf-8", "replace")
        return 124, out + f"\n(timed out after {timeout}s - an infinite loop, or a request that never got a response?)"


def new_tmp(prefix):
    os.makedirs(TMP_ROOT, exist_ok=True)
    return tempfile.mkdtemp(prefix=prefix, dir=TMP_ROOT)


def rel(path):
    return os.path.relpath(path, ROOT)


def strip_ts(src):
    """remove comments, strings and template text so restriction regexes only see code"""
    out, i, n = [], 0, len(src)
    while i < n:
        ch = src[i]
        if src.startswith("//", i):
            j = src.find("\n", i)
            i = n if j == -1 else j
        elif src.startswith("/*", i):
            j = src.find("*/", i + 2)
            i = n if j == -1 else j + 2
        elif ch in "'\"`":
            q, i = ch, i + 1
            while i < n and src[i] != q:
                i += 2 if src[i] == "\\" else 1
            i += 1
            out.append(' "" ')
        else:
            out.append(ch)
            i += 1
    return "".join(out)


def check_restrictions(topic_path, prob):
    broken = []
    for rule in prob.get("forbid", []):
        files = rule.get("files", prob.get("student_files", []))
        for f in files:
            path = os.path.join(topic_path, f)
            if not os.path.exists(path):
                continue
            with open(path, errors="replace") as fh:
                code = strip_ts(fh.read())
            if re.search(rule["pattern"], code):
                broken.append(f"{rule['message']} ({f})")
    return broken


def typecheck(files):
    """tsc on just these files (and whatever they import), using the folder's tsconfig"""
    tmp = new_tmp("tsc_")
    try:
        cfg = os.path.join(tmp, "tsconfig.json")
        with open(cfg, "w") as f:
            json.dump({"extends": os.path.join(ROOT, "tsconfig.json"),
                       "compilerOptions": {"types": ["node"], "typeRoots": [os.path.join(ROOT, "node_modules", "@types")]},
                       "files": [os.path.abspath(x) for x in files]}, f)
        code, out = run([tool("tsc"), "-p", cfg, "--pretty", "false"], timeout=120)
        lines = [l.replace(ROOT + os.sep, "") for l in out.strip().splitlines() if l.strip()]
        errors = [l for l in lines if "error TS" in l]
        return errors
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def lint(files):
    code, out = run([tool("eslint"), "--no-warn-ignored", "--format", "json", *[os.path.abspath(f) for f in files]], timeout=120)
    lines = []
    try:
        start = out.index("[")
        for f in json.loads(out[start:]):
            for m in f.get("messages", []):
                lines.append(f"{rel(f['filePath'])}:{m.get('line', 0)}:{m.get('column', 0)}: {m['message']} ({m.get('ruleId')})")
    except (ValueError, json.JSONDecodeError):
        pass
    return lines


def vitest(test_file, env=None, coverage=None, timeout=120):
    """run one test file; returns (passed, total, failures[], raw_output, coverage_summary or None)"""
    tmp = new_tmp("vt_")
    try:
        report = os.path.join(tmp, "report.json")
        cmd = [tool("vitest"), "run", "--config", CHECK_CONFIG, "--root", ROOT,
               "--reporter=json", f"--outputFile={report}", rel(test_file)]
        if coverage:
            cmd += ["--coverage.enabled=true", "--coverage.provider=v8", "--coverage.reporter=json-summary",
                    "--coverage.reporter=json", f"--coverage.reportsDirectory={os.path.join(tmp, 'cov')}"]
            cmd += [f"--coverage.include={rel(f)}" for f in coverage]
        code, out = run(cmd, env=env, timeout=timeout)
        if not os.path.exists(report):
            return 0, 0, [], out, None
        with open(report) as f:
            data = json.load(f)
        passed = total = 0
        failures = []
        for tr in data.get("testResults", []):
            for a in tr.get("assertionResults", []):
                total += 1
                if a.get("status") == "passed":
                    passed += 1
                else:
                    msg = "\n".join(a.get("failureMessages", []))
                    failures.append((a.get("fullName") or a.get("title"), clean_failure(msg)))
            if not tr.get("assertionResults") and tr.get("message"):
                failures.append(("(the test file didn't run)", clean_failure(tr["message"])))
        summary = None
        if coverage:
            summary = read_coverage(os.path.join(tmp, "cov"))
        return passed, total, failures, out, summary
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def clean_failure(msg):
    keep = []
    for line in msg.splitlines():
        if re.match(r"^\s+at ", line) and ("node_modules" in line or "<anonymous>" in line or "node:" in line):
            continue
        if re.match(r"^\s+at ", line):
            line = line.replace(ROOT + os.sep, "")
            if len([k for k in keep if k.strip().startswith("at ")]) >= 2:
                continue
        keep.append(line.replace(ROOT + os.sep, ""))
    return "\n".join(keep[:30]).strip()


def free_port():
    s = socket.socket()
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
    s.close()
    return port


def wait_for_port(port, proc, timeout=20):
    end = time.time() + timeout
    while time.time() < end:
        if proc.poll() is not None:
            return False
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.3):
                return True
        except OSError:
            time.sleep(0.2)
    return False


class Server:
    """start a server file with tsx (optionally under c8) on a free port"""

    def __init__(self, server_file, env=None, c8=None):
        self.port = free_port()
        self.log = tempfile.NamedTemporaryFile(prefix="server_", suffix=".log", dir=new_tmp("log_"), delete=False)
        e = dict(os.environ)
        e.update({"PORT": str(self.port), "NO_COLOR": "1"})
        if env:
            e.update(env)
        if c8:
            cmd = [tool("c8"), "--reporter=json-summary", "--reporter=json", "--reporter=text", f"--report-dir={c8['report']}",
                   f"--temp-directory={c8['temp']}", "--exclude-after-remap=false"]
            cmd += [f"--include={rel(f)}" for f in c8["include"]]
            cmd += [tool("tsx"), rel(server_file)]
        else:
            cmd = [tool("tsx"), rel(server_file)]
        self.proc = subprocess.Popen(cmd, cwd=ROOT, env=e, stdout=self.log, stderr=subprocess.STDOUT,
                                     start_new_session=True)
        self.ok = wait_for_port(self.port, self.proc)

    def output(self):
        self.log.flush()
        with open(self.log.name, errors="replace") as f:
            return f.read().replace(ROOT + os.sep, "")

    def stop(self):
        if self.proc.poll() is None:
            try:
                os.killpg(self.proc.pid, signal.SIGINT)
                self.proc.wait(timeout=15)
            except Exception:
                try:
                    os.killpg(self.proc.pid, signal.SIGKILL)
                except Exception:
                    pass
        shutil.rmtree(os.path.dirname(self.log.name), ignore_errors=True)


# --------------------------------------------------------------------------
# reporting helpers
# --------------------------------------------------------------------------


def show_failures(failures, verbose):
    shown = 0
    for name, msg in failures:
        if shown >= (100 if verbose else 3):
            break
        shown += 1
        print(f"  {CROSS} test '{name}'")
        lines = msg.splitlines()
        if not verbose:
            lines = lines[:12]
        print("\n".join("      " + l for l in lines))
    hidden = len(failures) - shown
    if hidden > 0:
        print(dim(f"  ({hidden} more failing test(s) - use -v to see them)"))


def show_typecheck(errors, verbose):
    if not errors:
        print(f"  {TICK} type-checks (npm run tsc)")
        return True
    print(f"  {CROSS} doesn't type-check (npm run tsc): {len(errors)} error(s)")
    for l in errors[: (100 if verbose else 6)]:
        print("      " + l)
    if len(errors) > 6 and not verbose:
        print(dim("      ... (-v for all)"))
    return False


def show_lint(problems, verbose):
    if not problems:
        print(dim(f"  ✓ lint clean (npm run lint)"))
        return
    print(yellow(f"  • lint: {len(problems)} issue(s) - no marks for style, but tidy them (npx eslint --fix <file>)"))
    if verbose:
        for l in problems[:30]:
            print(dim("      " + l))


def read_coverage(report_dir):
    """coverage-summary.json plus, from coverage-final.json, what wasn't covered (stored under "_detail")"""
    path = os.path.join(report_dir, "coverage-summary.json")
    if not os.path.exists(path):
        return None
    with open(path) as f:
        summary = json.load(f)
    detail = {}
    final = os.path.join(report_dir, "coverage-final.json")
    if os.path.exists(final):
        with open(final) as f:
            data = json.load(f)
        for fname, d in data.items():
            stmts = sorted({d["statementMap"][k]["start"]["line"] for k, n in d.get("s", {}).items() if n == 0})
            branches = sorted({(d["branchMap"][k].get("loc") or d["branchMap"][k]["locations"][0])["start"]["line"]
                               for k, counts in d.get("b", {}).items() if 0 in counts})
            fns = sorted({d["fnMap"][k]["name"] for k, n in d.get("f", {}).items() if n == 0})
            detail[os.path.normpath(fname)] = {"statements": stmts, "branches": branches, "functions": fns}
    summary["_detail"] = detail
    return summary


def line_ranges(nums):
    out, start, prev = [], None, None
    for n in nums:
        if start is None:
            start = prev = n
        elif n == prev + 1:
            prev = n
        else:
            out.append(f"{start}" if start == prev else f"{start}-{prev}")
            start = prev = n
    if start is not None:
        out.append(f"{start}" if start == prev else f"{start}-{prev}")
    return ", ".join(out)


def coverage_line(summary, files, minimum):
    """returns (ok, lines[]) comparing coverage-summary.json against minimum percentages"""
    ok, lines = True, []
    by_file = {}
    detail = (summary or {}).get("_detail", {})
    for k, v in (summary or {}).items():
        if k in ("total", "_detail"):
            continue
        by_file[os.path.normpath(k)] = v
    for f in files:
        absf = os.path.normpath(os.path.abspath(f))
        data = by_file.get(absf)
        if data is None:
            ok = False
            lines.append(f"  {CROSS} coverage: {rel(f)} was never loaded by the tests (0%)")
            continue
        parts, short = [], False
        for metric in ("statements", "branches", "functions", "lines"):
            pct = data[metric]["pct"]
            pct = 100 if data[metric]["total"] == 0 else pct
            need = minimum.get(metric)
            mark = ""
            if need is not None and pct < need:
                short = True
                mark = red(f" (need {need})")
            parts.append(f"{metric} {pct:g}%{mark}")
        ok = ok and not short
        lines.append(f"  {CROSS if short else TICK} coverage of {rel(f)}: " + ", ".join(parts))
        miss = detail.get(absf)
        if short and miss:
            if miss["statements"] and "statements" in minimum or miss["statements"] and "lines" in minimum:
                lines.append(dim(f"      statements never run: line {line_ranges(miss['statements'])}"))
            if miss["branches"] and "branches" in minimum:
                lines.append(dim(f"      a branch never taken at line {line_ranges(miss['branches'])}"))
            if miss["functions"] and "functions" in minimum:
                lines.append(dim(f"      functions never called: {', '.join(miss['functions'])}"))
    return ok, lines


# --------------------------------------------------------------------------
# problem kinds
# --------------------------------------------------------------------------


def check_code(topic_path, prob, opts):
    files = [os.path.join(topic_path, f) for f in prob["student_files"]]
    tc_files = files + [os.path.join(topic_path, f) for f in prob.get("typecheck_also", [])]
    tc_ok = show_typecheck(typecheck(tc_files), opts["verbose"])
    show_lint(lint(files), opts["verbose"])
    passed = total = 0
    all_ok = True
    for test in prob["autotests"]:
        p, t, failures, raw, _ = vitest(os.path.join(topic_path, test))
        if t == 0:
            print(f"  {CROSS} the autotests didn't run:")
            print("\n".join("      " + l for l in raw.strip().splitlines()[-25:]))
            all_ok = False
            continue
        passed, total = passed + p, total + t
        show_failures(failures, opts["verbose"])
    restriction = check_restrictions(topic_path, prob)
    for r in restriction:
        print(f"  {CROSS} restriction broken - {r}")
    ok = all_ok and passed == total and total > 0 and tc_ok and not restriction
    print(f"  {TICK if ok else CROSS} {passed}/{total} tests passed"
          + ("" if tc_ok else " (but it doesn't type-check)") + (" (but a restriction is broken)" if restriction else ""))
    return ok, passed, total


def check_server(topic_path, prob, opts):
    files = [os.path.join(topic_path, f) for f in prob["student_files"]]
    tc_ok = show_typecheck(typecheck(files), opts["verbose"])
    show_lint(lint(files), opts["verbose"])
    passed = total = 0
    all_ok = True
    for test in prob.get("unit_tests", []):
        p, t, failures, raw, _ = vitest(os.path.join(topic_path, test))
        if t == 0:
            print(f"  {CROSS} the backend autotests didn't run:")
            print("\n".join("      " + l for l in raw.strip().splitlines()[-25:]))
            all_ok = False
            continue
        print(f"  {TICK if p == t else CROSS} backend: {p}/{t} unit tests passed ({os.path.basename(test)})")
        passed, total = passed + p, total + t
        show_failures(failures, opts["verbose"])
    data_dir = new_tmp("data_")
    env = {k: v.replace("{tmp}", data_dir) for k, v in prob.get("env", {}).items()}
    server = None
    try:
        for i, phase in enumerate(prob["server_tests"]):
            if server is None or phase.get("restart"):
                if server is not None:
                    server.stop()
                    if opts["verbose"]:
                        print(dim("  (server restarted)"))
                server = Server(os.path.join(topic_path, prob["server"]), env=env)
                if not server.ok:
                    print(f"  {CROSS} the server didn't start (it must listen on process.env.PORT). Its output:")
                    print("\n".join("      " + l for l in server.output().strip().splitlines()[-25:]))
                    all_ok = False
                    total += phase.get("expect", 1)
                    break
            p, t, failures, raw, _ = vitest(os.path.join(topic_path, phase["test"]),
                                            env={"SERVER_URL": f"http://localhost:{server.port}", **env})
            if t == 0:
                print(f"  {CROSS} the HTTP autotests didn't run:")
                print("\n".join("      " + l for l in raw.strip().splitlines()[-25:]))
                all_ok = False
                continue
            label = phase.get("label", "server")
            print(f"  {TICK if p == t else CROSS} {label}: {p}/{t} HTTP tests passed ({os.path.basename(phase['test'])})")
            passed, total = passed + p, total + t
            show_failures(failures, opts["verbose"])
            if p < t and opts["verbose"]:
                out = server.output().strip().splitlines()
                if out:
                    print(dim("  server output (last lines):"))
                    print(dim("\n".join("      " + l for l in out[-15:])))
    finally:
        if server is not None:
            server.stop()
        shutil.rmtree(data_dir, ignore_errors=True)
    restriction = check_restrictions(topic_path, prob)
    for r in restriction:
        print(f"  {CROSS} restriction broken - {r}")
    ok = all_ok and passed == total and total > 0 and tc_ok and not restriction
    print(f"  {TICK if ok else CROSS} {passed}/{total} tests passed" + ("" if tc_ok else " (but it doesn't type-check)"))
    return ok, passed, total


def run_mutants(topic_path, prob, run_suite):
    """copy the problem into a scratch folder with one file swapped for a buggy version, then run the student's tests"""
    caught, missed = 0, []
    for m in prob.get("mutants", []):
        scratch = new_tmp("mut_")
        try:
            for f in prob.get("scratch_files", []):
                src = os.path.join(topic_path, f)
                if os.path.exists(src):
                    dest = os.path.join(scratch, f)
                    os.makedirs(os.path.dirname(dest), exist_ok=True)
                    shutil.copy(src, dest)
            shutil.copy(os.path.join(ROOT, ".agent", "mutants", m["file"]), os.path.join(scratch, m["target"]))
            failed = run_suite(scratch)
            if failed:
                caught += 1
            else:
                missed.append(m)
        finally:
            shutil.rmtree(scratch, ignore_errors=True)
    return caught, missed


def report_mutants(prob, caught, missed):
    n = len(prob.get("mutants", []))
    if n == 0:
        return True
    print(f"  {TICK if not missed else CROSS} caught {caught}/{n} buggy versions")
    for m in missed:
        print(f"      {CROSS} missed bug {m['id']}: {dim(m['hint'])}")
    return not missed


def check_tests(topic_path, prob, opts):
    test_file = os.path.join(topic_path, prob["student_files"][0])
    if not os.path.exists(test_file):
        print(f"  {CROSS} {prob['student_files'][0]} is missing")
        return False, 0, 1
    show_lint(lint([test_file]), opts["verbose"])
    cov_files = [os.path.join(topic_path, f) for f in prob.get("coverage", {}).get("files", [])]
    p, t, failures, raw, summary = vitest(test_file, coverage=cov_files or None)
    if t == 0:
        print(f"  {CROSS} your tests didn't run:")
        print("\n".join("      " + l for l in raw.strip().splitlines()[-25:]))
        return False, 0, 1
    ok = p == t
    print(f"  {TICK if ok else CROSS} {p}/{t} of your tests pass on the correct implementation")
    show_failures(failures, opts["verbose"])
    score, out_of = (1 if ok else 0), 1
    if cov_files:
        cov_ok, lines = coverage_line(summary, cov_files, prob["coverage"]["min"])
        print("\n".join(lines))
        ok = ok and cov_ok
        score, out_of = score + (1 if cov_ok else 0), out_of + 1
    if prob.get("mutants"):
        def suite(scratch):
            scratch_test = os.path.join(scratch, prob["student_files"][0])
            shutil.copy(test_file, scratch_test)
            p2, t2, _, _, _ = vitest(scratch_test)
            return t2 == 0 or p2 < t2
        caught, missed = run_mutants(topic_path, prob, suite)
        mut_ok = report_mutants(prob, caught, missed)
        ok = ok and mut_ok
        score, out_of = score + caught, out_of + len(prob["mutants"])
    for note in prob.get("manual", []):
        print(dim(f"  also check by hand: {note}"))
    print(f"  {TICK if ok else CROSS} " + ("all checks passed" if ok else "not there yet"))
    return ok, score, out_of


def check_http_tests(topic_path, prob, opts):
    test_file = os.path.join(topic_path, prob["student_files"][0])
    if not os.path.exists(test_file):
        print(f"  {CROSS} {prob['student_files'][0]} is missing")
        return False, 0, 1
    show_lint(lint([test_file]), opts["verbose"])
    cov_files = [os.path.join(topic_path, f) for f in prob.get("coverage", {}).get("files", [])]
    report_dir, temp_dir = new_tmp("c8r_"), new_tmp("c8t_")
    ok = False
    score, out_of = 0, 1
    try:
        c8 = {"report": report_dir, "temp": temp_dir, "include": cov_files} if cov_files else None
        server = Server(os.path.join(topic_path, prob["server"]), c8=c8)
        if not server.ok:
            print(f"  {CROSS} the given server didn't start. Its output:")
            print("\n".join("      " + l for l in server.output().strip().splitlines()[-20:]))
            server.stop()
            return False, 0, 1
        p, t, failures, raw, _ = vitest(test_file, env={"SERVER_URL": f"http://localhost:{server.port}"})
        server.stop()
        if t == 0:
            print(f"  {CROSS} your tests didn't run:")
            print("\n".join("      " + l for l in raw.strip().splitlines()[-25:]))
            return False, 0, 1
        ok = p == t
        score = 1 if ok else 0
        print(f"  {TICK if ok else CROSS} {p}/{t} of your HTTP tests pass against the correct server")
        show_failures(failures, opts["verbose"])
        if cov_files:
            summary = read_coverage(report_dir)
            cov_ok, lines = coverage_line(summary, cov_files, prob["coverage"]["min"])
            print("\n".join(lines))
            ok = ok and cov_ok
            score, out_of = score + (1 if cov_ok else 0), out_of + 1
    finally:
        shutil.rmtree(report_dir, ignore_errors=True)
        shutil.rmtree(temp_dir, ignore_errors=True)
    if prob.get("mutants"):
        def suite(scratch):
            srv = Server(os.path.join(scratch, prob["server"]))
            try:
                if not srv.ok:
                    return True
                p2, t2, _, _, _ = vitest(test_file, env={"SERVER_URL": f"http://localhost:{srv.port}"})
                return t2 == 0 or p2 < t2
            finally:
                srv.stop()
        caught, missed = run_mutants(topic_path, prob, suite)
        mut_ok = report_mutants(prob, caught, missed)
        ok = ok and mut_ok
        score, out_of = score + caught, out_of + len(prob["mutants"])
    for note in prob.get("manual", []):
        print(dim(f"  also check by hand: {note}"))
    print(f"  {TICK if ok else CROSS} " + ("all checks passed" if ok else "not there yet"))
    return ok, score, out_of


def read_answers(path, style):
    answers = {}
    with open(path, errors="replace") as f:
        for line in f:
            if style == "mcq":
                m = re.match(r"^\s*#\s*(\d+)\.(.*?)\s*$", line)
            else:
                m = re.match(r"^\s*([a-z0-9]+)\)\s?(.*?)\s*$", line)
            if m and m.group(1) not in answers:
                answers[m.group(1)] = m.group(2).strip()
    return answers


def check_written(topic_path, qid, prob, opts):
    path = os.path.join(topic_path, prob["answer_file"])
    if not os.path.exists(path):
        print(f"  {CROSS} {prob['answer_file']} is missing")
        return False, 0, len(prob["parts"])
    style = prob.get("style", "parts")
    answers = read_answers(path, style)
    right = 0
    for part in prob["parts"]:
        pid = part["id"]
        given = answers.get(pid, "").strip()
        label = f"{pid}." if style == "mcq" else f"{pid})"
        if not given or given.startswith("???"):
            print(f"  {yellow('?')} {label} not answered yet")
            continue
        if answer_hash(qid, pid, given, part.get("mode", "exact")) in part["hashes"]:
            right += 1
            print(f"  {TICK} {label} {dim(given)}")
        else:
            print(f"  {CROSS} {label} {given}" + (dim(f"   (format: {part['format']})") if part.get("format") else ""))
    ok = right == len(prob["parts"])
    print(f"  {TICK if ok else CROSS} {right}/{len(prob['parts'])} correct")
    return ok, right, len(prob["parts"])


def check_short(topic_path, prob, opts):
    done = 0
    for f in prob["answer_files"]:
        path = os.path.join(topic_path, f)
        text = ""
        if os.path.exists(path):
            with open(path, errors="replace") as fh:
                content = fh.read()
            text = content.split("## Your answer", 1)[1] if "## Your answer" in content else ""
            text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
        words = len(re.findall(r"\w+", text))
        if words >= 5:
            done += 1
            print(f"  {NOTE} {f}: answered ({words} words)")
        else:
            print(f"  {yellow('?')} {f}: not answered yet")
    print(dim("  short answers aren't auto-marked: ask the tutor agent to mark them (\"mark 10 q3\"), "
              "or compare against the rubric yourself after you've answered."))
    ok = done == len(prob["answer_files"])
    print(f"  {NOTE} {done}/{len(prob['answer_files'])} answered - " + ("ready for marking" if ok else "keep going"))
    return ok, done, len(prob["answer_files"])


def check_problem(topic_name, topic_path, spec, pid, opts):
    prob = spec["problems"][pid]
    label = f"{topic_name[:2]}/{pid} {prob['name']}"
    kind = {"code": "code", "server": "server", "tests": "write tests", "http-tests": "write HTTP tests",
            "written": "written", "short": "short answer"}[prob["type"]]
    print(bold(label) + dim(f"  [{kind}] {prob['title']}"))
    if prob["type"] == "written":
        return check_written(topic_path, f"{topic_name[:2]}{pid}", prob, opts)
    if prob["type"] == "short":
        return check_short(topic_path, prob, opts)
    if prob["type"] == "code":
        return check_code(topic_path, prob, opts)
    if prob["type"] == "server":
        return check_server(topic_path, prob, opts)
    if prob["type"] == "tests":
        return check_tests(topic_path, prob, opts)
    if prob["type"] == "http-tests":
        return check_http_tests(topic_path, prob, opts)
    raise ValueError(prob["type"])


def list_problems():
    print(bold("COMP1531 exam practice - topics and problems"))
    print(dim("run: python3 check.py <topic> [problem]     e.g. python3 check.py 06 q2\n"))
    for tnum, name, path, spec in topics():
        print(bold(name))
        for pid in spec["order"]:
            p = spec["problems"][pid]
            files = ", ".join(p.get("student_files", []) or p.get("answer_files", []) or [p.get("answer_file", "")])
            print(f"  {pid:5} {p['difficulty']:4} {p['type']:11} {p['title']}  {dim(files)}")
        print()


def main():
    argv = sys.argv[1:]
    opts = {"verbose": False}
    words = []
    for a in argv:
        if a in ("-v", "--verbose"):
            opts["verbose"] = True
        elif a in ("-h", "--help"):
            print(__doc__.strip())
            return 0
        else:
            words.append(a)
    targets = find(words)
    if targets is None:
        list_problems()
        return 0
    results = []
    current = None
    try:
        for name, path, spec, pid in targets:
            if name != current:
                current = name
                print(bold(c(f"== {name} ==", "36")))
            ok, passed, total = check_problem(name, path, spec, pid, opts)
            results.append((name, pid, ok))
            print()
    finally:
        shutil.rmtree(TMP_ROOT, ignore_errors=True)
    if len(results) > 1:
        done = sum(1 for r in results if r[2])
        print(bold(f"summary: {done}/{len(results)} problems fully passing"))
        by_topic = {}
        for name, pid, ok in results:
            by_topic.setdefault(name, []).append((pid, ok))
        for name, items in by_topic.items():
            print(f"  {name:28} " + " ".join((TICK if ok else CROSS) + pid for pid, ok in items))
    return 0 if all(r[2] for r in results) else 1


if __name__ == "__main__":
    signal.signal(signal.SIGPIPE, signal.SIG_DFL)
    sys.exit(main())
