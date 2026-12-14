# Troubleshoot Studio

Diagnose the boundary that failed before restarting unrelated components. Record Studio, plugin, Training, and Runtime versions, the selected backend/device, job identity, configuration, and a minimal redacted log excerpt. Do not include tokens or sensitive dataset content.

## Hardware and recording

Verify persistent device identities, connectivity, plugin installation in the backend/container, process permissions, calibration, and exclusive ownership. A Runtime robot protocol implementation does not automatically appear in Studio's catalog. Check camera previews before recording; missing codecs must be checked in backend PyAV/FFmpeg, not just the host shell.

For missing simulation cameras, inspect the rendering backend and plugin startup logs. Container loopback is not host loopback; use the documented transport setup. See [environments](environments.md) and the Runtime [robot](../../runtime/robots/index.md) and [camera](../../runtime/cameras/index.md) catalogs.

## Training and remote jobs

- **Out of memory or failed downloads:** inspect the actual trainer environment, batch size, device workloads, model access, and proxy configuration. See [Training troubleshooting](../../training/how-to/troubleshooting.md).
- **Job disappears from the UI:** check remote job identity and connectivity before resubmitting; it may still be running.
- **Cannot cancel or clean up:** verify trainer/provider state. Local deletion does not guarantee remote teardown.
- **Cloud charges continue:** inspect EC2 instances, Batch resources, and retained storage. Removing Studio target registration is not resource deletion.

See [self-hosted remote targets](../reference/training-backends/remote.md) and [AWS targets](../reference/training-backends/aws.md). Remote jobs transfer dataset snapshots and may receive model-download credentials; use only approved deployment boundaries.

## Model execution

Studio execution support is narrower than all downloadable export formats. Check the installed UI, selected adapter/device, complete package, and associated environment. Stop on unexpected motion; compare calibration, camera mappings, task inputs, and action semantics before tuning performance. See [execution](deployment.md) and [Runtime troubleshooting](../../runtime/how-to/troubleshooting.md).
