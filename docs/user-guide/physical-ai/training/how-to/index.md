# Training how-to guides

Use Training independently of Studio when you need programmatic control of a learning workflow. Begin with [installation](installation.md), [policy selection](policies.md), and [Python training](python.md). CLI commands and their configuration boundaries are described in the [command reference](../reference/cli.md).

For an existing experiment:

- [Find checkpoints, resume training, and inspect logs](checkpoints.md).
- [Evaluate and benchmark policies](evaluation.md), separating validation loss from task success.
- [Export and optimize a checkpoint](export.md), preserving the complete deployment package.
- [Extend policies, data, or training](extending.md) within the documented contracts.
- [Troubleshoot datasets, dependencies, and export](troubleshooting.md).

Provider orchestration belongs to [Studio training backends](../../studio/reference/training-backends/index.md); selecting a provider is not replacing the training engine. Deployment belongs to [Runtime](../../runtime/index.md).
