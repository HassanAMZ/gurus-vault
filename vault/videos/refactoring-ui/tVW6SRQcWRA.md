---
guru: refactoring-ui
id: tVW6SRQcWRA
title: "TDD: The Good Parts"
date: 20150101
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 41:44
url: https://www.youtube.com/watch?v=tVW6SRQcWRA
transcript: youtube-captions
tags: [tdd, testing, refactoring, maintainability, architecture, coupling, naming, readability, code-quality, events, api-design, developer-experience, tradeoffs, scope, acceptance-criteria, isolation, test-doubles, integration, mocking, business-rules, database, laravel, test-strategy, pragmatism, deployment]
---

# TDD: The Good Parts

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20150101 · 41:44 · [watch](https://www.youtube.com/watch?v=tVW6SRQcWRA)

Adam explains how to use test-driven development without letting strict isolation make application code harder to understand or change. Through PHP and Laravel examples, he shows how excessive mocking can hide broken integrations, make tests depend on implementation details, and distort otherwise simple designs.

## Lessons

- [2:34](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=154s) Write a failing test, implement the simplest passing solution, then improve the design while keeping tests green (*Red-Green-Refactor*). Why: This builds a regression suite that can catch breakage when features change or code is deployed. #tdd #testing #refactoring
- [8:13](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=493s) Keep each business rule in one place and separate responsibilities so changes do not spread across the system. Why: Duplication, tightly coupled implementations, and classes that mix HTML rendering with database access make maintenance harder. #maintainability #architecture #coupling
- [8:43](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=523s) Prefer explicit, descriptive method names over abbreviations, even when the names become long. Why: A developer returning to the code should understand what a method does without decoding clever shorthand. #naming #readability #code-quality
- [11:20](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=680s) Weigh the readability cost before replacing an explicit sequence with events and listeners. Why: A registration flow that visibly creates a user and sends confirmation exposes behavior that a hidden listener can obscure. #architecture #readability #events
- [13:22](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=802s) Consider accepting several useful input representations when the class can normalize them internally. Why: A date-range API accepting date objects, date strings, or timestamps becomes easier to use despite added internal complexity. #api-design #developer-experience #tradeoffs
- [15:55](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=955s) Use test-first development to try out the public API before committing to its implementation. Why: Writing realistic calls first helps reveal suitable method names, parameters, and interaction patterns. #tdd #api-design #developer-experience
- [16:57](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=1017s) Turn the feature's acceptance criteria into tests before coding, and stop when they pass and the design is satisfactory. Why: A defined finish line prevents speculative additions from stretching an afternoon's task into several days. #tdd #scope #acceptance-criteria
- [17:59](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=1079s) Use isolation to solve a specific testing problem rather than treating it as a requirement for every dependency. Why: Isolation has costs, and making everything independently testable can undermine simplicity and readability. #testing #isolation #tradeoffs
- [23:04](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=1384s) Use real collaborators when they are cheap to construct and their interfaces need to stay synchronized. Why: His product stub retains an obsolete price method after a rename, allowing tests to pass while the application fails. #testing #test-doubles #integration
- [26:39](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=1599s) Test calculated results with a real collection instead of requiring a particular collection method to be called. Why: Summing with sum, reduce, or a loop produces the same result, but a stub expecting sum rejects the other valid implementations. #testing #refactoring #coupling
- [30:14](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=1814s) Do not treat a mocked query chain matching the implementation as proof that the business rule works. Why: A test that merely repeats the expected query can pass even when that query selects the wrong orders. #testing #mocking #business-rules
- [34:49](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=2089s) Test open-order retrieval with an in-memory database, two shipped orders, and one unshipped order. Why: Asserting that the result includes the unshipped order and excludes shipped orders verifies behavior without prescribing the query. #database #testing #laravel #refactoring
- [38:23](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=2303s) Choose test boundaries using what you know about the system and how you expect it to change. Why: No universal checklist can determine the right design or whether an isolated or broader test will provide more value. #test-strategy #architecture #tradeoffs
- [40:54](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=2454s) If a clean isolated test is blocking progress, exercise the real workflow and assert the resulting system state. Why: Even an inelegant test can provide useful evidence that the feature works, without first achieving an ideal design. #testing #pragmatism #deployment

## Quotes

- [17:59](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=1079s) "Isolation is a solution to another problem, but it's not the solution to every problem."
- [39:54](https://www.youtube.com/watch?v=tVW6SRQcWRA&t=2394s) "But you're not writing tests to impress anyone."
