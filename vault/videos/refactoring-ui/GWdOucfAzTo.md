---
guru: refactoring-ui
id: GWdOucfAzTo
title: "The Trick to Understanding Scoped Slots in Vue.js"
date: 20180419
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 9:59
url: https://www.youtube.com/watch?v=GWdOucfAzTo
transcript: youtube-captions
tags: [vue, components, slots, javascript, props, lists, component-api, templates, navigation, readability]
---

# The Trick to Understanding Scoped Slots in Vue.js

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20180419 · 9:59 · [watch](https://www.youtube.com/watch?v=GWdOucfAzTo)

This video explains Vue scoped slots by comparing ordinary slots to prop values and scoped slots to functions that receive data from a child component. Using a contact list, it shows how to customize rendered HTML, expose child data, and simplify slot templates with the Vue 2 syntax used in the demonstration.

## Lessons

- [2:04](https://www.youtube.com/watch?v=GWdOucfAzTo&t=124s) Treat parent-provided slot content as belonging to the parent's scope; it cannot directly access a child's loop variables. Why: The contact variable exists inside the list component, but referencing it in the parent produces an undefined-property error. #vue #components #slots
- [3:05](https://www.youtube.com/watch?v=GWdOucfAzTo&t=185s) Pass a function rather than an evaluated expression when the child needs to supply data before producing the result. Why: An expression passed as a prop has already become a value; a function lets the child defer execution and provide arguments. #vue #javascript #props
- [3:36](https://www.youtube.com/watch?v=GWdOucfAzTo&t=216s) Let a list component call a parent-provided function with the current item to customize each item's output. Why: Passing the current contact into the callback lets the parent choose to display only that contact's first name. #components #lists #props
- [4:08](https://www.youtube.com/watch?v=GWdOucfAzTo&t=248s) Use a scoped slot when consumers need to customize HTML, not just the text returned by the demonstrated callback (*Scoped slots as function props*). Why: Scoped slots provide the same data-passing model as a function prop while allowing the consumer to supply template markup. #vue #slots #components
- [5:08](https://www.youtube.com/watch?v=GWdOucfAzTo&t=308s) Expose child data through attributes on the slot outlet, and think of those values as properties of one argument object. Why: The contact slot attribute corresponds to passing an object containing contact, rather than passing contact as a positional argument. #vue #slots #component-api
- [6:38](https://www.youtube.com/watch?v=GWdOucfAzTo&t=398s) In the demonstrated Vue 2 syntax, accept child-provided slot data with slot-scope on a template element when no wrapper is needed. Why: The parent needs an explicit place to receive the argument object before it can access the contact through that object. #vue #slots #templates
- [7:38](https://www.youtube.com/watch?v=GWdOucfAzTo&t=458s) Use scoped-slot data to build item-specific markup, such as contact links whose URLs include each contact's ID. Why: The parent can combine the child's contact data with an anchor element without changing the list component's internal rendering logic. #components #slots #navigation
- [8:08](https://www.youtube.com/watch?v=GWdOucfAzTo&t=488s) In this Vue 2 example, move slot-scope onto an existing root element to remove an unnecessary template wrapper. Why: Once the slot content has an anchor element, that element can receive the slot arguments while producing the same output. #vue #templates #slots
- [8:38](https://www.youtube.com/watch?v=GWdOucfAzTo&t=518s) Destructure the contact property in the slot-scope declaration when it is the only slot value needed. Why: Destructuring removes repeated props-object prefixes while preserving the same rendered result. #javascript #vue #readability

## Quotes

- [9:08](https://www.youtube.com/watch?v=GWdOucfAzTo&t=548s) "think of a scoped slot as just being a function that returns template data"
