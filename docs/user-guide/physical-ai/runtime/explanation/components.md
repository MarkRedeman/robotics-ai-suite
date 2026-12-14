# Composable Runtime components

Runtime separates policy computation from hardware execution. `InferenceModel` loads deployment artifacts and computes actions. `PolicySource` connects a model to an execution strategy and action queue. `RobotRuntime` owns hardware connection, observation construction, action dispatch, and control-loop timing. A teleoperation source can drive that same loop without a learned model.

This separation lets an application verify inference without enabling motion and test hardware interfaces independently of training. It does not establish that arbitrary robots and policies can be combined: camera names, joint ordering, action units, preprocessing, and timing must still match.

## Configuration versus execution

Configuration describes how components are constructed; it does not itself execute a workflow. Runtime owns the shared configuration machinery and CLI host. Training consumes that machinery and registers its own commands rather than defining another Runtime configuration system.

A workflow configuration composes robot/camera/source/loop objects. A deployment manifest describes model artifacts and their processing contract. They serve different purposes and are not interchangeable.

Read [configuration](../how-to/configuration.md), [observation/action contracts](../reference/observations.md), and the authoritative [Runtime API](../reference/index.md) for implementation detail. Studio's [architecture introduction](../../studio/explanation/architecture.md) explains where Runtime fits in the visual workflow.
