---
title: "Why DSA and System Design Matter More in the Age of AI"
date: "2026-05-22"
excerpt: "AI can write your code, but it cannot think for you. Here's why data structures, algorithms, and system design are more valuable now than they've ever been."
---

## The Narrative We Keep Hearing

Every few months, a new wave of AI tooling arrives and the internet declares that software engineers are obsolete. GitHub Copilot writes your functions. ChatGPT debugs your stack traces. Claude drafts your architecture documents. The message, delivered with just enough confidence to be unsettling, is this: if you cannot code faster than an AI, why are you here?

I have been building software for over a decade — distributed systems, cloud-native platforms, event-driven architectures across supply chain and healthcare. And I want to push back on that narrative, clearly and specifically.

DSA and system design are not relics. They are the lens through which you decide whether the code an AI hands you is any good.

---

## What AI Is Actually Doing

When you ask an AI to write a function, it is doing sophisticated pattern completion. It has seen millions of code examples and it is surfacing the most statistically likely answer to your prompt. That is genuinely useful — for boilerplate, for well-trodden patterns, for reducing the time between thought and working prototype.

But pattern completion has a ceiling.

Ask an AI to design a multi-tenant supply planning system that must handle 50,000 concurrent plan evaluations with sub-second read latency. The output will look plausible. The class names will be sensible. The comments will be coherent. And underneath it all, you may find a design that falls over entirely at scale because it chose the wrong data structure, picked a naive traversal, or ignored write amplification on the underlying storage.

The AI does not know it made a mistake. It cannot feel the pain of a 3 AM incident. You need to.

---

## DSA: The Difference Between Code That Works and Code That Scales

Here is a concrete example I have seen play out more than once.

A developer — talented, well-intentioned — asks an AI to write a function that checks whether a given SKU exists in an active product catalogue. The AI returns something that iterates through a list on every call. The code is correct. The tests pass. It ships.

Three months later, the catalogue has grown to 200,000 SKUs and the feature that felt instant in staging is now timing out in production.

The fix is a hash set. A data structure any CS graduate has seen. The problem is that nobody stopped to ask: *what is the time complexity of this lookup, and will it hold as the input grows?*

AI did not ask that question because AI is not responsible for your production SLAs. You are.

Understanding Big O notation, knowing when to reach for a trie versus a hash map versus a sorted array, recognising the difference between amortised and worst-case complexity — these are not interview tricks. They are the skills that let you evaluate generated code with authority rather than trust.

---

## System Design: The Layer AI Cannot Reach

If DSA is about correctness and efficiency at the function level, system design is about correctness and resilience at the architectural level — and this is where the gap between AI-generated suggestions and engineering judgement becomes most pronounced.

System design is fundamentally about trade-offs under constraints that are specific to your context:

- Your team's operational maturity
- Your organisation's tolerance for eventual consistency
- Your budget for infrastructure versus engineering time
- The regulatory environment your data lives in
- The failure modes your users will actually encounter

An AI can describe the CAP theorem. It can explain what a message queue does. It can sketch out a CQRS pattern. But it cannot weigh those patterns against the fact that your team has never operated Kafka before, that your client's compliance requirements prohibit cross-region data replication, or that you have one backend engineer and a twelve-week deadline.

Those judgements require accumulated experience, domain knowledge, and an understanding of first principles that no prompt can fully convey.

When I architected a real-time data synchronisation engine using AWS AppSync, the interesting decisions were not the ones an AI would have surfaced first. They were about conflict resolution strategies when two clients wrote to the same record within the same event window, about how to model the DynamoDB schema so that the most frequent access patterns did not require expensive scans, and about which consistency guarantees we could safely relax without degrading the user experience. These were system design decisions rooted in understanding data structures, distributed systems theory, and the specific constraints of the problem.

---

## The Prompting Trap

There is a seductive new skill being marketed as the replacement for engineering fundamentals: prompt engineering. The idea is that if you can describe your problem well enough, the AI will solve it for you.

Prompting is a real and useful skill. I use it daily. But it is not a substitute for understanding what you are building.

Here is why: a vague question gets a vague answer. To write a precise prompt, you need a precise mental model of the problem. To have a precise mental model, you need to understand the domain — including the algorithmic and architectural considerations that shape good solutions. The better your foundations, the more useful AI becomes as a tool, because you can direct it precisely and evaluate its output critically.

Engineers who lack these foundations are not empowered by AI. They are misled by it. They ship the confident-sounding wrong answer.

---

## What This Means Practically

None of this is an argument to ignore AI tooling or to gatekeep the profession behind algorithm puzzles. It is an argument for keeping the fundamentals sharp, deliberately.

A few things I find useful:

**Read the generated code, every time.** Not to distrust it, but to understand it. If you cannot explain why it works, you cannot defend it when it breaks.

**Ask the complexity question.** Before any piece of logic goes to production, ask: what happens to this when the input is ten times larger? The answer shapes the design.

**Practise system design as a thinking exercise.** You do not need a whiteboard session to design a URL shortener or a rate limiter. Doing it occasionally keeps the mental model sharp and surfaces assumptions you did not know you were making.

**Understand the data.** Most system design problems come down to how data is read, written, and moved. Understanding your data access patterns — and the structures that serve them efficiently — is the core skill underneath almost every architectural decision.

---

## The Longer View

The engineers who will thrive in an AI-saturated industry are not the ones who can move fastest from prompt to output. They are the ones who can tell the difference between an output that is correct and one that merely appears correct. They are the ones who can see three steps ahead in a system's failure modes. They are the ones who understand why a distributed system behaves the way it does under load, and what to do about it.

That is not knowledge you absorb by reading a README. It is knowledge you build by understanding data structures, by working through algorithmic complexity, by designing systems on paper before you build them in the cloud.

AI is an extraordinary accelerant. But acceleration in the wrong direction just gets you to the wrong place faster.

The foundations matter. Arguably, they have never mattered more.
