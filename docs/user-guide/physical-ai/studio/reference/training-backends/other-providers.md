# Custom training backends

Integrate your own compute orchestration around Studio's dataset, job, and artifact contracts. A provider adapter is distinct from replacing the library's Lightning training engine.

## Current documentation scope

The reviewed sources document local training, the self-hosted trainer service, AWS EC2 over SSH, and AWS Batch. For the status of a native provider integration, use the dedicated [Modal](modal.md) or [Nebius](nebius.md) page. An intended integration is not the same as a supported integration in an installed release.

Check the target options and release notes of your installed Studio version. A GPU host from another cloud can use the documented [self-hosted remote workflow](remote.md) if it meets that workflow's requirements; that is distinct from a native provider integration.

## Evaluate a custom integration

Before integrating a backend, define and test:

- Dataset snapshot transfer, feature preservation, and storage limits.
- Training configuration and policy/dependency compatibility.
- Submission, job identity, progress, logs, and cancellation semantics.
- Checkpoint/export retrieval and artifact validation.
- Authentication, encrypted transport, token scope, and secret handling.
- Failure recovery, remote retention, resource teardown, and cost reporting.

Extending a training **provider** is also different from replacing the training **engine**. The existing library is PyTorch Lightning-based. A custom engine needs a tested adapter for policy, data, checkpoint, and export contracts; arbitrary engines are not automatically interchangeable.

Start with the [reference sources](../../../runtime/reference/sources.md) and existing trainer implementation. Keep provider-specific instructions versioned with their owning integration.
