# Code signing policy

35mm 1.3.0 is unsigned. We are seeking eligibility for the following program. No certificate or endorsement has been granted.

Proposed arrangement, subject to acceptance — Free code signing provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/).

[GooddyLife](https://github.com/GooddyLife) is the repository owner and proposed committer, reviewer and signing approver. Only maintainers with MFA for both GitHub and SignPath may participate in the signing process. External changes and upstream modifications require review before inclusion. Each signing request requires manual approval in SignPath.

Only project-built Windows launchers, the compatibility shim and the installer are proposed for signing. The official Stremio application is installed separately. Release artifacts must be traced to a reviewed public revision. The launcher must be signed before packaging, then the installer must be signed separately. Verify publisher, product, version, timestamp, package contents and checksums before making any release public.

See the [privacy policy and removal instructions](PRIVACY.md).
