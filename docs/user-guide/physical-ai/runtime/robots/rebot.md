# Seeed reBot B601

The reBot plugin provides B601-DM (Damiao) and B601-RS (RobStride) follower drivers, bundled robot descriptions, and Studio registration. Optional teleoperation uses a compatible [Star Arm](stararm.md) leader.

| Item | Integration |
| --- | --- |
| Package | `physicalai-rebot-b601-plugin` |
| Runtime classes | `ReBotB601DM`, `ReBotB601RS` |
| Motor transport | `motorbridge`, included by the plugin |

## Install and select the variant

```bash
python -m pip install physicalai-rebot-b601-plugin
```

Install in Studio's backend environment and restart it for catalog discovery. Select the correct motor variant and CAN adapter; the DM and RS control paths are not interchangeable.

An unconnected DM configuration can be constructed as:

```python
from physicalai_rebot_b601_plugin import ReBotB601DM

robot = ReBotB601DM(port="/dev/ttyACM0", can_adapter="damiao")
```

## Control behavior to understand

The reviewed drivers provide startup approach, motion limits, and optional gravity/velocity feedforward in MIT mode. They can **move the arm into a rest pose on disconnect** before releasing torque. Read those behaviors before connecting or assuming context exit is motion-free.

DM and RS expose a LeRobot-compatible public joint frame, including a gripper range of `-270..0` degrees. Retain that convention in demonstrations and policy actions. A Star Arm leader should use the B601 follower profile rather than its native mapping.

Verify zero-pose calibration, motor directions, control mode, physical limits, and workspace clearance. Do not copy gain or torque settings from another robot without hardware validation.

Source: [reBot hardware, control, calibration, and CLI recipes](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-rebot-b601-plugin/README.md).
