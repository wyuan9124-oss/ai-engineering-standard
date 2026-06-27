# AES Architecture

## Overview

AI Engineering Standard (AES) is a model-agnostic engineering framework.

The framework separates engineering workflow from AI model providers.

This allows any compatible model to participate in software development while following the same engineering standards.

---

## Architecture Layers

### Layer 1

Project

Business projects.

Examples:

- CRM
- Blog
- AI Agent
- ERP

---

### Layer 2

Workflow

Defines the software development lifecycle.

Examples:

- Feature
- Bug Fix
- Refactor
- Release

---

### Layer 3

Role

Defines responsibilities during development.

Examples:

- Product Manager
- Architect
- Developer
- Reviewer
- QA
- Documentation Engineer

---

### Layer 4

Rules

Engineering standards shared by every role.

Examples:

- Coding
- Git
- Documentation
- Testing
- Security

---

### Layer 5

Provider

Model providers are replaceable.

Examples:

- DeepSeek
- Qwen
- Kimi
- GPT
- Claude

---

## Design Principles

Workflow > Role > Rules > Provider

The engineering process must never depend on a specific AI model.