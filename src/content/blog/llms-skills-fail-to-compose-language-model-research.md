---
title: "LLMs Can Learn Individual Skills but Still Fail to Combine Them. A New Study Tests the Problem"
date: 2026-11-30T11:10:00+05:30
description: "An arXiv study finds that independently learned language-model skills can work alone but interfere when composed in one call. Explicit two-step workflows perform much better in the tested tasks."
tag: "LLM Research"
tldr: "A November 25 arXiv preprint, When Skills Fail to Compose, studies independently learned soft-prompt skills on frozen language models. In the tested digit and record-editing tasks, one-call composition reached at most 7.6% mean accuracy, while two-call workflows with explicit intermediate outputs reached 88.2% to 100%. The result concerns a specific experimental setup, not all agent skills or modern LLM workflows. It highlights compatibility, retention and transfer as important evaluation targets."
categories: ["LLM Research", "AI Agents", "AI Skills", "Research"]
tags: ["Skill Composition", "LLM Agents", "Soft Prompts", "arXiv"]
draft: true
sources:
  - title: "When Skills Fail to Compose: Compatibility and Retention in Language Models"
    url: "https://arxiv.org/abs/2611.34398"
    publisher: "arXiv preprint"
    reviewed: "2026-11-30"
---

An AI model can learn two tasks separately and still fail when asked to perform them together. That is the central problem examined in a new research preprint, *When Skills Fail to Compose: Compatibility and Retention in Language Models*.

The paper, posted to arXiv on November 25, 2026, studies independently learned soft-prompt skills attached to frozen language models. Across the tested digit-task and record-editing settings, mean accuracy for one-call skill composition reached at most 7.6%. When the same tasks were split into two calls with an explicit intermediate output, accuracy ranged from 88.2% to 100%.

The gap is striking, but the scope matters. This is a controlled study of particular learned skill blocks and models. It is not evidence that all AI agents fail at multi-step work.

## What does skill composition mean?

An AI agent may be given separate skills for different tasks. One skill might extract a value, another might transform it, and a third might update a record.

If each skill works alone, it is tempting to assume that combining them will produce a working workflow.

But a skill is not just a capability. It also needs a compatible interface: the format of its input, the structure of its output, the assumptions it makes and the order in which it expects to run.

Two independently trained components may both work in isolation but interfere when placed together.

## What did the researchers test?

The authors studied independently learned soft-prompt skills on frozen language models. They supplied skill identities and execution order, then tested whether the learned components could be composed.

The experiments covered four digit-task bases and three record-editing models.

The paper reports that one-call composition accuracy was at most 7.6% on the tested tasks. By contrast, two-call workflows that introduced additional computation and an explicit intermediate output reached 88.2% to 100%.

The researchers also tested whether skills learned alongside particular partner skills could be swapped with independently learned blocks that performed the same individual operations.

In two Qwen model settings, replacing the original partner blocks reduced median composition accuracy from 98.0% and 95.3% to 12.7% and 0.5%, even though every replacement skill scored at least 90% when evaluated alone.

That is the paper's central warning: individual task performance does not guarantee that components will work together.

## Why did explicit intermediate outputs help?

A two-step workflow creates a boundary between operations.

Instead of asking one combined system to execute several learned components in a single pass, the workflow can:

1. Run the first skill.
2. Produce an explicit intermediate result.
3. Check or transform that result.
4. Pass it to the next skill.
5. Evaluate the final output.

The intermediate representation makes the interface visible. It gives the next stage a defined input rather than relying on hidden compatibility between independently learned components.

This is a familiar software engineering idea. Modular systems need contracts, typed interfaces and tests. AI skills are no exception.

## Why this matters for AI agents

Many agent products are built around reusable tools, skills and workflows. A system may be able to search the web, read a document, extract data and update a spreadsheet.

But a successful demo of each individual tool does not prove that the full workflow is reliable.

The paper suggests that developers should test at least four properties:

- **Acquisition:** Can the model learn or perform the individual skill?
- **Compatibility:** Does the skill work with other skills in the intended sequence?
- **Retention:** Does adding or repairing a skill damage an existing capability?
- **Transfer:** Does the skill continue to work when the surrounding task or partner component changes?

These are especially relevant for agents that are expected to operate over long workflows.

## What the study does not prove

The paper is an arXiv preprint, not a peer-reviewed publication at the time of writing. It focuses on independently learned soft-prompt skill blocks and a defined set of task bases.

Its results should not be generalised to every tool-using LLM, commercial agent framework, coding agent or multi-agent system.

The authors also caution that their interventions do not identify one universal failure mechanism. Skill interference, representation mismatch and compatibility are possible explanations, but the experiments do not establish a single cause for every failure.

The study does not show that two-step workflows are always superior in real-world applications. It shows that explicit intermediate computation helped in the specific experimental conditions tested.

## A practical evaluation framework for agent builders

Before shipping a multi-skill agent, test each component alone and then test the combinations.

| Test | What to measure |
|---|---|
| Individual skill accuracy | Success rate when the skill runs alone |
| Pairwise compatibility | Success rate when two skills are combined |
| Full workflow accuracy | End-to-end task completion |
| Intermediate validity | Whether each handoff is structured and correct |
| Retention | Whether adding a skill damages earlier skills |
| Transfer | Whether performance survives changes in task context |
| Recovery | Whether the agent detects and corrects a failed handoff |

A useful metric is *composition reliability*: the percentage of end-to-end tasks completed correctly when all required skills are combined, divided by the number of valid test tasks.

Report it alongside individual skill accuracy. A system with excellent component scores but poor composition reliability is not ready for unsupervised workflows.

## What should developers do?

**Define explicit interfaces.** Specify what each skill receives and what it must return.

**Use structured intermediate outputs.** JSON schemas, typed objects or validated tables can reduce ambiguity between stages.

**Test combinations, not just components.** Pairwise and full-workflow tests should be part of the evaluation suite.

**Preserve regression tests.** A change that improves one skill may damage another.

**Add checkpoints for consequential actions.** If the agent is changing financial, legal or customer records, verify intermediate results before committing them.

## Frequently asked questions

### What does it mean when LLM skills fail to compose?

It means independently learned capabilities work alone but fail when combined into a larger task or workflow.

### What did the new study find?

In its experimental setup, one-call skill composition reached at most 7.6% mean accuracy, while two-call workflows with explicit intermediate outputs reached 88.2% to 100%.

### Does this prove AI agents cannot perform multi-step tasks?

No. The paper studies specific soft-prompt skills and model configurations. It does not evaluate every commercial agent or tool-use system.

### Why did two-step workflows perform better?

The researchers introduced additional computation and an explicit intermediate output between skills. This appears to have reduced compatibility problems in the tested tasks.

### What is skill compatibility?

It is the ability of one learned component to work correctly with another component in the intended sequence, including their input and output assumptions.

### Is the paper peer reviewed?

It is an arXiv preprint. Its findings should be treated as research in progress until peer review and further independent replication.

## Agent quality is more than a collection of skills

The study points to a practical problem for the agent industry. A catalogue of individually capable tools does not automatically create a reliable autonomous workflow.

The engineering challenge is in the connections between skills: how information is passed, checked, retained and used by the next stage. Agent evaluations should measure those connections, not just celebrate what each component can do on its own.
