---
guru: refactoring-ui
id: MdApmmK71WM
title: "\"Test-Driven Laravel\" – Adam Wathan – Laracon US 2016"
date: 20190104
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 1:20:13
url: https://www.youtube.com/watch?v=MdApmmK71WM
transcript: youtube-captions
tags: [testing, tdd, refactoring, architecture, scope, authentication, development, organization, fixtures, isolation, laravel, api-design, data-modeling, encapsulation, databases, configuration, controllers, readability, feedback, debugging, naming, email, test-doubles, copy, maintainability, integration, events, validation, performance]
---

# "Test-Driven Laravel" – Adam Wathan – Laracon US 2016

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190104 · 1:20:13 · [watch](https://www.youtube.com/watch?v=MdApmmK71WM)

Adam demonstrates test-driven Laravel development, starting with an empty application and later adding notification emails to a working demo. He explains how to combine acceptance and unit tests, choose between fakes, mocks, and spies, and keep tests resilient during refactoring. This is a software-testing talk, not a lesson on UI design or Tailwind.

This is a 1:20:13 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:02](https://www.youtube.com/watch?v=MdApmmK71WM&t=62s) Write a failing test, implement enough to pass it, then refactor while keeping the tests passing (*Test-driven development*). Why: The failing test identifies missing behavior, and the passing suite protects that behavior while the implementation changes. #testing #tdd #refactoring
- [5:11](https://www.youtube.com/watch?v=MdApmmK71WM&t=311s) Start with the smallest core feature that exercises the full request-to-database-to-response path (*Walking skeleton*). Why: This establishes working application infrastructure without spending the first iteration on unrelated setup. #architecture #testing #scope
- [7:13](https://www.youtube.com/watch?v=MdApmmK71WM&t=433s) Prefer an initial feature without authentication dependencies when it still represents the application's core purpose (*Walking skeleton*). Why: Displaying public posts exercises the application end to end without first requiring registration and login. #scope #authentication #development
- [8:14](https://www.youtube.com/watch?v=MdApmmK71WM&t=494s) Begin with a user-facing acceptance test, then add unit tests for smaller components needed to satisfy it (*Outside-in test-driven development*). Why: The outer test defines the desired system behavior while the inner loop develops individual components. #testing #tdd #architecture
- [9:49](https://www.youtube.com/watch?v=MdApmmK71WM&t=589s) Keep acceptance tests and component tests in separate feature and unit folders before adding more elaborate organization. Why: He finds this simple distinction sufficient for keeping the two testing levels understandable. #testing #organization
- [12:22](https://www.youtube.com/watch?v=MdApmmK71WM&t=742s) Create prerequisite records directly in acceptance tests instead of navigating unrelated registration and posting workflows (*Direct model access*). Why: Direct setup is faster and prevents the test from depending on features outside the behavior being checked. #testing #fixtures #isolation
- [12:54](https://www.youtube.com/watch?v=MdApmmK71WM&t=774s) Use model factories to supply default data, overriding only the attributes relevant to the test. Why: Factories reduce repetitive setup and make the important conditions easier to identify. #testing #fixtures #laravel
- [13:54](https://www.youtube.com/watch?v=MdApmmK71WM&t=834s) Write tests against the API you want to use, even before its classes and methods exist (*Programming by wishful thinking*). Why: Test failures reveal which pieces are missing, letting the desired usage guide implementation. #tdd #api-design #development
- [14:55](https://www.youtube.com/watch?v=MdApmmK71WM&t=895s) Set up model relationships through relationship methods rather than scattering foreign-key assignments throughout the code. Why: Relationship methods avoid leaking database column details into callers and test setup. #data-modeling #encapsulation #laravel
- [17:28](https://www.youtube.com/watch?v=MdApmmK71WM&t=1048s) Try an in-memory SQLite database for initial tests when the application can support it. Why: It avoids provisioning a separate database and discards test data afterward, though he notes some applications outgrow it. #testing #databases #configuration
- [27:20](https://www.youtube.com/watch?v=MdApmmK71WM&t=1640s) Move database lookup details behind an expressive model method when that better communicates the controller's intent. Why: A named lookup operation says what the controller needs without filling it with query-building details. #api-design #controllers #readability
- [33:12](https://www.youtube.com/watch?v=MdApmmK71WM&t=1992s) While learning TDD, run tests after very small changes; increase the batch size once you can reliably predict failures (*Test-driven development*). Why: Frequent feedback discourages adding untested requirements, such as a length constraint no test has requested. #tdd #feedback #scope
- [35:13](https://www.youtube.com/watch?v=MdApmmK71WM&t=2113s) Drop to a focused unit test when an acceptance-test failure is too distant from the code that needs changing (*Outside-in test-driven development*). Why: Smaller tests usually provide more actionable feedback than a broad system failure. #testing #debugging #feedback
- [38:19](https://www.youtube.com/watch?v=MdApmmK71WM&t=2299s) Give a distinct behavior its own descriptively named test, even if its setup resembles an existing test. Why: A separate notification test communicates the email requirement more clearly than hiding it inside a general follow-user test. #testing #naming #readability
- [48:13](https://www.youtube.com/watch?v=MdApmmK71WM&t=2893s) For email behavior, assert the recipient, relevant content, and subject through an in-memory fake rather than mocking nested mail callbacks (*Test doubles: fakes*). Why: His callback mocks either miss a wrong recipient or become fragile when harmless method chaining and ordering change. #testing #email #test-doubles #refactoring
- [55:26](https://www.youtube.com/watch?v=MdApmmK71WM&t=3326s) Assert against stable message content instead of exact copy unless the precise wording is part of the requirement. Why: Checking a distinguishing subject phrase allows copy edits while still detecting that the wrong notification was sent. #testing #copy #maintainability
- [1:05:49](https://www.youtube.com/watch?v=MdApmmK71WM&t=3949s) Keep an acceptance test that exercises the full system when moving behavior into events and listeners. Why: His listener unit test passes while the application fails because the event and listener have not been connected. #testing #integration #events
- [1:09:00](https://www.youtube.com/watch?v=MdApmmK71WM&t=4140s) When testing event dispatch, verify the payload as well as the event type. Why: An event-type assertion still passes when follower and followed arguments are reversed, even though application behavior is wrong. #testing #events #validation
- [1:12:12](https://www.youtube.com/watch?v=MdApmmK71WM&t=4332s) Compare persistent record identifiers when event assertions involve separately loaded instances of the same model. Why: Object identity checks fail when two instances represent the same database record but occupy different places in memory. #testing #events #data-modeling
- [1:15:50](https://www.youtube.com/watch?v=MdApmmK71WM&t=4550s) Use a spy when interaction checks should happen after the action alongside the test's other assertions (*Arrange, Act, Assert*). Why: Spies preserve arrange-act-assert organization and ignore unspecified calls without extra mock configuration. #testing #test-doubles #readability
- [1:17:22](https://www.youtube.com/watch?v=MdApmmK71WM&t=4642s) Build models in memory and skip migrations when a unit test only reads attributes and needs no persistence or relationships. Why: His example drops from roughly 113–117 milliseconds to 64–78 milliseconds, at the cost of assuming database-independent behavior. #testing #performance #databases

## Quotes

- [13:54](https://www.youtube.com/watch?v=MdApmmK71WM&t=834s) "you just kind of write the code that you wish you had"
- [55:26](https://www.youtube.com/watch?v=MdApmmK71WM&t=3326s) "you want to try and assert against the most stable thing possible"
- [1:06:20](https://www.youtube.com/watch?v=MdApmmK71WM&t=3980s) "at least it fails so you don't deploy something that's broke into production"
