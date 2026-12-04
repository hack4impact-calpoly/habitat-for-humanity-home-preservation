# Security policy

## Reporting a vulnerability

**Draft: The reporting and escalation contacts listed as open items below must be confirmed before this policy is finalized.**

Repository contributors should report suspected vulnerabilities privately to the co-tech leads through Slack. The specific private Slack channel is an open item. Both co-tech leads will monitor reports submitted through the designated channel.

Outside reporters should use a team-managed email address; the address is an open item and must be established before the project becomes public.

Do not include vulnerability details, credentials, or personal information in GitHub issues or pull requests.

When reporting a suspected vulnerability, please provide:

- A description and the affected component, location, or revision.
- Steps to reproduce and the potential impact.
- A proof of concept, if useful, using synthetic data and excluding credentials and personal information.
- A way to contact you for follow-up, if you are comfortable providing one.

If you encounter real homeowner information, stop testing and notify the project team privately. Do not copy or share the information in your report; ask the team how to communicate the minimum details needed safely.

## Scope and supported code

This policy applies to the code in this repository. The team intends to address security issues in the current `main` branch. The project is in development; older branches and revisions are not maintained as supported releases.

Any testing of a deployed environment must be separately authorized by its owner. This policy does not grant permission to test other Habitat systems or third-party services. Avoid disruptive testing, social engineering, and accessing or modifying other people's data.

## What to expect

The co-tech lead who first sees a report will acknowledge it and coordinate with the other co-tech lead. The team aims to acknowledge reports within two business days and will provide updates when there is a meaningful change. The team will review reports, follow up when more information is needed, and coordinate investigation and remediation with the appropriate owners.

Please give the team a reasonable opportunity to investigate and address an issue before sharing its details publicly, and coordinate disclosure with the team.

## Open items

- Confirm the private Slack channel for contributor reports.
- Establish the team-managed email address for outside reporters before the project becomes public.
- Confirm the Habitat escalation contact for reports involving a deployed service or real homeowner information before release or use with real homeowner information.
