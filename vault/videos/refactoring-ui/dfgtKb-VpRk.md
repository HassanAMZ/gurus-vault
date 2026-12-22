---
guru: refactoring-ui
id: dfgtKb-VpRk
title: "\"Resisting Complexity\" - Adam Wathan - Laracon US 2018"
date: 20181018
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 36:11
url: https://www.youtube.com/watch?v=dfgtKb-VpRk
transcript: youtube-captions
tags: [object-oriented-design, api-design, encapsulation, refactoring, dependency-management, trade-offs, dependency-injection, events, separation-of-concerns, naming, god-objects, domain-modeling, controllers, code-organization, checkout, payments, polymorphism, testing, functions, php, software-design, complexity, announcements, background-jobs, purchases, licensing]
---

# "Resisting Complexity" - Adam Wathan - Laracon US 2018

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20181018 · 36:11 · [watch](https://www.youtube.com/watch?v=dfgtKb-VpRk)

Adam explains how treating methods as things you can do to an object, rather than abilities an object has, can simplify object-oriented code. Using his course platform, he demonstrates removing unnecessary service classes, improving encapsulation, splitting oversized objects, and choosing pragmatic approaches to dependencies and testing. This is a backend software-design talk, not a UI-design tutorial.

## Lessons

- [5:04](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=304s) Design methods around what can be done to an object, rather than what that object can do to something else (*Methods as affordances*). Why: Built-in APIs split a string or format a date directly; they do not require separate objects to perform those operations. #object-oriented-design #api-design
- [10:13](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=613s) Keep state-changing behavior on the object whose state changes when that removes unnecessary knowledge from other classes (*Encapsulation*). Why: Moving announcement broadcasting onto the announcement keeps its broadcast timestamp update inside the object instead of exposing that detail to a broadcaster. #encapsulation #refactoring
- [13:48](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=828s) Consider global container access when a dependency has one environment-configured implementation and injection adds little useful flexibility. Why: He compares a single queue dispatcher with PHP's globally accessed timezone database: convenient APIs can justify sacrificing flexibility nobody needs. #dependency-management #api-design #trade-offs
- [14:19](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=859s) Pass a dependency into the method when you want to avoid container coupling without introducing a separate service class (*Method injection*). Why: An announcement can accept the queue dispatcher as a method argument and still handle its own broadcasting. #dependency-injection #refactoring
- [17:58](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1078s) Move ancillary work into event listeners while leaving the core operation explicit. Why: Creating course licenses is the essential fulfillment work; sending a confirmation email can respond to a purchase-fulfilled event. #events #separation-of-concerns
- [18:30](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1110s) Name an event listener after its specific action, such as sending a fulfillment email, rather than merely the event it receives. Why: An action-based name explains the listener's responsibility, whereas a generic event-based listener name does not. #naming #events
- [21:36](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1296s) Reduce oversized user objects by moving methods to the resource being acted on and passing the user as an argument (*Methods as affordances*). Why: Redeeming a license belongs on the license; treating users as actors otherwise makes their class accumulate unrelated behavior. #god-objects #domain-modeling #refactoring
- [23:37](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1417s) Structure a controller action as four stages: fetch data, validate the request, perform the operation, and return a response (*Four-stage controller action*). Why: Separating these stages makes it easier to notice when the operation itself has grown large enough to extract. #controllers #code-organization
- [24:07](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1447s) When extracting a workflow, identify both the operation and the thing it acts on to discover a useful domain object (*Methods as affordances*). Why: A purchase does not exist until processing finishes, so a checkout is the object that can be completed to produce one. #domain-modeling #checkout #refactoring
- [26:09](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1569s) Inject a payment gateway into checkout completion when the same workflow may need different payment providers (*Method injection*). Why: Supporting both PayPal and Stripe is a concrete reason to allow interchangeable implementations instead of resolving one fixed gateway globally. #payments #dependency-injection #polymorphism
- [30:53](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1853s) For a replaceable operation such as random-code generation, use a function rather than inventing a one-method generator service. Why: The test needs a predictable return value, not a new domain object; a container-bound callable can supply that substitution. #testing #functions #dependency-management
- [31:55](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1915s) Use an invokable class when a replaceable function needs a clear name and namespace in PHP (*Invokable classes*). Why: It avoids an unstructured string-named container binding while making clear that the class represents a callable operation. #php #functions #naming
- [35:01](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=2101s) Treat doer-style classes as an available option, not the automatic first solution or something universally forbidden. Why: His aim is to expand the design alternatives considered before adding another class, not impose a blanket naming rule. #software-design #complexity #trade-offs

## Cases

- [8:42](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=522s) **Online programming-course platform**: Sending announcements requires a separate broadcaster that also updates the announcement's internal state. → Move broadcasting onto the announcement and let it update its own broadcast timestamp. Keep the expensive email fan-out in a background job. #announcements #encapsulation #background-jobs
- [15:53](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=953s) **Online programming-course platform**: A purchase-fulfillment service creates licenses and sends confirmation emails through a separate doer object. → Put fulfillment on the purchase itself and remove the service. Dispatch a fulfillment event so a specifically named listener can send the email. #purchases #events #refactoring
- [21:36](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1296s) **Online programming-course platform**: License redemption lives on the user, adding more behavior to an already overloaded class. → Move redemption onto the license and pass in the user. Update the license internally and emit a redemption event for ancillary work. #licensing #god-objects #encapsulation
- [24:38](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1478s) **Online programming-course platform**: The purchase controller handles charging, purchase creation, and fulfillment, with further complexity likely from coupons. → Introduce a checkout containing the product and buyer email. Complete it with a payment gateway and payment token, returning the resulting purchase. #checkout #controllers #domain-modeling
- [29:18](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1758s) **Online programming-course platform**: A fulfillment test cannot assert a known license code because production code generates a random 32-character value. → Extract code generation into a container-bound callable or invokable class. Replace it in the test with a function returning a fixed code. #testing #licensing #functions

## Quotes

- [20:03](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1203s) "name your event listeners like actions not like nouns"
- [28:16](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1696s) "sometimes you just need a function"
