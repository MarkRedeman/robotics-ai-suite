# Star Arm 102

The Star Arm plugin integrates Fashion Star Arm 102-LD and 102-HD leaders and the 102-FL follower. It supplies drivers, Studio catalog entries, and bundled URDF assets.

| Variant | Runtime class | Role |
| --- | --- | --- |
| 102-LD | `StarArm102LDLeader` | Read-only operator input |
| 102-HD | `StarArm102HDLeader` | Passive leader by default; optional assist behavior |
| 102-FL | `StarArm102FLFollower` | Position-controlled follower |

## Install

```bash
python -m pip install physicalai-stararm-plugin
```

Install into Studio's backend and restart it to load the LD, HD, and FL entries. Use the variant matching your hardware and configure its serial connection.

## Match the follower profile

The native leader frame is appropriate for a Star Arm follower. When driving a [reBot B601](rebot.md), configure `follower_profile="b601"`; this applies the documented directions and B601 public limits, including its degree-based gripper range.

Do not switch profiles after recording a dataset without reviewing model compatibility. Joint mapping and gripper units are part of the learned action contract.

## Calibration and operation

Follow the plugin's zero-pose calibration workflow. For a leader, align the rest pose with the follower and close the gripper before setting zero. Verify the mapping and limits before coupled motion.

The HD leader's optional assist mode can accept hold/action commands; selecting a leader role is not proof that every mode is motion-free. Read the variant-specific behavior before use.

Source: [Star Arm installation, profiles, calibration, and recipes](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-stararm-plugin/README.md).
