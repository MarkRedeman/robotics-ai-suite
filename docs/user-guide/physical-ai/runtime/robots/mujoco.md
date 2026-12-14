# MuJoCo simulated robots

The MuJoCo plugin exposes simulated robots through Runtime's robot interface and provides Studio follower entries, a browser viewer, and camera streams. It is useful for integration testing and demonstration workflows without a physical follower.

## Install and start

Requires Python 3.12+, compatible Runtime, rendering dependencies, and model assets:

```bash
python -m pip install physicalai-mujoco-plugin
physicalai-mujoco profiles
physicalai-mujoco start
```

The default is a simulated SO-101 with owner name `mujoco-so101-follow`, browser viewer on port `9090`, and camera/control HTTP service on port `8080`. Use distinct names/ports for simultaneous owners.

## Profiles and assets

The plugin documents SO-101, WidowX AI, reBot, OpenArm, Franka, and other simulated profiles. First startup can download robot assets. Use the documented prefetch/cache workflow for offline machines; headless rendering may require EGL or OSMesa.

## Studio integration

Install the plugin into the Studio backend environment and restart it. The plugin need not appear in the curated Plugins UI. Start the owner before selecting it, then configure its identity and IP camera streams. Docker transport/network setup requires explicit host/container configuration.

## Stop and validate

```bash
physicalai-mujoco stop --name mujoco-so101-follow
```

Follow the [simulation tutorial](../tutorials/simulation-workflow.md) for verification. Matching interfaces make composition possible, not safe sim-to-real transfer. Simulated camera appearance, contacts, dynamics, and timing differ from physical hardware.

Source: [MuJoCo profiles, scenes, viewers, cameras, and lifecycle](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-mujoco-plugin/README.md).
