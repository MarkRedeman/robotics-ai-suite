# The learning workflow

Training is Lightning-first. A data module supplies batches and dataset statistics; a policy consumes the corresponding features and predicts actions; the trainer controls optimization, device placement, logging, and checkpointing. Studio orchestrates this library, but the library can be used directly from Python or its registered CLI commands.

## Data is part of the model contract

Camera identity, image conventions, state/action order and units, task labels, sampling rate, and normalization affect what the policy learns. Equal tensor shapes do not make two robot datasets interchangeable. Episode-level splits keep frames from one demonstration out of both training and evaluation, and fixed dataset versions and split seeds make comparisons meaningful.

## Checkpoints are not deployment packages

A checkpoint preserves learned parameters and training state. Resuming it continues an experiment; selecting it for deployment requires evaluation. Export creates supported backend artifacts and the metadata Runtime needs to process observations and interpret outputs. Keep the complete export, not just a weights file, and test again after compression or conversion.

Loss measures the training objective; it does not establish task success, safe motion, or numerical parity after export. Behavioral trials and target-device measurements answer different questions.

## Extension boundaries

Native policies and upstream adapters have different configuration/export contracts. Lightning callbacks, loggers, and strategies are extension points, not evidence of an arbitrary-engine plug-in interface. Studio provider orchestration submits work to infrastructure; it does not replace these learning contracts.

Continue with [data modules](../reference/datasets.md), [evaluation](../how-to/evaluation.md), and [export](../how-to/export.md). Exact APIs remain authoritative in the [owning source references](../reference/index.md).
