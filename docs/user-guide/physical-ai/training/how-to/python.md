# Training with Python

Use Python when you need custom data loading, policy construction, callbacks, or integration into a larger application.

```python
from physicalai.data import LeRobotDataModule
from physicalai.policies import ACT
from physicalai.train import Trainer

data = LeRobotDataModule(
    repo_id="local/pick-place",
    root="./datasets/pick-place",
    train_batch_size=16,
    num_workers=0,
)
policy = ACT()
trainer = Trainer(max_epochs=100, experiment_name="pick-place-act")
trainer.fit(model=policy, datamodule=data)
```

This assumes a complete local dataset for the intended robot. Confirm [dataset features](../reference/datasets.md) before running. Training can be lengthy; begin with a smoke test and inspect the selected device and memory use.

## Lightning integration

Physical AI's `Trainer` extends Lightning's Trainer with defaults and policy/data coordination callbacks. You can configure Lightning-supported devices, precision, strategies, callbacks, and loggers, subject to the installed accelerator and policy compatibility.

The wrapper organizes output under `experiments/`. Naming an experiment keeps related runs together but does not freeze the dataset or environment. Save the configuration, software versions, dataset revision, and seed alongside results.

Do not copy a CUDA-oriented precision or distributed strategy into an XPU environment without checking support. Start with the environment's defaults, then change one option at a time and measure.

## After training

Retain checkpoints for resume and fine-tuning. [Evaluate behavior](evaluation.md), then [export](export.md) the selected checkpoint. A trained Python policy and a deployment package serve different purposes.

See the pinned [Trainer reference](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/trainer/README.md) for wrapper-specific defaults and callback behavior.
