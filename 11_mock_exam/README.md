# 11 · Mock exam

A full mock in the **same shape as the 26T3 practice exam**: 25 questions, 100 marks, 3 hours. See
`MOCK_EXAM.md` at the top of the folder for the rules and how to mark it. **Leave this until you've done
the topic drills.**

| Questions | Marks | Where | How it's checked |
|---|---|---|---|
| Q1–15 multiple choice | 30 (2 each, no partial marks) | `mcq.md` | `python3 check.py 11 mcq` (hashed, like 09) |
| Q16–20 short answers | 20 | `q16.md` … `q20.md` | the tutor agent marks them against a rubric |
| Q21 Problem solving | 10 | `q21/assorted.ts` | `python3 check.py 11 q21` |
| Q22 Marks file | 10 | `q22/marks.ts` | `python3 check.py 11 q22` |
| Q23 Events API (swagger) | 10 | `q23/events.ts`, `q23/server.ts` | `python3 check.py 11 q23` |
| Q24 Loyalty coverage | 10 | `q24/loyalty.test.ts` | `python3 check.py 11 q24` |
| Q25 Parking HTTP coverage | 10 | `q25/server.test.ts` | `python3 check.py 11 q25` |

The programming questions are described in their own folders' `QUESTION.md`. Each folder is like an exam
question folder: edit only the files it names.

## After marking: videos for the marks you lost

Not during the mock. Afterwards, for each question you lost marks on:

| Question | Videos |
|---|---|
| Q1–15 MCQ | whichever topic the wrong answers came from: see the tables in `09_theory_drills/README.md` |
| Q16 design principles | [DRY, KISS, YAGNI Explained](https://www.youtube.com/watch?v=9O9waEL-BIo) (9 min) · [Coupling and Cohesion Explained](https://www.youtube.com/watch?v=7pdrZDqEPIw) (12 min) |
| Q17 requirements | [Functional Vs Non Functional Requirements](https://www.youtube.com/watch?v=kJ3PlGJXFGo) (10 min) · [What Are User Story Acceptance Criteria?](https://www.youtube.com/watch?v=DavPyEFeEFw) (5 min) |
| Q18 tooling | [CI/CD Explained in 5 Minutes](https://www.youtube.com/watch?v=ddDJxFnv-qs) (5 min) · [GitLab for Everyone: Your First CI/CD Pipeline Explained](https://www.youtube.com/watch?v=IV5MQUEUx44) (10 min) |
| Q19 modelling | [UML State Machine Diagram in 5 Minutes!](https://www.youtube.com/watch?v=7kdKcYSYM0E) (5 min) |
| Q20 cyclomatic complexity | [How to Calculate Cyclomatic Complexity](https://www.youtube.com/watch?v=j3w8tzeaGlg) (13 min) |
| Q23 swagger API | [RESTful APIs in 100 Seconds // Build an API with Node.js Express](https://www.youtube.com/watch?v=-MTSQjw5DrM) (11 min) · [REST API and OpenAPI: It's Not an Either/Or Question](https://www.youtube.com/watch?v=pRS9LRBgjYg) (9 min) · [Learn HTTP Status Codes In 10 Minutes](https://www.youtube.com/watch?v=wJa5CTIFj7U) (10 min) |
| Q24–25 coverage | [White Box Testing: Statement vs Branch Coverage](https://www.youtube.com/watch?v=WADiENZfQB4) (4 min) |

All of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide).
