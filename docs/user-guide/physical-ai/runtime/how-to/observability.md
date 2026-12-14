# Callbacks, observability & performance

Observe the complete application, not only model inference. Cameras, transport, action queues, dispatch, callbacks, and monitoring all affect loop timing.

## Built-in callbacks

The reviewed Runtime includes console and local JSONL callbacks:

```python
from physicalai.runtime import ConsoleCallback, JsonlCallback, RobotRuntime

runtime = RobotRuntime(
    robot=robot,
    action_source=source,
    fps=30,
    callbacks=[ConsoleCallback(), JsonlCallback("runtime.jsonl")],
)
```

Here `robot` and `source` are your configured components. JSONL logs can contain observations or policy-related data depending on configuration; handle them according to your data policy.

Callbacks receive runtime lifecycle/events and can support recording or product-specific behavior. Keep expensive processing off the control thread. Follow the [callback contract](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/how-to/runtime/add-runtime-callbacks.md) for per-run state, flushing, and resource closure.

## Measure deployment performance

Warm up the backend and measure inference latency distributions, chunk delivery, queue underruns, observed loop rate, and camera freshness. Test realistic workloads and monitoring overhead. Report hardware, backend/device, precision, policy/export version, input sizes, and test duration with results.

Use Runtime's inference-latency benchmark API where appropriate. Behavioral success and speed are separate metrics; verify both after export or compression.

Optional Rerun visualization and GPU counters require extra dependencies/tools. Missing counters should be treated as unavailable, not zero utilization. Do not change system settings merely to obtain a monitoring metric.
