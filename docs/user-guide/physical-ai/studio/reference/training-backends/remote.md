# Self-hosted remote training

Run training on a trusted compute host while keeping recording and hardware management on the Studio host. The reviewed implementation supports managed SSH targets and a dedicated remote trainer service.

## Prepare a target

Use a policy-compatible CPU/XPU/CUDA trainer environment. In Studio, open **Settings > Training Targets** and configure the supported remote connection. Paths for SSH keys are resolved on the backend host, including inside its container, not in the browser.

Use an SSH tunnel for authenticated, encrypted connectivity. The direct trainer service has **no built-in authentication**: do not expose it publicly. For a direct cross-host connection, use HTTPS and network restrictions. Plain HTTP transmits job credentials and data without transport encryption.

Automatic Ubuntu host provisioning may install Docker and GPU packages. It requires substantial privileges and may need a separately confirmed reboot. Prefer administrator-prepared prerequisites if you cannot grant the required access. Docker group membership and unrestricted passwordless sudo are root-equivalent.

## Job lifecycle

1. Studio submits the job and uploads a dataset snapshot.
2. The trainer queues work and reports progress.
3. The trainer trains, exports, and packages artifacts.
4. Studio downloads and imports the results.
5. The trainer attempts cleanup of the uploaded dataset and retrieved artifacts.

A lost connection does not necessarily stop training. Studio tracks the remote job and attempts reconnection. Cancellation and cleanup cannot be guaranteed while the trainer is unreachable; verify remote state before resubmitting or decommissioning it.

## Secrets and retention

The reviewed trainer receives the job's Hugging Face token when needed. Provider logging and storage policies matter even when Studio retains its canonical dataset locally. Use short-lived, scoped tokens and audit retained remote artifacts.

Follow the pinned [remote-service guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/backend/docs/remote-trainer.md) for installation, images, concurrency, network limits, and protocol compatibility.

Next: [AWS targets](aws.md) or [data privacy](../../explanation/storage.md).
