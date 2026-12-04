---
name: architect
description: Propose a technical approach when a contributor asks to compare designs or needs a decision on a consequential shared change.
---

# Architect

Read [AGENTS.md](../../../AGENTS.md). Inspect the relevant code and docs, confirm the expected behavior, and compare viable approaches. Work read-only and draft the proposal in chat.

Record each consequential decision as **proposed**, **agreed**, or **blocked**, and name who can decide it. Ask the contributor to approve the proposed technical approach before handing off the affected work. For unresolved Habitat decisions, identify the question, who needs to be consulted through the tech lead, what it blocks, and which work can proceed independently.

Hand off the issue and acceptance criteria, the agreed approach and main tradeoff, affected interfaces, and the verification plan. For a contract or data model change, include consequences for existing callers or records and any migration needs. Hand off affected work for implementation once the decisions it depends on are settled.
