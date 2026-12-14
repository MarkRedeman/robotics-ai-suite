# Train with Python → deploy with Runtime

**Goal:** train from a local robot dataset and deploy the resulting policy without Studio.

Prerequisites: a reviewed LeRobot dataset for the target robot, [Training](../how-to/installation.md), [Runtime](../../runtime/how-to/installation.md), compatible dependencies/plugins, calibrated hardware, and a verified action/observation mapping.

## 1. Load the local dataset

Extract a complete dataset to `./datasets/pick-place`. Confirm `meta/`, video/data shards, tasks, camera names, action units, and joint ordering. Create a [local data module](../reference/datasets.md).

## 2. Train and select a checkpoint

Use [Python training](../how-to/python.md) with a policy compatible with the dataset and deployment backend. Inspect the actual experiment directory and choose a saved checkpoint based on evaluation, not just the last training step.

## 3. Export

Use [export](../how-to/export.md) to create `./exports/act` for OpenVINO. Preserve the whole package. Verify export/runtime version compatibility and representative inference inputs before attaching action dispatch.

## 4. Compose the deployment

Construct [Runtime configuration](../../runtime/how-to/configuration.md) using the target robot, camera mappings, and exported model. The example SO-101 configuration is only appropriate for an SO-101 dataset with matching semantics. Change the configuration for your actual hardware; do not merely rename unrelated input keys.

## 5. Validate and trial

Check [policy loading](../../runtime/how-to/inference.md) without physical motion. Then begin short supervised [robot trials](../../runtime/how-to/run-policy.md), observing behavior, timing, and queue warnings. Retain hardware protective controls and stop on unexpected actions.

**Expected result:** a traceable checkpoint, complete deployment export, and standalone application configuration. The deployment host needs Runtime and its integrations, not the full training environment for the base deployment path.

For a no-robot learning smoke test, use [PushT](quickstart.md) instead. Its policy cannot be substituted for this robot dataset.
