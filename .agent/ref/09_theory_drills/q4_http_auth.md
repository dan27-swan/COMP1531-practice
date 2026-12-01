# 09 q4 - HTTP, auth, persistence and errors
# Write your answer after the dot on each "# N." line, like the exam's mcq.md:
#   single-select:  # 3. B        multi-select (write every correct letter):  # 4. A C D
# Check: python3 check.py 09 q4

# 1. B
1. Which HTTP method should create a new resource?
   A) GET
   B) POST
   C) PUT
   D) DELETE

# 2. C
2. For the route `/books/:bookId` and the request `GET /books/42?author=Herbert`, where does Express put `42`?
   A) `req.query`
   B) `req.body`
   C) `req.params`
   D) `req.headers`

# 3. B
3. A request to a protected route has no token at all. Status code?
   A) 400
   B) 401
   C) 403
   D) 404

# 4. C
4. A logged-in student tries to delete another student's note. Status code?
   A) 400
   B) 401
   C) 403
   D) 500

# 5. D
5. An exception that nothing catches inside an Express route handler leads to:
   A) 200
   B) 400
   C) 404
   D) 500

# 6. A C
6. [Multi-Select] Which describe a **stateless** API?
   [A] Every request carries all the information needed to handle it
   [B] The server keeps each user's session data in memory between requests
   [C] Any server instance can handle any request
   [D] The result depends on earlier requests

# 7. B
7. A swagger (OpenAPI) file is:
   A) A database schema
   B) A machine- and human-readable description of an API's endpoints, parameters, responses and status codes
   C) A test runner
   D) A deployment script

# 8. A C D
8. [Multi-Select] Which are true of hashing passwords?
   [A] It's one-way
   [B] The server can decrypt the passwords when it needs them
   [C] Each user should have their own random salt
   [D] The same input (and salt) always gives the same hash

# 9. C
9. Base64-encoding a token:
   A) Encrypts it
   B) Hashes it
   C) Hides nothing: anyone can decode it
   D) Signs it

# 10. B
10. Signing a token's payload with an HMAC lets the server:
   A) Hide the payload from the client
   B) Detect whether the payload has been changed
   C) Store the user's password in the token
   D) Skip HTTPS

# 11. B
11. "Just try it, and recover in a catch if it fails" is:
   A) LBYL
   B) EAFP
   C) TDD
   D) CI

# 12. C
12. A program runs without crashing but gives a student with 49% a pass. This is a:
   A) Compile-time error
   B) Runtime error
   C) Logic error
   D) Syntax error
