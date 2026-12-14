# Teleoperation & action sources

Teleoperation drives a follower from a leader or other operator input instead of a learned policy. Runtime's action-source abstraction lets the same hardware loop support either workflow.

## Separate control from recording

`TeleopSource` supplies operator-driven actions. `RobotRuntime` reads observations and dispatches actions. Dataset recording belongs to Studio or an explicitly configured recording integration; teleoperation alone does not promise a LeRobot dataset is being saved.

## Before coupling devices

Verify leader and follower calibration, joint mapping, limits, action units, and control rate. Ensure the follower workspace is clear. A successful connection does not establish compatible mechanics or safe limits.

Use the supported integration's teleoperation recipe or [Studio environment workflow](../../studio/how-to/environments.md). For a simulated follower, follow the [MuJoCo workflow](../tutorials/simulation-workflow.md).

## Custom action sources

Implement the Runtime `ActionSource` protocol when operator inputs or application logic cannot use an existing source. Keep policy math and operator interpretation in the source, not inside the hardware loop. Test connection/reset/disconnection behavior and define how stale or missing input should be handled.

See [Runtime API reference](../reference/index.md) for the exact source contract. For collecting demonstrations, continue to [Studio datasets](../../studio/how-to/datasets.md).
