# Run a policy on a robot

Build a runtime from a robot, camera set, and action source. The example below assumes a calibrated SO-101 and a policy trained for that exact observation/action setup.

:::warning Hardware safety
Do not execute this example with an unrelated policy. Verify calibration, action units, limits, camera mappings, and the hardware emergency stop. Start with supervised short trials in a clear workspace.
:::

## Python application

Install the SO-101 plugin and camera integration in the Runtime environment. Adapt the paths and camera configuration to your hardware:

```python
from physicalai.capture import UVCCamera
from physicalai.inference import InferenceModel
from physicalai.runtime import PolicySource, RobotRuntime
from physicalai_so101_plugin import SO101

runtime = RobotRuntime(
    fps=30,
    robot=SO101(port="/dev/ttyACM0", calibration="./calibration.json"),
    action_source=PolicySource(model=InferenceModel("./exports/act")),
    cameras={
        "wrist": UVCCamera(device="/dev/video0", width=640, height=480),
    },
)

with runtime:
    runtime.run(duration_s=10)
```

The context connects components and closes resources on exit. The example rate and duration are starting configuration values, not safety limits. The policy's training setup must agree with the camera and robot observations produced here.

## CLI deployment

Use the [runtime configuration example](configuration.md) as `runtime.yaml`:

```bash
physicalai run --config runtime.yaml --run.duration_s=10
```

Training configuration is not Runtime configuration. Preserve the export package and use class paths supported by your installed plugins.

## Verify behavior

Monitor actions, loop timing, and task outcome. Reset policy state for a new episode and reset the scene consistently. Stop and inspect mismatched observations or unexpected motion before trying a longer run. Continue with [execution modes](../explanation/execution-modes.md) only after synchronous behavior is understood.
