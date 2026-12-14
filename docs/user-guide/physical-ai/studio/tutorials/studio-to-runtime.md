# Export from Studio → run without Studio

**Goal:** move a trained policy from the UI to a standalone application while preserving the model and hardware contracts.

Prerequisites: a Studio-trained model with reviewed behavior, a supported export backend, a compatible Runtime deployment environment, and the robot/camera configuration used for recording.

## 1. Download the right artifact

Choose the model's supported export for your intended backend/device. Extract the complete package to the deployment host, for example `./exports/act`. Retain the manifest, weights, and preprocessing statistics. A training checkpoint alone is not the same package.

## 2. Preserve the environment mapping

Record robot type/plugin, calibration, connection identity, joint ordering/units, action semantics, camera names and modes, task inputs, and control rate. Use these to construct [Runtime YAML](../../runtime/how-to/configuration.md); a Studio project/environment record is not automatically that YAML.

## 3. Install the deployment dependencies

Install Runtime plus the robot/camera plugins and inference backend needed for the export. Check the selected device from the actual host or container. Training/Studio are not mandatory for the base OpenVINO/ONNX deployment path.

## 4. Verify before motion

Load the policy and compare representative observations with the export contract. Check output semantics and reset behavior. Follow [Runtime deployment](../../runtime/how-to/run-policy.md) for a short supervised trial in a clear workspace.

If behavior differs from Studio, compare versions, preprocessing, task input, camera mapping, calibration, device/backend, and scheduling before retraining.

**Expected result:** the policy runs through Runtime independently of the UI, with traceable artifacts and a matching hardware configuration.
