# 10 · Short answers (marked by the tutor)

The practice exam's Q16–Q20: *"A few key phrases, dotpoints, or sentences is sufficient to score full marks...
more words does not mean more marks."* Each question here has its own `.md` file (like the exam) and a mark
value. These can't be auto-marked, so:

- **With the tutor agent:** open Claude Code in this folder and say *"mark 10 q3"* (or *"mark all my short
  answers"*). It marks against a rubric, tells you where each mark was won or lost, and records it.
- **On your own:** answer first, then ask the agent for the rubric for that question.

`python3 check.py 10` only checks which ones you've answered.

**Your vault notes for this topic:** [Theory Answer Playbook](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Theory%20Answer%20Playbook) · [Key Distinctions](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Key%20Distinctions) · [The 7 Design Questions](obsidian://open?vault=COMP1531%20Vault&file=14%20Design%20and%20Maintainability/The%207%20Design%20Questions) · [Acceptance Criteria](obsidian://open?vault=COMP1531%20Vault&file=12%20Requirements%20Engineering/Acceptance%20Criteria)

**🎥 Videos for this topic** (all of them are also in your vault's [Video Guide](obsidian://open?vault=COMP1531%20Vault&file=_Reference/Video%20Guide)):

Watch the one for a question **after** your first attempt if you lost marks, then redo it.

| Question | Videos |
|---|---|
| q1 | [DRY, KISS, YAGNI Explained](https://www.youtube.com/watch?v=9O9waEL-BIo) (9 min) · [Coupling and Cohesion Explained](https://www.youtube.com/watch?v=7pdrZDqEPIw) (12 min) |
| q2 | [Functional Vs Non Functional Requirements](https://www.youtube.com/watch?v=kJ3PlGJXFGo) (10 min) |
| q3 | [How to write good User Stories in Agile](https://www.youtube.com/watch?v=7hoGqhb6qAs) (4 min) · [What Are User Story Acceptance Criteria?](https://www.youtube.com/watch?v=DavPyEFeEFw) (5 min) |
| q4 | [Verification and Validation in Software Testing](https://www.youtube.com/watch?v=kSSjw0M1h-4) (8 min) · [White Box Testing: Statement vs Branch Coverage](https://www.youtube.com/watch?v=WADiENZfQB4) (4 min) |
| q5 | [CI/CD Explained in 5 Minutes](https://www.youtube.com/watch?v=ddDJxFnv-qs) (5 min) · [Continuous Deployment vs. Continuous Delivery](https://www.youtube.com/watch?v=LNLKZ4Rvk8w) (6 min) · [GitLab for Everyone: Your First CI/CD Pipeline Explained](https://www.youtube.com/watch?v=IV5MQUEUx44) (10 min) |
| q6 | [TypeScript – The Basics](https://www.youtube.com/watch?v=ahCwqrYpIuM) (12 min) |
| q7 | [UML State Machine Diagram in 5 Minutes!](https://www.youtube.com/watch?v=7kdKcYSYM0E) (5 min) |
| q8 | [What is Agile?](https://www.youtube.com/watch?v=Z9QbYZh1YXY) (12 min) |

| # | File | Topic | Marks | Time |
|---|---|---|---|---|
| q1 | `q1_design.md` | Design principles: identify and refactor | 4 | ~6 min |
| q2 | `q2_requirement.md` | A requirement statement | 4 | ~6 min |
| q3 | `q3_user_stories.md` | Critique user stories with INVEST | 4 | ~6 min |
| q4 | `q4_coverage_validation.md` | Coverage vs validation | 3 | ~5 min |
| q5 | `q5_pipeline.md` | Fix a team's process with CI/CD | 4 | ~6 min |
| q6 | `q6_types_vs_tests.md` | "TypeScript means we don't need tests" | 3 | ~5 min |
| q7 | `q7_state_machine.md` | Model a library book's lifecycle | 4 | ~7 min |
| q8 | `q8_agile_or_waterfall.md` | Choose a process for two projects | 4 | ~6 min |

**Test:** `python3 check.py 10`
