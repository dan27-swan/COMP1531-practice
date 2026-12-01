# Q22 · Marks file (10 marks)

Each line of a marks file looks like `z1234567,Rani,85`. Complete `q22/marks.ts`:

**a) `parseLine(line)`** (4 marks) returns `{ zid, name, mark }` with each field trimmed and `mark` a number.
Throw an `Error` with exactly these messages, checked in this order:

1. `'Wrong number of fields'`: not exactly 3 comma-separated fields
2. `'Bad zID'`: not `z` followed by exactly 7 digits
3. `'Missing name'`: the name is blank
4. `'Bad mark'`: not a whole number from 0 to 100 (digits only)

**b) `summarise(lines)`** (3 marks) returns `{ count, average, invalid }`: how many lines parsed, their average
mark **rounded to 1 decimal place** (0 if none), and how many lines threw. Blank lines are ignored entirely.

**c) `gradeCounts(lines)`** (3 marks) returns how many valid lines got each grade, with **all five** keys
present: HD ≥ 85, DN ≥ 75, CR ≥ 65, PS ≥ 50, FL otherwise. Invalid and blank lines are skipped.

```ts
parseLine(' z1234567 , Rani , 85 ')   // { zid: 'z1234567', name: 'Rani', mark: 85 }
parseLine('z123,Rani,85')              // throws Error('Bad zID')
summarise(['z1111111,A,80', 'oops', '', 'z2222222,B,75'])  // { count: 2, average: 77.5, invalid: 1 }
gradeCounts(['z1111111,A,80'])         // { HD: 0, DN: 1, CR: 0, PS: 0, FL: 0 }
```

**Test:** `python3 check.py 11 q22`
