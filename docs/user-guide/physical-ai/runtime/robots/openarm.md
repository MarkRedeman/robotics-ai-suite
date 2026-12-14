# OpenArm

OpenArm has two documented integration paths: physical hardware through the **LeRobot bridge**, and simulated hardware through **MuJoCo**. Choose the path explicitly; a simulated profile is not a physical driver.

## Physical hardware: LeRobot bridge

Install [the LeRobot robot plugin](lerobot.md) into the Runtime or Studio backend environment:

```bash
python -m pip install physicalai-lerobot-plugin
```

The reviewed bridge lists `openarm_follower`, `bi_openarm_follower`, and `openarm_leader` configurations. Studio generates catalog forms from those upstream configuration types. Follow the installed LeRobot version's SDK, connectivity, and hardware prerequisites.

Calibration must be completed through LeRobot's supported workflow before a non-interactive Runtime/Studio connection. Preserve calibration identity, joint ordering, and leader/follower mapping; the bridge does not silently recalibrate hardware.

## Simulation: MuJoCo

The [MuJoCo plugin](mujoco.md) documents OpenArm digital-twin profiles and the bimanual OpenArm Cell. Run `physicalai-mujoco profiles` to select the profile available in your installed version, and follow the plugin's model-asset setup instructions.

OpenArm model assets have a different download source from MuJoCo Menagerie robots. Prepare those assets ahead of time for offline use.

## Deployment boundary

Confirm units and action semantics for the selected path. Do not transfer a simulation-trained policy to the physical bridge merely because joint names or shapes appear similar. Validate camera appearance, dynamics, calibration, and timing.

Sources: [LeRobot hardware types and calibration](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-lerobot-plugin/README.md), [MuJoCo OpenArm profiles and assets](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-mujoco-plugin/README.md).
