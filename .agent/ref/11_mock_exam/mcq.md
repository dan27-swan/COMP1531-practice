# 11 mcq - Mock exam Q1-15: multiple choice (2 marks each, no partial marks)
# Write your answer after the dot on each "# N." line, like the exam's mcq.md:
#   single-select:  # 3. B        multi-select (write every correct letter):  # 4. A C D
# Check: python3 check.py 11 mcq

# 1. B
1. A project has clear, stable requirements and must produce heavy documentation for a regulator. Which model fits best?
   A) Agile
   B) Waterfall
   C) Prototyping
   D) Kanban

# 2. B
2. Which best describes a merge request?
   A) A command that merges two local branches
   B) A web-based workflow where changes are reviewed and CI runs before merging into master
   C) A way to delete a branch
   D) A git command that downloads changes

# 3. B
3. What does `package-lock.json` record?
   A) Your project's scripts
   B) The exact versions of every installed dependency
   C) Your git history
   D) The TypeScript settings

# 4. C
4. Which of these is the **dynamic** verification technique?
   A) Running tsc
   B) Running eslint
   C) Running Vitest tests
   D) Reading the code

# 5. B
5. `function f(a) { return a + 1; }` and `f('2')` returns `'21'`. This happens because of:
   A) A runtime error
   B) Type coercion
   C) Undefined behaviour
   D) A compile-time error

# 6. B
6. A Continuous Integration pipeline should run:
   A) Only when the team lead asks
   B) On every push, building and testing the code
   C) Once a week before deployment
   D) Only on the production server

# 7. C
7. The state diagram for a door has transitions `Closed --lock--> Locked` and `Locked --unlock--> Closed`. What's the state after: Closed, open, close, lock, open (if 'open' isn't allowed in that state, nothing happens)?
   A) Opened
   B) Closed
   C) Locked
   D) Undefined

# 8. A C D
8. [Multi-Select] Which are **non-functional** requirements?
   [A] The system shall respond within 2 seconds
   [B] Users shall be able to delete their account
   [C] The system shall be available 24/7 except for maintenance windows
   [D] The system shall comply with the privacy act

# 9. A B C
9. [Multi-Select] Which practices does Agile commonly use?
   [A] User stories
   [B] Test-driven development
   [C] Refactoring
   [D] A single release at the end of the project

# 10. A C D
10. [Multi-Select] Which are true about authentication and authorisation?
   [A] Authentication happens before authorisation
   [B] A 403 is an authentication failure
   [C] Checking a password is authentication
   [D] Checking whether a user owns a resource is authorisation

# 11. A B D
11. [Multi-Select] Which are good reasons to keep coupling low?
   [A] A change in one module is less likely to break another
   [B] Modules can be tested more independently
   [C] It guarantees the code has no bugs
   [D] It's easier to replace one part (e.g. the storage) without touching the rest

# 12. A B D
12. [Multi-Select] Your server persists data to a JSON file. Which are sensible?
   [A] Load the file when the server starts
   [B] Save after each route that changes data
   [C] Store passwords in the file in plain text so login is faster
   [D] Start empty if the file doesn't exist yet

# 13. B C D
13. [Multi-Select] Which statements about code coverage are true?
   [A] 100% coverage means the code has no bugs
   [B] Look at what isn't covered, not just the percentage
   [C] Branch coverage is a stronger measure than statement coverage
   [D] Coverage measures how much code ran during the tests

# 14. A B C
14. [Multi-Select] Which can a swagger file tell a developer?
   [A] The endpoints that exist
   [B] The parameters each endpoint expects
   [C] The possible status codes
   [D] The server's source code

# 15. A B D
15. [Multi-Select] Which are elicitation techniques?
   [A] Interviews with stakeholders
   [B] Observing users do their current work
   [C] Writing integration tests
   [D] Focus groups
