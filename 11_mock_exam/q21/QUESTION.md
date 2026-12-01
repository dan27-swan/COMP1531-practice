# Q21 · Problem solving (10 marks)

Complete the functions in `q21/assorted.ts`:

1. `countVowels(s)`: how many of `a e i o u` (either case) are in `s`. (2 marks)
2. `longestWord(s)`: the longest space-separated word; the **first** one if tied; `''` if there are no words.
   Multiple spaces may separate words. (2 marks)
3. `rotateRight(nums, k)`: a **new** array with every element moved `k` places to the right, wrapping around.
   `k ≥ 0` and may be larger than the array. (3 marks)
4. `pairsSum(nums, target)`: how many pairs of **positions** `i < j` have `nums[i] + nums[j] === target`. (3 marks)

```ts
countVowels('Software Engineering')  // 8
longestWord('a  quick  brown fox')     // 'quick'
rotateRight([1, 2, 3, 4, 5], 2)        // [4, 5, 1, 2, 3]
rotateRight([1, 2, 3], 7)              // [3, 1, 2]
pairsSum([1, 2, 3, 2], 4)              // 2   (1+3 and 2+2)
```

**Test:** `python3 check.py 11 q21`
