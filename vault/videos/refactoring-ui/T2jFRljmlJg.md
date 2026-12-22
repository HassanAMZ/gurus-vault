---
guru: refactoring-ui
id: T2jFRljmlJg
title: "Practicing Elixir – Roman Numerals and Binary Conversion"
date: 20160305
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 54:08
url: https://www.youtube.com/watch?v=T2jFRljmlJg
transcript: youtube-captions
tags: [testing, elixir, implementation, algorithms, recursion, data-structures, ordering, data-modeling, edge-cases, types, debugging, pattern-matching, readability, pipelines, data-transformation, enumeration, functions, validation, regex, refactoring]
---

# Practicing Elixir – Roman Numerals and Binary Conversion

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20160305 · 54:08 · [watch](https://www.youtube.com/watch?v=T2jFRljmlJg)

This live coding session builds Roman-numeral and binary-to-decimal converters in Elixir using tests, recursion, pattern matching, and transformation pipelines. It explains how to choose ordered data structures, unpack function arguments, and handle invalid input; it does not cover UI or SaaS design.

## Lessons

- [0:34](https://www.youtube.com/watch?v=T2jFRljmlJg&t=34s) Start with the smallest test, make it pass, and introduce more demanding examples incrementally (*Test-driven development*). Why: He initially returns a fixed numeral, then uses subsequent failures to reveal missing conversion rules. #testing #elixir #implementation
- [2:07](https://www.youtube.com/watch?v=T2jFRljmlJg&t=127s) Convert Roman numerals by dividing by each denomination, repeating its symbol, and recursively converting the remainder. Why: For 15, dividing by 10 produces one X and leaves 5 for the next conversion step. #algorithms #recursion #elixir
- [2:39](https://www.youtube.com/watch?v=T2jFRljmlJg&t=159s) Store Roman-numeral denominations in a descending list of tuples rather than an unordered map. Why: The conversion must process larger values before smaller ones, so iteration order is part of correctness. #data-structures #ordering #elixir
- [6:18](https://www.youtube.com/watch?v=T2jFRljmlJg&t=378s) Represent subtractive forms such as IX as explicit entries instead of allowing arbitrary subtraction between symbols. Why: Nine requires IX, while a combination such as IM is not a valid way to represent 999. #algorithms #data-modeling #edge-cases
- [11:57](https://www.youtube.com/watch?v=T2jFRljmlJg&t=717s) Use integer division when the quotient determines how many times to duplicate a string. Why: Ordinary division produces a float, which causes the string-duplication function to reject the argument. #elixir #types #debugging
- [13:00](https://www.youtube.com/watch?v=T2jFRljmlJg&t=780s) Give the recursive converter a zero-input clause that returns an empty string. Why: Once the remainder reaches zero, concatenating an empty string ends the conversion without adding another symbol. #recursion #pattern-matching #elixir
- [18:13](https://www.youtube.com/watch?v=T2jFRljmlJg&t=1093s) Destructure nested tuples and list heads directly in function parameters instead of extracting them through temporary variables. Why: Pattern matching exposes the symbol, value, and remaining list immediately, avoiding meaningless names for intermediate containers. #pattern-matching #readability #elixir
- [21:57](https://www.youtube.com/watch?v=T2jFRljmlJg&t=1317s) Pass the remaining denomination list into the recursive call rather than restarting with the full list. Why: The remainder cannot use the denomination just processed; advancing also lets a too-large denomination yield to smaller ones. #recursion #algorithms #elixir
- [35:20](https://www.youtube.com/watch?v=T2jFRljmlJg&t=2120s) For binary conversion, reverse the digits, attach zero-based indexes, map each 1 to two raised to its index, and sum. Why: Binary place values run from right to left, so reversing makes each index correspond to the correct exponent. #algorithms #pipelines #data-transformation
- [36:28](https://www.youtube.com/watch?v=T2jFRljmlJg&t=2188s) Use Enum.with_index to attach positions to elements instead of maintaining a separate exponent counter. Why: It produces element-index tuples that can feed directly into the binary conversion's mapping step. #elixir #enumeration #data-transformation
- [41:41](https://www.youtube.com/watch?v=T2jFRljmlJg&t=2501s) Use multiple pattern-matched clauses in an anonymous function to give included and excluded binary digits different results. Why: One clause computes the power of two, while the other returns zero before the values are summed. #pattern-matching #functions #elixir
- [46:48](https://www.youtube.com/watch?v=T2jFRljmlJg&t=2808s) Validate the entire binary string before conversion when any invalid character must make the whole result zero. Why: A character-by-character calculation can process valid digits before encountering an invalid one; he adds a regex check for nonbinary characters. #validation #edge-cases #regex
- [49:59](https://www.youtube.com/watch?v=T2jFRljmlJg&t=2999s) Remove an intermediate Boolean-mapping step when the following function can pattern-match the original digit directly. Why: The digit and index already contain everything needed to choose between a power of two and zero. #refactoring #pipelines #pattern-matching

## Quotes

- [2:39](https://www.youtube.com/watch?v=T2jFRljmlJg&t=159s) "maps in Elixir are not ordered"
- [25:05](https://www.youtube.com/watch?v=T2jFRljmlJg&t=1505s) "it's only when the remainder is zero that we do nothing which makes perfect sense"
