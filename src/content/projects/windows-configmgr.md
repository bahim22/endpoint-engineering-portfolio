---
title: Windows and ConfigMgr Package Engineering
summary: A planned lab demonstrating domain operations, application deployment, detection, printer queues, and controlled troubleshooting.
status: planned
priority: core
tracks: [Windows, ConfigMgr, Application packaging]
technologies: [Windows 11, Active Directory, Group Policy, SCCM]
featured: true
updated: 2026-12-18
---

## Objective

Demonstrate the complete application lifecycle in an isolated Windows lab: define an application, configure deployment behavior, distribute content, target a pilot, diagnose a failure, and verify rollback.

## Planned build

- Join two Windows 11 lab clients to a synthetic AD domain.
- Validate DNS, Group Policy, ConfigMgr client registration, inventory, and policy retrieval.
- Create one application manually with installer context, requirements, detection, install/uninstall, return codes, and reboot behavior.
- Deploy to a pilot collection while preserving a comparison client.
- Deploy a test print queue and write a technician-facing failure runbook.

## Verification

The project will not be marked Live Lab until the pilot/control boundary, detection behavior, install/uninstall, one injected failure, and recovery have been tested and recorded.

## Public evidence

Only invented hostnames, accounts, sample logs, and screenshots from the personal lab will be published. No installer binaries will be redistributed.
