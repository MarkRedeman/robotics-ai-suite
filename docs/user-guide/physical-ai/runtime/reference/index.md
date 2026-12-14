# Runtime reference

This site owns unified product guidance and cross-product workflows. Detailed API/schema contracts remain authoritative in their owning repositories; links below are pinned to the [reviewed snapshots](sources.md).

## Runtime contracts

- [Configuration schema](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/config-schema.md)
- [Manifest schema](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/manifest-schema.md)
- [Inference API](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/inference-api.md)
- [Runtime API](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/runtime-api.md)
- [Robot API](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/robot-api.md)
- [Camera API](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/camera-api.md)
- [Benchmark API](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/reference/benchmark-api.md)

## Training contracts

Training owns policy, data-module, trainer, checkpoint, and export implementation contracts. Use [Training reference](../../training/reference/index.md) and [export guidance](../../training/how-to/export.md); Runtime consumes the resulting deployment package rather than repeating those APIs here.

## Studio and providers

Studio owns application, service, and provider orchestration detail. Use [Studio reference](../../studio/reference/index.md) for its backend schema, remote trainer contract, and plugin registration. Runtime protocol support alone does not establish Studio UI availability.

See [CLI command map](cli.md) and [documentation sources](sources.md).
