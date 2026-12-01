# 09 · Theory drills (auto-checked)

About **50% of the exam is theory**: 15 multiple-choice questions (2 marks each, **no partial marks**) and five
short answers in the practice exam. These four MCQ sets use the **exact `mcq.md` format** from the practice exam,
and q5 drills the things that have a single right answer: cyclomatic complexity numbers, coverage counts,
functional vs non-functional, status codes, verification vs validation.

The checker tells you which answers are wrong **without revealing the right ones** (it only stores hashes).

**How to answer:** after the dot on each `# N.` line, e.g. `# 3. B`. For **[Multi-Select]** questions write every
correct letter, `# 4. A C D` (each option is judged true or false on its own).

**Your vault notes for this topic:** [Key Distinctions](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Key%20Distinctions) · [Theory Answer Playbook](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Theory%20Answer%20Playbook) · [Practice Exam Walkthrough](obsidian://open?vault=COMP1531%20Vault&file=_Term%203%20%2826T3%29/Practice%20Exam%20Walkthrough)

| # | Set | Questions | Time | Covers (vault folders) |
|---|---|---|---|---|
| q1 | `q1_process.md` | 12 MCQ | ~10 min | 01 process, 05 git and teamwork, 04 npm, 08 CI/CD, 16 agile |
| q2 | `q2_testing.md` | 12 MCQ | ~10 min | 06 testing, 07 static verification |
| q3 | `q3_requirements_design.md` | 12 MCQ | ~10 min | 12 requirements, 13 modelling, 14 design, 15 complexity |
| q4 | `q4_http_auth.md` | 12 MCQ | ~10 min | 09 HTTP, 10 persistence and exceptions, 11 auth |
| q5 | `q5_numbers.txt` | 20 parts | ~15 min | cyclomatic complexity, coverage, F vs NF, status codes, V vs V |

**Test:** `python3 check.py 09 q1` (and so on), or `python3 check.py 09` for all five.

> [!tip] Before you check
> Answer the whole set first, as you would in the exam. Then check, and for each ✗, reread the vault note
> before you change the answer. Guess-and-check teaches you the hash, not the idea.
