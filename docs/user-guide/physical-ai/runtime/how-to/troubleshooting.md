# Troubleshoot Runtime

Diagnose the boundary that failed before changing unrelated parts of the stack. Record product/package versions, the selected backend/device, configuration, and a minimal log excerpt. Redact tokens, addresses, and sensitive dataset content.

## Installation and accelerators

| Symptom | Check |
| --- | --- |
| OpenVINO GPU load failure | OpenCL loader, Intel compute driver, render-device access, and `ov.Core().available_devices` |
| uv run changes hardware behavior | Reuse synced environment with `--no-sync` or repeat the chosen hardware extras |
| Missing video encoder | Backend PyAV/FFmpeg codec support, not only a host `ffmpeg` executable |

See [Runtime installation](installation.md). Training commands, PyTorch device selection, and export dependencies belong to [Training troubleshooting](../../training/how-to/troubleshooting.md).

## Hardware discovery and calibration

Verify persistent device identities, serial/network connectivity, plugin installation, process/container permissions, calibration, and exclusive ownership. Check camera previews before recording. A robot protocol implementation does not automatically appear in Studio's catalog.

For missing simulation cameras, inspect the rendering backend and plugin startup logs. Docker host/container loopback and transport visibility require the documented setup.

## Dataset and observation mismatches

Compare camera keys, image dimensions/conventions, action/state order and units, task labels, sampling rate, and normalization statistics. Point a local data module at the directory containing `meta/`. Preserve complete dataset/export archives, not only weights or video.

Do not repair an incompatible model by guessing feature names or changing a manifest until it loads. Use [observation contracts](../reference/observations.md) and re-export with coordinated versions if needed.

## Training and remote jobs

For learning-side failures use [Training troubleshooting](../../training/how-to/troubleshooting.md). Studio job visibility, cancellation, retention, and cloud-resource cleanup belong to [Studio troubleshooting](../../studio/how-to/troubleshooting.md#training-and-remote-jobs). Remote training is separate from Runtime remote inference.

## Export and execution

Check policy-specific export support, optional dependencies, complete package layout, and adapter/device availability. ExecuTorch export may be absent in XPU environments. Studio execution support is narrower than downloadable export formats.

If a queue underruns or motion holds, measure end-to-end latency and inspect execution warnings. Do not increase loop rate blindly. If behavior is unexpected, stop physical trials and verify calibration and action semantics before tuning performance.

For an upstream report, include a minimal reproduction using trusted non-sensitive assets and the [source/version context](../reference/sources.md).
