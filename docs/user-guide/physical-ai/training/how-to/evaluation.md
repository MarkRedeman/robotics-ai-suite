# Evaluate & benchmark policies

There are two different questions: **does the policy solve the task?** and **does inference meet the deployment budget?** Measure both.

## Behavioral evaluation

The library includes benchmark integrations for PushT, LIBERO, and RoboCasa. Each suite has its own dependencies, observations, actions, and checkpoint requirements. Use a policy trained for that suite; a benchmark is not a universal robot-policy test.

For a compatible PushT-trained policy:

```python
from physicalai.benchmark.gyms import PushTBenchmark
from physicalai.policies import ACT

policy = ACT.load_from_checkpoint("./checkpoints/pusht.ckpt")
results = PushTBenchmark(num_episodes=20).evaluate(policy)
print(results.summary())
results.to_json("pusht-results.json")
```

Install the benchmark's required dependencies first. Treat a small episode count as a diagnostic run, not a statistically strong comparison. Use consistent seeds, task suites, episode limits, and recording settings.

RoboCasa requires a dedicated environment in the reviewed source documentation. Follow the [suite-specific benchmark guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/getting-started/first-benchmark.md), rather than installing every simulation dependency into one environment.

## Deployment performance

Benchmark the **exported** policy on the actual backend/device, including warm-up. Measure inference latency, chunk production, control-loop timing, queue underruns, and camera/callback overhead. A fast training policy on one GPU does not establish Runtime performance on another device.

Repeat behavioral checks after export or weight compression. Lower loss, faster inference, and compressed weights do not guarantee equivalent closed-loop behavior.

Next: [Export and optimize](export.md), then [Runtime observability](../../runtime/how-to/observability.md).
