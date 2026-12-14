# How the stack fits together

The stack separates learning from deployment. Studio orchestrates these components through its UI; developers can also use them independently.

| Component | Responsibility |
| --- | --- |
| Runtime | Policy loading, inference, camera capture, robot interfaces, and control-loop orchestration |
| Training | Data modules, policies, PyTorch Lightning training, evaluation, and export |
| Studio | Projects, environments, demonstration recording, training-job orchestration, and in-app execution |

## The data-to-deployment contract

1. **Record demonstrations.** An environment defines the robot and cameras. Dataset features describe images, state, actions, tasks, and sampling rate.
2. **Train a policy.** A data module supplies batches and dataset statistics. A policy learns to predict actions. Checkpoints preserve training state and model parameters.
3. **Export and optimize.** Export produces backend-specific model artifacts and the metadata needed to interpret inputs and outputs.
4. **Deploy.** Runtime loads the deployment package, captures observations, and dispatches policy actions through the robot interface.

A checkpoint is not interchangeable with an exported deployment package. Preserve the entire export directory, including its manifest and preprocessing statistics, rather than copying only a model file.

## Runtime responsibilities

Runtime separates policy computation from the hardware control loop. That separation allows a developer to test inference without commanding motion and to use a teleoperation source in place of a learned policy. Exact classes, configuration ownership, and construction details belong to [Runtime's composable components](../../runtime/explanation/components.md) and [reference](../../runtime/reference/index.md).

## Match the contracts, not just the shapes

The same-sized vectors may describe different robots. Preserve camera names and image conventions, joint ordering and units, action semantics, normalization statistics, task inputs, and sampling rate throughout the workflow. See [observations and actions](../../runtime/reference/observations.md).

## Local and remote are independent choices

Training can run on the Studio host, a self-hosted trainer, or a supported cloud target. Deployment can use local inference or [remote inference](../../runtime/how-to/remote-inference.md). Remote training sends a dataset snapshot; remote inference sends live observations and receives model outputs. Neither option is necessary for local operation.

Next: [Requirements and compatibility](../../runtime/reference/requirements.md).
