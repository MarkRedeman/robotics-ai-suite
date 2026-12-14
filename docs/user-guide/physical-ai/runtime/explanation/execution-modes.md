# Execution modes & action queues

`RobotRuntime` owns the control-loop rate. A `PolicySource` combines a model, an execution strategy, and an action queue to supply actions.

| Strategy | Behavior | Starting use |
| --- | --- | --- |
| `SyncExecution` | Inference runs in the runtime thread | Debugging and simple deployments |
| `AsyncExecution` | Background worker produces chunks while the loop dispatches actions | Avoiding inference blocking the loop |
| `RTCExecution` with `RTCActionQueue` | Real-time chunking with compatible policy/export inputs | Policies explicitly exported for RTC |

## Start synchronously

Use synchronous execution until observation mapping and behavior are understood. Measure whether inference fits the requested control rate.

## Async scheduling

```python
from physicalai.runtime import AsyncExecution, PolicySource

source = PolicySource(
    model=model,
    execution=AsyncExecution(request_threshold=0.5),
)
```

`model` is your compatible loaded inference model. `request_threshold` controls how much of the current chunk remains when the next inference starts. It is not the robot frame rate. Queue underruns can cause the robot to hold its last action; inspect warnings and measure latency rather than tuning blindly.

## RTC and remote inference

RTC requires a compatible policy/export and queue. A model producing chunks does not automatically support RTC. Consult the [execution reference](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/how-to/runtime/use-execution-modes.md).

[Remote inference](../how-to/remote-inference.md) uses `RemoteInferenceModel` with a chosen scheduling strategy. There is no separate `RemoteExecution` class in the reviewed implementation.

These strategies are software scheduling choices, not hard real-time or safety guarantees. Measure the complete deployment under realistic load.
