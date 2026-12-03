# 09 · Theory drills (auto-checked)

About **50% of the exam is theory**: 15 multiple-choice questions (2 marks each, **no partial marks**) and five
short answers in the practice exam. These four MCQ sets use the **exact `mcq.md` format** from the practice exam,
and q5 drills the things that have a single right answer: cyclomatic complexity numbers, coverage counts,
functional vs non-functional, status codes, verification vs validation.

The checker tells you which answers are wrong **without revealing the right ones** (it only stores hashes).

**How to answer:** after the dot on each `# N.` line, e.g. `# 3. B`. For **[Multi-Select]** questions write every
correct letter, `# 4. A C D` (each option is judged true or false on its own).

**Your vault notes for this topic:** [Key Distinctions](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Key%20Distinctions) · [Theory Answer Playbook](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Theory%20Answer%20Playbook) · [Practice Exam Walkthrough](obsidian://open?vault=COMP1531%20Vault&file=_Term%203%20%2826T3%29/Practice%20Exam%20Walkthrough)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

Grouped by set. If one set goes badly, watch its videos, then redo the questions you got wrong.

| Set | Videos |
|---|---|
| q1 process | [How Git Works: Explained in 4 Minutes](https://www.youtube.com/watch?v=e9lnsKot_SQ) (4 min) · [Git & GitHub Tutorial #8 – Branches](https://www.youtube.com/watch?v=QV0kVNvkMxc) (10 min) · [Git & GitHub Tutorial #9 – Merging Branches (& conflicts)](https://www.youtube.com/watch?v=XX-Kct0PfFc) (8 min) · [CI/CD Explained in 5 Minutes](https://www.youtube.com/watch?v=ddDJxFnv-qs) (5 min) · [Continuous Deployment vs. Continuous Delivery](https://www.youtube.com/watch?v=LNLKZ4Rvk8w) (6 min) · [What is Agile?](https://www.youtube.com/watch?v=Z9QbYZh1YXY) (12 min) · [What Is Scrum? (An Agile Cartoon)](https://www.youtube.com/watch?v=m5u0P1WPfvs) (8 min) |
| q2 testing | [Unit Testing (Vitest) #1 – What is Unit Testing?](https://www.youtube.com/watch?v=XdDZKeM5_pQ) (11 min) · [White Box Testing: Statement vs Branch Coverage](https://www.youtube.com/watch?v=WADiENZfQB4) (4 min) · [Verification and Validation in Software Testing](https://www.youtube.com/watch?v=kSSjw0M1h-4) (8 min) |
| q3 requirements and design | [Functional Vs Non Functional Requirements](https://www.youtube.com/watch?v=kJ3PlGJXFGo) (10 min) · [How to write good User Stories in Agile](https://www.youtube.com/watch?v=7hoGqhb6qAs) (4 min) · [What Are User Story Acceptance Criteria?](https://www.youtube.com/watch?v=DavPyEFeEFw) (5 min) · [UML State Machine Diagram in 5 Minutes!](https://www.youtube.com/watch?v=7kdKcYSYM0E) (5 min) · [UML class diagrams](https://www.youtube.com/watch?v=6XrL5jXmTwM) (12 min) · [Entity Relationship Diagram (ERD) Tutorial – Part 1](https://www.youtube.com/watch?v=xsg9BDiwiJE) (6 min) · [UML use case diagrams: Everything you need to know](https://www.youtube.com/watch?v=4emxjxonNRI) (13 min) · [DRY, KISS, YAGNI Explained](https://www.youtube.com/watch?v=9O9waEL-BIo) (9 min) · [Coupling and Cohesion Explained](https://www.youtube.com/watch?v=7pdrZDqEPIw) (12 min) · [How to Calculate Cyclomatic Complexity](https://www.youtube.com/watch?v=j3w8tzeaGlg) (13 min) |
| q4 HTTP and auth | [What is a REST API?](https://www.youtube.com/watch?v=lsMQRaeKNDk) (9 min) · [Learn HTTP Status Codes In 10 Minutes](https://www.youtube.com/watch?v=wJa5CTIFj7U) (10 min) · [REST API and OpenAPI: It's Not an Either/Or Question](https://www.youtube.com/watch?v=pRS9LRBgjYg) (9 min) · [JavaScript Error handling in 9 minutes!](https://www.youtube.com/watch?v=NwoAZF66_Go) (9 min) · [Authorization vs Authentication – What's the Difference?](https://www.youtube.com/watch?v=85BBfKo6bdo) (6 min) · [Password Storage Tier List](https://www.youtube.com/watch?v=qgpsIBLvrGY) (10 min) · [What Is JWT and Why Should You Use JWT](https://www.youtube.com/watch?v=7Q17ubqLfaM) (15 min) |
| q5 numbers | [How to Calculate Cyclomatic Complexity](https://www.youtube.com/watch?v=j3w8tzeaGlg) (13 min) · [White Box Testing: Statement vs Branch Coverage](https://www.youtube.com/watch?v=WADiENZfQB4) (4 min) · [Functional Vs Non Functional Requirements](https://www.youtube.com/watch?v=kJ3PlGJXFGo) (10 min) · [Learn HTTP Status Codes In 10 Minutes](https://www.youtube.com/watch?v=wJa5CTIFj7U) (10 min) · [Verification and Validation in Software Testing](https://www.youtube.com/watch?v=kSSjw0M1h-4) (8 min) |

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
