# Training backends

A training backend determines where a job runs. Studio registers it as a **training target**. Choose it independently of the robot's eventual inference backend. Every backend below has a dedicated setup or integration-status page.

| Target | Use it for | Data flow and operations |
| --- | --- | --- |
| [Local](local.md) | A host with sufficient compute | Training uses the Studio backend host |
| [Self-hosted remote](remote.md) | Dedicated compute you administer | Dataset snapshot sent to trainer; artifacts retrieved |
| [AWS Batch](aws-batch.md) | On-demand jobs in your AWS account | Snapshot staged in S3; Batch job executes remotely |
| [AWS EC2 over SSH](aws-ec2.md) | A persistent GPU trainer | SSH-based remote workflow; instance remains running until terminated |
| [Modal](modal.md) | Provider-specific integration | Native setup is not established by the reviewed source baseline |
| [Nebius](nebius.md) | Provider-specific integration or a self-managed GPU host | Native setup is not established by the reviewed source baseline |
| [Custom backend](other-providers.md) | User-managed orchestration | Verify contracts, dependencies, security, and lifecycle first |

For the difference between the two AWS resource models, see [AWS target comparison](aws.md). Local, remote, and cloud backend integrations are orchestration choices, not interchangeable policy-training engines.

## Before choosing

Check policy compatibility, GPU memory, credentials, network access, storage, and cleanup behavior. Training on NVIDIA hardware does not prevent exporting a compatible policy for Intel deployment.

Remote jobs transfer data outside the Studio host. Consult [storage and data privacy](../../explanation/storage.md) and your organization's data-handling policy before submitting.

Provider registration is not resource lifecycle management. Removing a target from Studio does not necessarily terminate its instances or delete retained storage.
