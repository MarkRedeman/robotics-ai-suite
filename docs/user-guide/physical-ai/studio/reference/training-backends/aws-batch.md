# AWS Batch

The AWS Provider target submits one-off policy training jobs to AWS Batch in your account. Studio stages a dataset snapshot in S3, tracks progress, and downloads model artifacts when the job finishes.

## Prepare and register

1. Verify account permissions, supported region, service quotas, and policy-compatible GPU capacity.
2. In **Settings > Training Targets**, select **AWS Provider**.
3. Deploy the supplied compatible CloudFormation stack, or use an existing deployment.
4. Wait for creation and copy the `StackIdentifier` output.
5. Register the target, configure authentication, and validate the connection.

The reviewed production guidance uses a provisioned robot identity to obtain temporary AWS credentials. Host AWS profiles are documented for development only. Follow the source's exact IAM/certificate steps and review its known security limitations before deployment.

## Train and retrieve

Choose AWS Provider when creating a model job. Studio selects the configured policy queue/job definition, uploads the snapshot, submits work, streams status/logs/metrics, and retrieves the export. Cancellation terminates the Batch job in the reviewed implementation; verify provider state if connectivity fails.

Remote compute receives dataset content and may need model-download credentials. Use scoped tokens and review S3 retention, logs, and access control with your data policy.

## Cost and cleanup

The supplied stack scales compute to zero when idle, but storage and other resources can still incur charges. Confirm job completion/cancellation and retention separately from removing a Studio registration. Follow identity deprovisioning before deleting the stack.

For a continuously running GPU server instead, use [EC2 over SSH](aws-ec2.md); its cost/lifecycle model differs.

Source: [AWS Batch provisioning, identity, job behavior, and security limitations](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/docs/07-remote-training.md).
