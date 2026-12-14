# Nebius

Nebius can provide compute for remote training, but a GPU host and a native Studio provider adapter are different integrations. The reviewed source baseline does **not** establish a native Nebius registration/setup contract.

## Self-managed host path

If you administer a compatible GPU host, prepare the policy's dependencies, driver/container environment, storage, and network access. It can use the documented [self-hosted remote trainer](remote.md) workflow when it satisfies that service's requirements. Registering an SSH host does not make Studio responsible for provisioning or deleting the provider's resources.

## Native provider status

Check the installed Studio target picker and matching release notes before using a native Nebius integration. A newer adapter needs its own authentication, job submission, snapshot transfer, logs, artifact retrieval, cancellation, and cleanup instructions. Do not infer this support from the provider's general GPU availability.

## Operations and data

Remote jobs receive dataset snapshots and possibly scoped model-download credentials. Verify transport security, storage retention, regional constraints, and failure recovery. Terminate paid hosts/resources through the provider when no longer needed; removing Studio registration is not resource cleanup.

For a new adapter, follow [custom backend contracts](other-providers.md). For this guide's supported reference implementations, use [the backend catalog](index.md).

Scope: [reviewed source snapshots](../../../runtime/reference/sources.md).
