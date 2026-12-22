---
guru: refactoring-ui
id: Arb1qbGzr1k
title: "Working on the Tailwind UI back-end Laravel app"
date: 20191220
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:22:11
url: https://www.youtube.com/watch?v=Arb1qbGzr1k
transcript: youtube-captions
tags: [components, design-process, application-ui, data-modeling, bundles, product-access, testing, dashboards, content-management, version-control, imports, identity, examples, information-architecture, architecture, product-types, fixtures, dependencies, backend, maintenance, tdd, implementation, code-clarity, collections, data-integrity, database, performance, scope, html, parsing]
---

# Working on the Tailwind UI back-end Laravel app

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20191220 · 1:22:11 · [watch](https://www.youtube.com/watch?v=Arb1qbGzr1k)

Adam builds part of the Laravel back end for Tailwind UI, using tests to work through product access, bundles, and importing component files into a database. The stream teaches practical data modeling and incremental test-driven development rather than visual design or Tailwind styling.

This is a 1:22:11 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:16](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=196s) Develop application components inside a realistic app before extracting reusable controls, lists, tabs, and headers. Why: Their hiring-app design provides a working context for discovering the application UI components the kit needs. #components #design-process #application-ui
- [5:19](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=319s) Separate products from purchasable packages, with each package granting access to one or more products. Why: This supports selling individual kits now and discounted bundles later without changing what a product represents. #data-modeling #bundles #product-access
- [6:52](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=412s) Test that overlapping purchases produce one dashboard entry per accessible product. Why: Two purchased bundles can contain the same product, but customers should not see duplicate entries. #testing #dashboards #product-access
- [8:23](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=503s) Keep component HTML and product metadata in version-controlled files, then import them into the application. Why: He wants the source content tracked in version control and editable outside the Laravel app rather than maintained through database seeding. #content-management #version-control #components
- [9:24](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=564s) Give each imported product a permanent UUID so renaming it updates the existing record. Why: Repeated deployment imports should replace the matching product rather than add another copy when its name changes. #data-modeling #imports #identity
- [10:54](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=654s) Separate full-page examples from the individual components customers will reuse. Why: Complete pages demonstrate what customers can build, while the component collection serves their implementation workflow. #components #examples #information-architecture
- [13:28](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=808s) For structurally different product types, consider a template identifier that selects a dedicated importer (*Strategy pattern*). Why: A book needs chapters and different file conventions from an HTML component kit, even if both live in one customer portal. #architecture #imports #product-types
- [19:13](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=1153s) Test imports with a small fixture product instead of the entire production catalog. Why: The real products would create too much content to make focused assertions against. #testing #fixtures #imports
- [42:47](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=2567s) Declare a library as a direct dependency when application code uses it directly. Why: A YAML parser may already be installed through another package, but he does not want to rely on that indirect dependency. #dependencies #backend #maintenance
- [47:35](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=2855s) Start with the simplest insert that satisfies the test, then add update behavior when a new test requires it (*Test-driven development*). Why: He postpones upsert logic until a test demonstrates the need, allowing requirements to drive implementation. #testing #tdd #implementation
- [49:07](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=2947s) Use an ordinary loop for side effects; use a mapping operation when transforming a list into new values. Why: Wrapping the import loop in a collection callback adds no benefit when the operation is not a list transformation. #code-clarity #collections #backend
- [51:15](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=3075s) Explicitly allowlist imported fields instead of passing the entire metadata array into model creation. Why: Selecting fields such as name and description makes the intended database writes explicit rather than relying on unrestricted assignment. #data-integrity #imports #backend
- [54:01](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=3241s) Test re-imports by checking the original values, running the import, and verifying changed values on the same record (*Test-driven development*). Why: Checking that the count stays at one and the original ID remains proves the importer updates rather than duplicates or replaces the product. #testing #imports #data-integrity
- [58:47](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=3527s) Use bulk upsert for large component batches rather than issuing a separate update-or-create operation for every item. Why: He contrasts inserting 100 components in one query with performing a separate operation for each component. #database #performance #imports
- [1:01:22](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=3682s) Defer support for additional product types until tests actually exercise those types (*Test-driven development*). Why: Although he anticipates template-specific importers, the current tests only require a component kit, so a simpler implementation is sufficient. #architecture #tdd #scope
- [1:11:21](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=4281s) Disable Markdown conversion when parsing YAML front matter from files whose body is HTML. Why: The parser converts the body as Markdown by default, but the importer needs the component's HTML content. #html #parsing #imports

## Quotes

- [42:47](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=2567s) "Better to pull it in directly."
- [47:35](https://www.youtube.com/watch?v=Arb1qbGzr1k&t=2855s) "And we'll just rely on our tests to tell us if we need to do more."
