# Record → train → deploy with Studio

**Goal:** complete a visual learning workflow while preserving the environment and dataset contract.

Prerequisites: [Studio installed](../how-to/installation.md), a supported calibrated leader/follower environment, working cameras, task workspace, and suitable local or approved remote compute.

## 1. Establish a repeatable task

Choose a bounded manipulation task, define the successful outcome, and arrange a repeatable reset. Verify the hardware emergency stop and keep the workspace clear. Create the project and [environment](../how-to/environments.md), using stable camera names.

## 2. Record useful demonstrations

Create a task-labeled dataset and follow [recording](../how-to/datasets.md). Review early episodes for missing frames, incorrect joint traces, and incomplete task execution. Collect variation relevant to the intended deployment, not uncontrolled changes in camera placement or calibration.

## 3. Train a first candidate

Choose a supported policy and compute target in **Models**. Verify pretrained-asset access, inspect initial logs, and monitor the job. Remote targets transfer a dataset snapshot; obtain approval before submission. Keep the dataset/version and training configuration associated with the model.

## 4. Validate behavior

Use [Studio execution](../how-to/deployment.md) in the matching environment. Reset the scene and conduct supervised trials with defined success/failure criteria. Do not extend run duration to compensate for unexplained actions. Iterate on data quality and policy settings before claiming task reliability.

## 5. Preserve the result

Export the dataset and supported model formats, back up project state and calibration, and record trial outcomes and software versions.

**Expected result:** traceable demonstrations, model artifacts, and observed behavior in a verified environment. For application integration, continue with [Studio → Runtime](studio-to-runtime.md).
