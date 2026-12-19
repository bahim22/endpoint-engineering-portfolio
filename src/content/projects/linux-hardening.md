---
title: Linux Security Baseline with Bash
summary: A planned Ubuntu Server project for read-only posture auditing, SSH review, firewall validation, and safe baseline reporting.
status: planned
priority: complementary
tracks: [Linux administration, Bash, Host security]
technologies: [Ubuntu Server, Bash, OpenSSH, UFW, AppArmor]
featured: false
updated: 2026-12-18
---

## Objective

Build Linux administration and security fluency while keeping Bash outside Windows endpoint automation.

## Planned build

Write a read-only audit for OS/kernel, local users and groups, SSH configuration, firewall status, security updates, AppArmor, and selected file permissions. Keep any optional remediation mode separate, dry-run by default, and guarded by explicit confirmation.

## Verification

Run ShellCheck, test missing commands and permission errors, compare before/after snapshots, and restore from a VM snapshot. No public-network scanning is in scope.
