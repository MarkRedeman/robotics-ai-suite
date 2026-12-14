# Load an exported policy

**Goal:** load a complete deployment package and compute an action without commanding hardware.

Prerequisites: [Runtime installed](installation.md), a trusted compatible export, its backend dependencies, and representative observations matching the export's inputs. Use [Training export](../../training/how-to/export.md) or a Studio model download to obtain the package.

```python
from physicalai.inference import InferenceModel

model = InferenceModel("./exports/act")
model.reset()
action = model.select_action(observation)
```

`observation` must come from your application's sensors or a representative saved sample. It is not supplied by this snippet. Input names, shapes, data types, units, image conventions, and task inputs must match the exported policy. See [observations](../reference/observations.md).

## Select a backend and device

```python
model = InferenceModel(
    "./exports/act",
    backend="openvino",
    device="CPU",
)
```

The reviewed Runtime supplies OpenVINO and ONNX adapters; companion distributions can provide additional adapters. Backend auto-detection does not install missing dependencies or guarantee every policy works on every device.

## Artifacts and episode state

Preserve `manifest.json` and all files referenced by it, including weights and preprocessing statistics. Only load trusted packages. Reset model state at the beginning of each episode.

`select_action()` returns one action even for policies that internally produce chunks. For robot control, use `PolicySource` and `RobotRuntime` to manage chunk production, buffering, and timing instead of manually repeating a stale action.

**Expected result:** the model loads and produces an action with the correct semantics for a representative observation. No physical command has been sent.

Next: [Run a policy on a robot](run-policy.md).
