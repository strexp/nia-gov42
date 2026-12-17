---
title: "Public Key Directory available over REST, LDIF and LDAP"
summary: "The PKD is published over REST, as an LDIF dump, and through a read-only LDAP layer for existing directory clients."
date: "2026-10-08"
category: "service"
relatedServiceIds:
  - "pkd"
---

The Public Key Directory is available over REST, as an LDIF dump, and through a read-only LDAP layer. Existing directory clients can keep using LDAP; new integrations can choose REST or consume the LDIF dump.

The directory publishes CSCA certificates, Document Signer certificates and revocation information. Signing in is not required to consult the public data.
