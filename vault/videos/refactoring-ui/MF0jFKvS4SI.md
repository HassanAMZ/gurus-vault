---
guru: refactoring-ui
id: MF0jFKvS4SI
title: "\"Cruddy by Design\" - Adam Wathan - Laracon US 2017"
date: 20170828
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 40:30
url: https://www.youtube.com/watch?v=MF0jFKvS4SI
transcript: youtube-captions
tags: [controllers, crud, architecture, routing, authorization, nested-resources, resource-modeling, validation, forms, http, rest, domain-modeling, data-modeling, relationships, eloquent, encapsulation, events, maintainability, state-transitions, api-design, responses, refactoring, complexity]
---

# "Cruddy by Design" - Adam Wathan - Laracon US 2017

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20170828 · 40:30 · [watch](https://www.youtube.com/watch?v=MF0jFKvS4SI)

Adam demonstrates how to simplify Laravel applications by splitting large controllers into smaller, resource-focused controllers that use only standard CRUD actions. Through a podcast-platform demo, he shows how nested resources, independently editable properties, relationships, and state changes can become explicit resources; this is backend architecture advice, not UI design guidance.

## Lessons

- [5:35](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=335s) Limit controllers to index, create, store, show, edit, update, and destroy; remodel other operations as resources (*Never Write Custom Actions (NWCA)*). Why: This constraint supplies a concrete way to split large controllers and caps each controller at seven actions. #controllers #crud #architecture
- [9:14](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=554s) Keep separate endpoints in separate actions when they represent different user intentions, rather than branching on an optional ID. Why: The global episode list and a podcast's episode list need different queries, authorization, templates, and view data. #routing #controllers #authorization
- [12:21](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=741s) Give nested resources their own controller, such as PodcastEpisodesController for listing and creating a podcast's episodes. Why: Grouping parent-scoped actions makes route IDs consistent and removes the recurring choice between the parent and child controllers. #nested-resources #routing #controllers
- [14:54](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=894s) Treat a property as its own resource when users can edit it independently, even if it has no separate database table. Why: Combining cover-image replacement with general podcast editing creates conditional validation, such as requiring a title for only one form. #resource-modeling #validation #forms
- [15:25](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=925s) Express cover-image replacement as a PUT to a cover-image resource instead of a POST to an action-named URL. Why: The HTTP verb can communicate replacement while the URL identifies the resource being replaced. #http #routing #rest
- [18:03](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=1083s) To translate a domain verb into CRUD, identify what exists afterward that did not exist before. Why: Subscribing creates a subscription, giving the operation a resource name and a natural store action. #resource-modeling #crud #domain-modeling
- [24:41](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=1481s) Give meaningful many-to-many relationships a domain name, model, and controller rather than treating them only as pivot records. Why: A subscription model provides an identifier and a home for relationship-specific behavior that would otherwise clutter users or podcasts. #data-modeling #relationships #controllers
- [27:14](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=1634s) Use model mutators to accept related objects and set their foreign keys internally when creating a relationship record. Why: This keeps foreign-key column names out of controllers even when the new record references two different models. #eloquent #encapsulation #relationships
- [29:46](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=1786s) Preserve an expressive domain method for publishing instead of writing the publication timestamp directly in a generic update action. Why: Keeping publication behavior together makes it easier to add related effects, such as dispatching a publication event. #domain-modeling #events #maintainability
- [36:00](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=2160s) Consider a resource's particular state or filtered subset as a separate resource with its own controller. Why: Published podcasts can use store and destroy for publishing and unpublishing, avoiding custom actions and branching in a general controller. #state-transitions #resource-modeling #controllers
- [34:58](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=2098s) After a state-changing operation, consider returning the resource's updated representation rather than an empty response. Why: Returning the now-unpublished podcast is often more useful to the frontend than merely confirming that the operation completed. #api-design #responses #state-transitions
- [39:40](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=2380s) Try splitting a large controller by resource before introducing service objects, form-request extractions, or a command bus. Why: The demo redistributes the same 19 actions from two controllers into six, reducing the average from 9.5 to about 3.16 actions without those abstractions. #refactoring #architecture #complexity

## Quotes

- [12:21](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=741s) "if you have a nested resource give it a dedicated controller"
- [40:10](https://www.youtube.com/watch?v=MF0jFKvS4SI&t=2410s) "everything is crud with a little imagination"
