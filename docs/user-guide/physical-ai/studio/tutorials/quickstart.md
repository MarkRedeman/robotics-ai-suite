# First workflow in Studio

**Goal:** configure an environment, record demonstrations, train a model, and run a supervised trial. This is a workflow introduction, not a guarantee of policy quality after a small recording session.

Prerequisites: [Studio installed](../how-to/installation.md), supported robot/camera integrations, calibrated hardware, sufficient storage, and compute appropriate to the selected policy. For simulation, start with the [simulation tutorial](../../runtime/tutorials/simulation-workflow.md).

:::warning Physical motion
Recording can make a follower track its leader immediately. Clear the workspace, verify limits and calibration, and keep the hardware emergency stop accessible before opening a session.
:::

## 1. Create a project

Open **Projects**, create or select a project, and give it a meaningful name for the task or robot setup.

## 2. Configure the hardware

In **Robots**, add a follower and the teleoperator/leader used for demonstrations. In **Cameras**, add each camera and verify its preview. Confirm identity and calibration before continuing.

## 3. Create an environment

Combine the follower, leader, and cameras in **Environments**. Keep camera names stable: the dataset and trained policy depend on them. See [environment setup](../how-to/environments.md).

## 4. Record and review

In **Datasets**, create a dataset for the environment and define the task. Open recording, reset the scene, start an episode, demonstrate the task, then accept or discard it. Review camera streams and joint-state traces. Collect varied successful examples rather than repeatedly recording one identical scene. See [datasets](../how-to/datasets.md).

## 5. Train

In **Models**, choose **Train model**, a dataset, a policy, and a training target. Start with [local training](../reference/training-backends/local.md) if the host meets the policy requirements. Monitor job status, logs, and loss. A decreasing loss is not a substitute for behavioral evaluation.

## 6. Run a supervised trial

Choose **Run model** on the trained model, select an available backend/device, and verify the loaded environment. Reset the scene to a known starting state and begin a supervised trial. Stop if actions, camera mappings, or task behavior are unexpected. See [deployment](../how-to/deployment.md).

**Expected result:** a reviewed dataset, a completed training job with model artifacts, and an observed trial in the matching environment.

Next: [Export from Studio to standalone Runtime](studio-to-runtime.md).
