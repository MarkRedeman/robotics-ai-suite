# Troubleshoot Training

Record the Training/Runtime package versions, policy source/class, dataset version, selected device, configuration, and a minimal redacted log excerpt before changing the experiment. The [source/version scope](../../runtime/reference/sources.md) describes reviewed snapshots, not approved released combinations.

## Installation and accelerators

- Missing `fit` or `export`: check coordinated Runtime and Training distributions in the active environment and inspect `physicalai --help`.
- GPU not detected: check the appropriate PyTorch XPU/CUDA build, drivers, and device permissions from the actual process/container.
- Missing video encoder: check backend PyAV/FFmpeg codec support, not only a host `ffmpeg` executable.
- Out of memory: reduce batch size, inspect competing workloads, and use supported precision options.
- Hub downloads fail: check gated/private-model access, token scope, rate limits, cache availability, and backend proxy configuration without printing credentials.

See [installation](installation.md) for environment selection.

## Dataset and export contracts

Point a local data module at the directory containing `meta/`. Preserve metadata and video/data shards together. Compare camera keys, image conventions, action/state order and units, task labels, sampling rate, and normalization with the [data-module](../reference/datasets.md) and [policy](../reference/policies.md) contracts.

For a missing export format, inspect policy-specific support and optional dependencies. ExecuTorch can be absent in the reviewed XPU environment. Preserve complete deployment packages and test the coordinated export/Runtime pair rather than editing a manifest until it loads. See [export](export.md) and [Runtime observation troubleshooting](../../runtime/how-to/troubleshooting.md).

Studio-managed remote-job identity, cancellation, and provider cleanup belong to [Studio troubleshooting](../../studio/how-to/troubleshooting.md), not the standalone Training library.
