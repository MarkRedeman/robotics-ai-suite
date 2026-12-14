# Training with the CLI

Runtime's `physicalai` executable loads Training subcommands through package entry points. Install coordinated versions of both distributions and confirm `physicalai fit --help` before starting.

## Reproducible configuration

Save this as `training.yaml` in your project:

```yaml
model:
  class_path: physicalai.policies.ACT
data:
  class_path: physicalai.data.LeRobotDataModule
  init_args:
    repo_id: lerobot/pusht
    train_batch_size: 8
    num_workers: 0
trainer:
  max_epochs: 1
  accelerator: auto
  devices: 1
```

```bash
physicalai fit --config training.yaml
```

This downloads a public simulation dataset and runs a training smoke test. It is not a physical robot deployment recipe.

Override configuration explicitly for an experiment:

```bash
physicalai fit --config training.yaml --data.train_batch_size 4
```

In a uv-managed source environment, prefix commands with `uv run --no-sync` after syncing the chosen hardware extras.

## Keep configurations distinct

`training.yaml` configures a policy, data module, and trainer. Runtime configuration describes robot/camera/control-loop deployment. Do not pass the training config to `physicalai run`.

Training also provides `validate`, `test`, `predict`, `benchmark`, and `export`. Their inputs and meanings differ; consult [the CLI map](../../runtime/reference/cli.md) and the installed command help. Use [evaluation](../how-to/evaluation.md) for behavioral benchmarks, not merely a validation-loss command.
