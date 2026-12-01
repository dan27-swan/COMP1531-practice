# COMP1531 final exam: conditions and format

From the 26T3 exam page, the Week 10 exam briefing lecture (10.1) and the 26T3 practice exam, as summarised in
your vault (`_Term 3 (26T3)/26T3 Exam Guide.md`). Check the course website and your exam allocation for any
late changes.

## The basics

| | |
|---|---|
| When | **Friday 4 December 2026**, one session. Check your venue on the allocations page |
| Time | **10 minutes' reading + 3 hours** |
| Where | In person on CSE lab machines, in the **COMP1531 exam environment** (not your own account or files) |
| Weight | **45%** of the course |
| Hurdle | **≥ 40% on the exam** (applied after scaling) to pass the course |
| Content | **Any topic except the guest lectures.** Most questions come from lecture content and the areas the assignments covered |
| Bring | Student card. **One handwritten, double-sided A4 page.** Clear water bottle. Phone and watch off, in your bag. No own keyboard or mouse |
| Fit to sit | By starting the exam you declare yourself well enough to finish it |

## The format

| Part | Share | Question types |
|---|---|---|
| **Theory** | about **50%** | Multiple choice (single and multi-select), short answers, an open-ended **design** question |
| **Practical** | about **50%** | Problem solving and implementation in TypeScript with starter code; questions with multiple parts, ordered by difficulty |

How answers go in:
- **MCQs** in `mcq.md`: `# 1. A`; for multi-select list every correct letter (`# 8. B C D`) or leave it blank.
- **Each short answer** in its own `.md` file (e.g. `q16.md`).
- **Each practical question** in its own folder with starter code. Submit with a command such as `submit
  --question 23`; only the last submission counts.
- **Autotests** for most coding questions: `npm run tsc`, `npm run lint`, `npm run test`. Passing them doesn't
  guarantee marks: do your own testing.

The **26T3 practice exam** had 25 questions for 100 marks: Q1–15 MCQ (30), Q16–20 short-answer theory (20),
Q21–25 programming (10 each: assorted functions, two implementation tasks, a backend + server from a swagger
file, and coverage tests). Staff said the final's structure **will differ**, so use it for the style of question,
not the exact weighting. Topic 11 here copies its shape.

## The environment

**Provided (in Firefox, offline):** the lecture slides, tutorial solutions (some in READMEs), lab solutions;
MDN JavaScript and HTTP; the TypeScript cheatsheets (types, interfaces, control flow); Vitest's `test` and
`expect` pages; the Express API PDF; sync-request-curl's npm page; the Node.js docs; the ARC API client. Use
**Ctrl+F** (the find bar is at the bottom-left in Firefox).

**Not provided:** the internet, the course website, your own files, generative AI.

## How it's marked

- **MCQs: 2 marks each, no partial marks, no negative marks.** Never leave one blank.
- Practical answers are **automarked** (hidden tests as well), so follow input/output formats and error
  messages **exactly**.
- Answers that don't pass every automarking test are **hand-marked**, guided by the results.
- **No marks for style or comments**, but use sensible names because a human may read it. Comments only to tell
  the marker something, and **no identifying information** in comments.
- **Minor errors cost a little** (e.g. missing whitespace still gets almost full marks).
- **No marks unless the answer shows substantial progress (> 33%).** Submitting the starter code scores 0.

## What to study (from the briefing)

Lecture content, tutorial exercises, lab exercises (**except lab09_deploy**), and the practice exam. Examples
the staff gave: JavaScript basics, arrays, objects; verification and **coverage**; HTTP servers and APIs; the
SDLC and software design; **managing Swagger files**.

## Doing a session under exam conditions

1. Close the vault, the browser and every chat. Use only the kinds of docs the exam provides (MDN, the TS
   cheatsheets, the Vitest/Express docs) and your editor.
2. Spend the 10 minutes' reading on the practical questions: decide your order, and note the error orders and
   status codes in each spec.
3. Do the MCQs in one pass (~1 min each), flag doubtful ones, and come back. Never leave one blank.
4. Short answers: a few key phrases or dot points. Use the question's terms (*verification*, *validation*,
   *functional*, *DRY*), and always add the **evidence** or **justification** the question asks for.
5. Programming: get every question past the 33% line before perfecting any one of them. Run `npm run tsc` as
   well as the tests: a type error can cost marks even when the tests pass.

## Sources

- [COMP1531 26T3 practice exam](https://cgi.cse.unsw.edu.au/~cs1531/26T3/practice-exam/)
- The 26T3 exam page and the Week 10 lecture 10.1 *Exam Briefing* slides (on the course website)
- Your vault: `Course Admin.md`, `_Term 3 (26T3)/26T3 Exam Guide.md`, `_Term 3 (26T3)/Practice Exam Walkthrough.md`
