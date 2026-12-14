# Datasets & data modules

Use `LeRobotDataModule` to connect demonstration datasets to PyTorch Lightning. The data module supplies features and statistics needed to initialize the policy, as well as batches for training and evaluation.

## Load a local Studio export

Extract the entire LeRobot v3 export, preserving `meta/`, data shards, and video files. Point `root` at the directory containing `meta/`, not its parent archive directory:

```python
from physicalai.data import LeRobotDataModule

data = LeRobotDataModule(
    repo_id="local/pick-place",
    root="./datasets/pick-place",
    train_batch_size=16,
    num_workers=0,
    val_split=0.1,
    val_split_seed=42,
)
```

Here `repo_id` identifies the local dataset and `root` supplies its actual files. Verify the metadata and available episodes before training. The data-module reference describes local resolution and supported dataset versions.

## Load from the Hub

Provide a Hub `repo_id` and, where applicable, a reviewed `revision`. This can download metadata, data, and video into the cache. Use scoped credentials for private datasets, and record the dataset revision with your experiment.

## Validate the features

Check camera names, image resolution and conventions, state/action columns, joint ordering, units, task labels, and rate. Select the data format expected by the policy; LeRobot policy adapters can require `data_format="lerobot"`, while native policies use Physical AI observations.

Split validation at the episode level so frames from one demonstration do not leak into both training and evaluation. Keep the split seed and dataset version fixed for meaningful comparisons.

For augmentations and alternate data sources, use the [Training source reference](index.md). The public data module is the intended user interface; do not build applications around private dataset adapter classes.
