# Modal

Modal is a provider integration intended for flexible remote training. The reviewed Physical AI source baseline does **not** establish native Modal target registration or a supported setup recipe. This page records that boundary rather than offering unverified commands.

## Check your release

Look for a documented Modal provider in the installed Studio target picker and matching release notes. If it is available in a newer release, follow that integration's versioned authentication, job, artifact, and retention contract. Do not configure an ordinary trainer URL expecting it to submit Modal functions automatically.

## Requirements for a provider adapter

A native adapter must supply the policy/dependency image, GPU selection, dataset snapshot transfer, credential handling, job identity, logs/metrics, cancellation, and exported-artifact retrieval. Verify disconnect recovery, remote retention, and cost behavior before use.

Studio's canonical dataset can remain local while the remote function receives a snapshot. That transfer and any forwarded model-download credentials need approval under your data policy.

## Current alternative

Use a documented [local](local.md), [self-hosted remote](remote.md), or [AWS Batch](aws-batch.md) target when you need a supported workflow from this baseline. For building an integration, follow [custom backend contracts](other-providers.md); the existing trainer service is not itself a Modal adapter.

Scope: [reviewed source snapshots](../../../runtime/reference/sources.md).
