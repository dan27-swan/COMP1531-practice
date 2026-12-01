# 09 · Theory drills: answers (for the tutor agent)

Don't paste these before he has had a real attempt (AGENT_README rung 6). The checker already tells him which are wrong;
explain the concept behind a wrong answer first.

## q1 · Process, git, npm and teamwork

- **1. B** — SE = the right software, the right practices, maintainable over time. Rob Pike: collaboration is the key difference.
- **2. B** — Iterative = repeated refinement of a mostly fixed plan. Agile adds adapting to feedback and changing requirements.
- **3. C** — The other three are the values written backwards.
- **4. B C D** — Myth: no planning. Reality: Agile plans continuously.
- **5. A** — pull = fetch (download) + merge (combine into your branch).
- **6. B** — The tree model: commits are nodes; a branch just points at one.
- **7. A B D** — node_modules is rebuilt by `npm install` from the two json files, so it's never committed.
- **8. B** — Test tools, linters and TypeScript are dev-only.
- **9. B** — ^ allows minor and patch updates within the same major version.
- **10. A B C** — Done / doing / blocked.
- **11. A** — B is social facilitation, C is commitment bias.
- **12. A C D** — B is Continuous Deployment.

## q2 · Testing, coverage and static verification

- **1. B**
- **2. B** — Dynamic = run it.
- **3. A B** — Static = checking properties of the code without running it.
- **4. B** — Safety = accidental misuse; security = deliberate misuse.
- **5. B** — Every line ran, but the if's false side never did.
- **6. B**
- **7. B** — start-coverage → run tests → Ctrl+C.
- **8. B**
- **9. B** — Design by contract.
- **10. A B D** — Naming is still up to humans.
- **11. B**
- **12. B**

## q3 · Requirements, modelling and design

- **1. C** — Names the system, uses 'shall', positive and measurable.
- **2. C** — The lecture's clinic example: it constrains the system because of the organisation's policy.
- **3. C**
- **4. A B D** — INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.
- **5. B** — Stories describe problems, not solutions.
- **6. B**
- **7. B** — User initiates, system reacts.
- **8. B**
- **9. C**
- **10. B**
- **11. B** — The lecture's lat/long example.
- **12. A C** — Refactoring keeps behaviour; essential complexity can only be managed.

## q4 · HTTP, auth, persistence and errors

- **1. B**
- **2. C**
- **3. B** — Not authenticated.
- **4. C** — Authenticated but not allowed.
- **5. D**
- **6. A C**
- **7. B**
- **8. A C D**
- **9. C** — Encoding ≠ encryption.
- **10. B** — Tamper-evident, not secret.
- **11. B**
- **12. C** — Hardest to detect: only tests find it.

## q5 · Numbers, classifications and status codes

- **a) 2** — 1 decision + 1
- **b) 3** — for + if + 1
- **c) 4** — 3 cases + 1 (default isn't a decision)
- **d) 4** — 3 decisions + 1
- **e) 4** — 9 − 7 + 2
- **f) 1** — fee(10, true) runs every statement
- **g) 2** — fee(10, true) + fee(30, false) take both sides of both ifs
- **h) f**
- **i) n** — performance
- **j) n** — availability
- **k) f**
- **l) n** — accessibility
- **m) 400** — invalid input
- **n) 401** — not authenticated
- **o) 404**
- **p) 403**
- **q) verification** — built right
- **r) validation** — right thing
- **s) validation**
- **t) verification**
