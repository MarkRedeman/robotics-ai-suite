# Train your first policy

**Goal:** verify dataset loading, training, and checkpoint creation without connecting a robot. This example downloads the public PushT dataset. It is a smoke test, not a sufficiently trained robot policy.

Prerequisites: [Training installed](../how-to/installation.md), dataset network access or a pre-populated cache, video support, and enough disk space. Use a GPU for substantial training; CPU can verify a small run.

## Train with Python

Save as `train.py` in your training project:

```python
from physicalai.data import LeRobotDataModule
from physicalai.policies import ACT
from physicalai.train import Trainer

data = LeRobotDataModule(
    repo_id="lerobot/pusht",
    train_batch_size=8,
    num_workers=0,
)
policy = ACT()
trainer = Trainer(max_epochs=1)
trainer.fit(model=policy, datamodule=data)
```

Run `python train.py` in the activated environment, or `uv run --no-sync python train.py` in the accelerator-specific source environment.

## Expected result

The loader resolves the dataset, training logs appear, and the run produces its configured checkpoints under the experiment directory. By default, experiments use `experiments/lightning_logs/version_N/`. Inspect the actual checkpoint names rather than assuming the latest run is `version_0`.

For a one-batch diagnostic run, use `Trainer(fast_dev_run=True)` instead. Lightning's fast-development mode does not provide a normal training/checkpoint run, so switch back before testing checkpoint/export behavior.

## What next?

- [Configure datasets and validation](../reference/datasets.md).
- [Manage checkpoints](../how-to/checkpoints.md).
- [Evaluate on PushT](../how-to/evaluation.md).
- [Export a policy](../how-to/export.md).

:::warning Task compatibility
A PushT-trained policy is not directly usable on a physical arm. Robot deployment needs demonstrations and a policy matching that robot's observations and actions.
:::
