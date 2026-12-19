---
title: Intune Co-management and Windows Autopilot
summary: A planned cloud-management lab focused on workload authority, pilot rings, enrollment prerequisites, and provisioning validation.
status: planned
priority: core
tracks: [Intune, Entra ID, Provisioning]
technologies: [Microsoft Intune, Entra ID, Windows Autopilot, Microsoft Graph]
featured: true
updated: 2026-12-18
---

## Objective

Show the difference between moving a management workload for an existing ConfigMgr-managed device and provisioning a new device through Autopilot.

## Planned build

- Map management authority and dependencies for selected workloads.
- Pilot one co-management workload with a comparison device.
- Validate duplicate or conflicting assignments and document rollback.
- Separately document or exercise a supported user-driven Autopilot flow with Entra join and automatic Intune enrollment.

## Verification

Record prerequisites, before/after authority, assignment scope, enrollment state, ESP behavior, app delivery, user impact, and rollback evidence. A design-only exercise must be labeled as such when no licensed tenant or supported device is available.
