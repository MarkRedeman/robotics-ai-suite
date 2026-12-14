# Runtime concepts

Runtime is the application foundation, not a training engine or a replacement for hardware protective controls. Its components connect observations, action sources, inference, and robot execution while keeping those responsibilities independently testable.

- [Composable Runtime components](components.md) explains the model, source, queue, and control-loop boundaries.
- [Execution modes and action queues](execution-modes.md) explains synchronous, asynchronous, and policy-dependent scheduling.
- [Teleoperation and action sources](teleoperation.md) explains how operator inputs use the same hardware loop without becoming a learned policy.
- [Simulation support](simulation.md) explains the distinction between simulated profiles, evaluation environments, and physical-driver support.

For the broader learning-to-deployment story, read Studio's [Physical AI concepts](../../studio/explanation/physical-ai.md). For exact developer contracts, use [Runtime reference](../reference/index.md).
