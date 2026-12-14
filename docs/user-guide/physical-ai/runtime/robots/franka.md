# Franka

The reviewed Physical AI integration documents **Franka simulation profiles** in the MuJoCo plugin. It does not establish a dedicated physical Franka driver or a general physical-hardware support claim.

## Start a simulated Franka

Install the [MuJoCo plugin](mujoco.md) and inspect available profiles:

```bash
python -m pip install physicalai-mujoco-plugin
physicalai-mujoco profiles
physicalai-mujoco start --profile franka_panda
```

Use the matching profile name from your installed plugin. The reviewed guide also describes Franka task scenes such as language-conditioned bucket sorting. Follow its scene/profile compatibility rather than applying a SO-101 recipe unchanged.

## Use with Runtime or Studio

The simulation exposes the robot through Runtime's interface and can provide camera streams and a Studio follower entry. Install the plugin into Studio's backend environment for catalog registration, and verify owner identity, transport, and camera access before recording.

See the [simulation workflow](../tutorials/simulation-workflow.md). A policy trained for a different embodiment or benchmark must not be substituted for the selected profile.

## Physical deployment

If you need a physical Franka robot, first identify a reviewed compatible driver or implement the [Runtime robot protocol](../how-to/extending.md). Add Studio registration separately if required. Verify vendor control, protective functions, units, and timing before any hardware trial; simulation availability is not that verification.

Source: [MuJoCo profiles, Franka scenes, and Studio integration](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-mujoco-plugin/README.md).
