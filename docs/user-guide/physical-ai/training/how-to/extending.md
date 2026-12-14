# Extend policies, data & training

The Training library is Lightning-first. Extend a defined contract rather than treating every third-party policy or engine as a drop-in replacement.

## Bring a third-party policy

Use existing LeRobot wrappers where appropriate. They delegate to upstream policy implementations and expose Lightning integration. Configure upstream parameters through their `PreTrainedConfig` objects and choose the correct data format. Validate training, output equivalence, and export coverage for your specific policy/version.

## Add a native policy

Implement the public policy lifecycle, input/output feature contract, losses, checkpoint behavior, and export requirements. Reuse the library's policy components where suitable. Test dataset-statistics initialization, device/precision behavior, episode reset, and inference outputs.

Export needs traceable inputs and backend-specific support. A model that trains successfully may still contain unsupported export operations. Register supported export backends honestly and validate each advertised backend.

## Add data

Implement a compatible data module that supplies stable features and batches. Keep action/state units and ordering explicit and test preprocessing/normalization against the Runtime observation contract.

## Custom engines

Lightning callbacks, loggers, trainers, and strategies offer extension points within the supported ecosystem. Replacing Lightning with another training engine requires an adapter for policy execution, checkpointing, evaluation, and export; the reviewed docs do not establish an arbitrary-engine plug-in contract.

Provider orchestration is separate: see [custom backends](../../studio/reference/training-backends/other-providers.md) for submitting work to external infrastructure.

Use the [Training API and architecture references](../reference/index.md) for implementation details and keep integration tests with the owning repository.
