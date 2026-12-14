# Simulation support

Physical AI uses simulation for two distinct purposes. Keep them separate when selecting dependencies and interpreting results.

| Purpose | Integration | What it demonstrates |
| --- | --- | --- |
| Robot/camera workflow testing | Runtime MuJoCo plugin | Device composition, transport, recording, and execution in a simulated environment |
| Policy behavioral evaluation | Training benchmark suites such as PushT, LIBERO, and RoboCasa | Performance on a defined suite with compatible observations/actions |

## MuJoCo hardware workflow

The plugin exposes simulated robots through the Runtime interface and offers Studio catalog entries, a browser viewer, and camera streams. The reviewed plugin documents SO-101 and other MuJoCo Menagerie profiles, including simulated Franka and OpenArm configurations.

Requires Python 3.12+, rendering dependencies, model assets, and compatible Runtime/plugin versions. First startup can download assets; prefetch them for restricted networks. Headless rendering depends on the available EGL/OSMesa setup.

Follow the [simulation workflow](../tutorials/simulation-workflow.md) and the pinned [MuJoCo plugin guide](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-mujoco-plugin/README.md).

## Limits

Simulated profiles do not establish physical-driver support, safe real-world execution, or successful sim-to-real policy transfer. Camera appearance, dynamics, contacts, calibration, latency, and task distribution can differ materially.

For evaluation-suite setup, see [Training benchmarks](../../training/how-to/evaluation.md).
