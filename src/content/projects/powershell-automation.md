---
title: PowerShell Endpoint Automation
summary: A planned PowerShell module for safe endpoint health collection and narrowly scoped remediation with automated tests.
status: planned
priority: core
tracks: [Windows automation, Testing, Operations]
technologies: [PowerShell 7, Pester, PSScriptAnalyzer, GitHub Actions]
featured: true
updated: 2026-12-18
---

## Objective

Build testable, maintainable Windows automation that is safe to run repeatedly and easy for another administrator to understand.

## Planned build

- Read-only Windows health and inventory collection.
- Explicit target validation and parameter handling.
- A lab-only remediation for known state drift.
- Structured JSON logs, explicit exit codes, and safe error handling.
- Pester tests and PSScriptAnalyzer in CI.

## Verification

Test healthy, drifted, invalid-input, access-denied, and failure paths. Demonstrate a no-change healthy run, a scoped lab change, and a second idempotent run. Include -WhatIf support for changes.

## Public evidence

The published example will use synthetic state and a clean test fixture. It will not contain employer-specific scripts or device identifiers.
