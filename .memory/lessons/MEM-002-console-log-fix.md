---
id: MEM-002
type: lesson
title: "Checklist gaps allow policy violations to pass undetected"
created: 2026-06-28
updated: 2026-06-28
status: active
tags: [lesson, checklist, logging, process]
source: "sandbox/console-log-fix/root-cause.md"
related: [MEM-001]
project: "console-log-fix"
---

# Checklist gaps allow policy violations to pass undetected

The console.log in ConsoleEmailService existed because the Developer Implementation Checklist (v0.4.0) did not explicitly require "All logging uses structured logger, not console.log()."

Even though the Logging Mandate (L1) required structured logging, the checklist gap meant the Developer, Reviewer, and even parts of the Security Review focused on other concerns.

## Lesson

A policy is not enforceable until it appears in the checklist. The Logging Mandate existed in .ai/rules/ but was not reflected in the Implementation Checklist. The v0.5.0 fix adds the explicit line, closing the gap.

## Application

For every Rule/Mandate, there should be a corresponding checklist item in the relevant role's Implementation Checklist. If it's not in the checklist, it's not verifiable.
