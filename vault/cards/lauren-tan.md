---
guru: lauren-tan
channels: [@laurentanpoteto, @potetotes]
videos: 1
built: 2026-12-12
---

# Lauren Tan (@poteto)

AI engineering · [Primary sources](lauren-tan-sources.md) · [All gurus](../README.md)

## Latest

- 2026-11-17 · **Lauren Tan (@poteto)** · Layer formal and property-based checks onto runtime verification for difficult behavior. Her team model-checks cross-device notification flows in TLA+, uses Lean for virtualization algorithms, and tries property-based testing on UIs. ([10:47](../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=647s))
- 2026-11-17 · **Lauren Tan (@poteto)** · Ban nearly all code comments if agents use them to excuse quick fixes, and write lint errors that direct the agent to the root cause. ([8:13](../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=493s))

## Who they are

Lauren Tan maintains React Compiler and wrote [pstack](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/README.md#L1-L13). Her [Atlas example](https://github.com/poteto/verification-skill-example/blob/d5abe70d0d8c671672b6cef4069363f26c488feb/README.md#L1-L33) shows how to teach an agent to check a large app one feature at a time. Atlas is fictional. This card draws on her published engineering documents.

## How they decide

1. **Separate the possible causes.** When a report fits several problems, name the observation that would distinguish each one. Start with the description and the code that produced the result. [Reframe](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/reframe/SKILL.md#L7-L16)
2. **Make the states explicit.** When multiple screens keep adding branches for the same condition, give that condition a single representation. Keep a simple local check if a new abstraction would leave every branch in place. [Model the domain](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-model-the-domain/SKILL.md#L7-L15)
3. **Test what a user can observe.** Imagine breaking the result, then imagine rewriting the implementation with the result intact. A useful test catches the first change and survives the second. Derive the expected result independently. [Behavior tests](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-test-behavior-not-implementation/SKILL.md#L9-L16)
4. **Check what the metric counts.** Decide what result would change the decision. Look for missing work, cached responses or failures that could produce a good number. For performance comparisons, record the spread across runs. [Explain the number](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-explain-the-number/SKILL.md#L7-L14)
5. **Prevent repeat errors.** When a correction recurs, put it into a check the system runs. Keep a concrete example in the instructions when a person still needs to judge the result. [Encode lessons in structure](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-encode-lessons-in-structure/SKILL.md#L1-L11)

## Frameworks

The [Atlas feature map](https://github.com/poteto/verification-skill-example/blob/d5abe70d0d8c671672b6cef4069363f26c488feb/README.md#L18-L33) records what a feature does, how someone reaches it, how to exercise it and where the check can mislead. Update the map when the feature changes. For a journey that crosses screens, follow the user from the trigger to a stable outcome, then verify the effect by switching back, reloading or reading the saved state. [Proof criteria](https://github.com/poteto/verification-skill-example/blob/d5abe70d0d8c671672b6cef4069363f26c488feb/.cursor/skills/verify-atlas/SKILL.md#L82-L100)

## Look deeper

[Testing and debugging](../topics/ai-engineering/testing-and-debugging.md) · [Architecture and software design](../topics/ai-engineering/architecture-and-software-design.md) · [Agent harnesses](../topics/ai-engineering/agent-harnesses.md) · [Design interactions and interface states](../topics/design/interaction-and-interface-states.md) · [Code review](../topics/ai-engineering/code-review.md)

<!-- reviewed: Fnq63Zy8XOo -->
