# Checkpoints, resume & experiment tracking

Checkpoints support continued training and model selection. Deployment exports support inference. Retain both when you need to reproduce or improve a deployed policy.

## Find the run artifacts

The reviewed Trainer uses `experiments/`, with default runs under `lightning_logs/version_N/`. Inspect the run's `checkpoints/`, hyperparameters, and logs. Do not assume a fixed `version_0` or that every callback configuration saves a file named `last.ckpt`.

Record the dataset identity/revision, train/validation split, policy configuration, optimizer settings, seeds, software versions, and hardware. An experiment name alone is not sufficient provenance.

## Resume training

Use the saved training checkpoint with Lightning's checkpoint-resume argument:

```python
trainer.fit(
    model=policy,
    datamodule=data,
    ckpt_path="./checkpoints/last.ckpt",
)
```

Here `trainer`, `policy`, and `data` are the compatible objects from your original training setup. Checkpoint resume restores the supported training state. Loading policy weights for a new fine-tuning experiment is a different operation:

```python
from physicalai.policies import ACT

policy = ACT.load_from_checkpoint("./checkpoints/best.ckpt")
```

Choose an actual checkpoint from your run. Confirm compatibility before changing dataset features, policy architecture, or dependency versions.

## Logs and model selection

Use configured Lightning loggers to monitor training. Install TensorBoard if using its event files, then run `tensorboard --logdir experiments`. Compare behavioral evaluation as well as loss. Choose a checkpoint deliberately and [export it](export.md) with its dataset statistics.

Only load checkpoints and configuration from trusted sources: model-loading paths may deserialize executable Python objects.
