---
guru: refactoring-ui
id: xvHtnLaYxwM
title: "Decoupling Packages From Your Framework"
date: 20150101
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 36:24
url: https://www.youtube.com/watch?v=xvHtnLaYxwM
transcript: youtube-captions
tags: [php, dependencies, maintenance, forms, validation, components, frameworks, architecture, coupling, sessions, dependency-injection, portability, interfaces, documentation, integration, adapters, legacy, abstractions, single-responsibility, spacing, composition, open-source, collaboration]
---

# Decoupling Packages From Your Framework

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20150101 · 36:24 · [watch](https://www.youtube.com/watch?v=xvHtnLaYxwM)

Adam explains how to make PHP packages reusable across frameworks, using a form builder that restores submitted values and displays validation errors. He demonstrates dependency injection, narrowly defined interfaces, framework-specific adapters, and separating core functionality from Bootstrap markup. This is a software architecture talk rather than a lesson on visual UI design or Tailwind.

## Lessons

- [1:33](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=93s) Declare a compatible patch-version range, such as 1.3.x, so dependency updates can deliver fixes without manually replacing copied code (*Semantic versioning*). Why: Composer can retrieve available patch releases during updates, whereas copied libraries often remain unchanged indefinitely. #php #dependencies #maintenance
- [7:09](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=429s) Have the form builder restore previous field values automatically after failed validation instead of repeating lookup logic in every template (*Tell don't ask*). Why: A field-rendering call can handle repopulation itself, removing boilerplate that checks the request or session for each value. #forms #validation #components
- [10:12](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=612s) Check a framework component's transitive dependencies and setup requirements before making it mandatory for your package. Why: Importing Laravel's session implementation also brings several supporting packages and can force another framework's users to maintain a second session system. #dependencies #frameworks #architecture
- [11:12](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=672s) Do not equate having no package dependencies with being decoupled; direct use of PHP's session global still fixes a storage implementation. Why: Frameworks may store sessions in cookies, caches, or databases without using that global, leaving consumers unable to substitute their existing system. #coupling #sessions #php
- [12:12](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=732s) Supply an object's collaborators from outside rather than letting it locate them through globals or static framework calls (*Dependency injection*). Why: A component that knows where dependencies live in one application can fail when moved into an environment organized differently. #dependency-injection #architecture #portability
- [14:15](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=855s) After introducing injection, replace concrete dependency types with interfaces that describe the required behavior. Why: Injecting Laravel's session object still ties the form builder to Laravel; an interface allows another implementation to perform the same role. #interfaces #coupling #dependency-injection
- [16:49](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1009s) Expose explicit interfaces as implementation documentation for developers integrating your package. Why: Consumers can inspect the required methods and parameters, implement them, and supply a compatible replacement without reverse-engineering the package. #interfaces #documentation #integration
- [18:51](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1131s) Support another framework or a legacy application with a thin adapter around its existing facilities. Why: A wrapper can satisfy the package's interface while delegating to the host framework or session global, and can later be replaced as the application changes. #adapters #legacy #integration
- [22:27](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1347s) Define dependencies by what the component needs—previous input and validation errors—not by where your application currently stores them. Why: Calling the abstraction a session still suggests an implementation, even though the data could come from a request, cache, file, or API. #abstractions #interfaces #forms
- [23:30](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1410s) Split the session-shaped contract into an old-input interface with one method and an error-store interface with two methods. Why: Input and errors can come from different sources and change independently, so one combined interface unnecessarily binds their implementations together. #interfaces #single-responsibility #maintenance
- [28:07](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1687s) Render a validation-message element only when there is an error instead of leaving an empty message container in the form. Why: The empty Bootstrap help block still contributes bottom margin and disrupts the intended spacing. #forms #validation #spacing
- [29:38](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1778s) Keep generic form generation in a core package and compose a separate Bootstrap-specific package around it. Why: The outer package only needs to generate Bootstrap markup while delegating input and error handling, leaving the core reusable with other styling systems. #composition #components #forms
- [31:42](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1902s) Treat framework independence as allowing integration, not guaranteeing zero-configuration support for every framework. Why: Spending 45 minutes implementing three small interfaces is still better for a consumer than being unable to use the package at all. #portability #integration #interfaces
- [32:42](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1962s) Make reusable packages accessible beyond your framework community to attract expertise and avoid parallel implementations. Why: Developers in other ecosystems will ignore incompatible packages and build alternatives instead of contributing improvements to a shared implementation. #open-source #collaboration #portability
- [34:45](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=2085s) Use cross-framework portability as a design test even when you only expect to use the package yourself (*SOLID principles*). Why: Considering another environment exposes the real responsibilities and independently changing dependencies earlier, making future maintenance easier. #architecture #maintenance #single-responsibility

## Quotes

- [11:12](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=672s) "just because you have no dependencies doesn't mean that there's no coupling."
- [31:12](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1872s) "you just shouldn't get in their way."
- [32:12](https://www.youtube.com/watch?v=xvHtnLaYxwM&t=1932s) "It doesn't have to work anywhere instantly out of the box."
