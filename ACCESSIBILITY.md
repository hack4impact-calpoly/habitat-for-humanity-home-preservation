# Accessibility

**Draft:** This project is in development. Our development target is WCAG 2.2 Level AA. Conformance remains unverified until the team evaluates it. The release testing combination and homeowner reporting contact are still to be confirmed.

## Our priorities

We want homeowners and staff to be able to use the application with a range of devices and abilities. The initial homeowner experience should work on mobile and keep phone and staff-assisted help visible, as described in the [project scope](README.md#initial-project-scope).

We aim to use clear language, meaningful page structure, readable text, and controls that work with a keyboard and assistive technology. We will consider accessibility throughout design and development, not only at the end of a release.

## Checking changes

For every interface change, contributors should check the relevant experience and describe what they checked in the pull request:

- Navigate and operate controls with a keyboard; check that focus is visible and follows a logical order.
- Check that headings, links, buttons, and form fields have clear names and purposes. Check that form errors can be understood and corrected.
- Check text readability, color contrast, and that color is not the only way information is conveyed.
- Check the changed flow at a mobile viewport and with enlarged text or browser zoom, including whether content and controls remain usable.
- Preserve visible phone and staff-assisted help in the homeowner flow.

Automated checks can help identify barriers but do not replace manual checks or feedback from people who use assistive technology. Use synthetic homeowner information in tests, screenshots, and examples.

Before release, the team must test with a screen reader and record the browser, screen reader, and any unresolved barriers. The browser and screen reader combination is an open item.

The design lead and co-tech leads share responsibility for accessibility review, tracking barriers, and keeping this document current. Before release, they document the impact of unresolved barriers and decide with the appropriate stakeholders whether those barriers block release.

Track accessibility barriers and testing evidence in GitHub issues, with links from relevant pull requests and release notes where applicable.

## Reporting an accessibility barrier

Repository contributors can raise an accessibility issue in the repository or contact the project co-tech leads through an existing team channel. Do not include real homeowner information in an issue or screenshot. For security vulnerabilities, follow the [security policy](SECURITY.md).

When reporting a barrier, include the page or flow, what you were trying to do, what happened, and the device, browser, and assistive technology used, if relevant. A screenshot or reproduction steps using synthetic data can help.

## Open items

- Choose the browser and screen reader combination for release testing.
- Agree with Habitat on an accessible reporting contact and support route for homeowners and other people outside the repository team before public release.
