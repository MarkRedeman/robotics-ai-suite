# Robots

Runtime plugins own hardware drivers, device setup, calibration, and any Studio catalog entries. Install the integration for your actual robot rather than choosing by joint count.

| Integration | Scope | Plugin package |
| --- | --- | --- |
| [SO-101](so101.md) | Single-arm and bimanual leader/follower | `physicalai-so101-plugin` |
| [Trossen WidowX AI](trossen.md) | Single-arm and bimanual configurations | `physicalai-trossen-plugin` |
| [Seeed reBot B601](rebot.md) | B601-DM/B601-RS followers | `physicalai-rebot-b601-plugin` |
| [Star Arm 102](stararm.md) | LD/HD leaders and FL follower | `physicalai-stararm-plugin` |
| [OpenArm](openarm.md) | LeRobot-backed hardware and MuJoCo simulation | LeRobot / MuJoCo plugins |
| [Franka](franka.md) | Documented simulation profiles; physical driver not established here | MuJoCo plugin |
| [LeRobot hardware bridge](lerobot.md) | Registered upstream robot/teleoperator configurations | `physicalai-lerobot-plugin` |
| [MuJoCo simulated robots](mujoco.md) | Simulated profiles, viewer, and cameras | `physicalai-mujoco-plugin` |

This is a curated integration catalog, not an exhaustive certification matrix of every dynamically registered upstream robot. OpenArm hardware uses the documented LeRobot bridge; Franka's page distinguishes simulation from physical-driver availability. Read each integration's requirements before choosing it.

## Before recording or executing

Verify calibration, joint names/order, units, limits, leader/follower mapping, connectivity, and emergency-stop behavior. Preserve those properties between dataset recording and policy deployment.

For a new robot, implement the [Runtime protocol](../how-to/extending.md) and, if needed, add Studio plugin metadata. Cross-vendor composition remains subject to compatible action semantics and hardware capabilities.
