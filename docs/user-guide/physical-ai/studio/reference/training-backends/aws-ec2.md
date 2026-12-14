# AWS EC2 over SSH

Use an EC2 GPU instance as a persistent SSH-connected training host. This uses Studio's self-hosted trainer workflow, not the one-off [AWS Batch provider](aws-batch.md).

## Provision the host

1. Verify AWS permissions, instance quota/capacity, and the selected policy's compute requirements.
2. Prepare an SSH key pair on the Studio backend host.
3. In **Settings > Training Targets**, select **SSH Remote Trainer**, then **Deploy AWS stack**.
4. Select the policy and supply the SSH public key.
5. Wait for `CREATE_COMPLETE` and retain the stack's connection outputs.

The reviewed template uses `us-east-1`. Use the matching source template rather than assuming every region or instance type is supported unchanged.

## Register and train

Enter the host, port, user, and matching private-key path from the Studio backend environment. In Docker, that path must be available inside the backend container. Register the target and verify its status before creating a training job.

The [remote trainer](remote.md) receives a dataset snapshot, trains/exports remotely, and returns artifacts. An SSH tunnel protects service traffic; a lost connection does not necessarily stop the remote job.

## Terminate deliberately

The EC2 instance keeps running after training finishes. **Removing it from Studio does not terminate the instance or delete its CloudFormation stack.** Delete the appropriate stack/resources when finished and inspect retained storage and charges.

Keep SSH keys and forwarded model-download tokens scoped and protected. Review the source guide's remote provisioning, privilege, and cloud logging guidance before automatic setup.

Source: [EC2 stack provisioning, SSH registration, and resource removal](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/docs/07-remote-training.md).
