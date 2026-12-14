# Choose & configure a policy

Choose a policy for your task, dataset, training budget, and deployment target—not only its model size or benchmark headline.

Use the [Training policy configuration reference](../reference/policies.md) for model-specific dependencies, feature requirements, and learning configuration. Use the [Runtime policy integration catalog](../../runtime/policies/index.md) for deployment restrictions. Policy selection must satisfy both sides of that boundary.

## Selection checklist

- Does it accept your camera, state, action, and language inputs?
- Does its pretrained embodiment/task coverage match your intended use?
- Can it train on your accelerator with available memory?
- Does it export to your intended Runtime backend?
- Does its inference latency and action chunking fit your control loop?
- Are model licenses and any gated-model access requirements acceptable?

The reviewed library lists native ACT, Pi0.5, SmolVLA, MolmoAct2, RLDX-1, XR0, and Cosmos3 families. Dependencies and backend coverage vary; this list is not an assertion that all are available in every Studio release.

```python
from physicalai.policies import list_physicalai_policies

print(list_physicalai_policies())
```

## Native and third-party policies

Native policies use the library's policy/data/export contracts. LeRobot policies use thin Lightning adapters that delegate to upstream implementations and configuration. The source documents output-equivalence validation for a subset (ACT, diffusion, SmolVLA, Pi0, Pi0.5, and Pi0-fast); other registered policies may be best-effort integrations.

Do not assume a third-party training wrapper automatically has the same export coverage as the native implementation. Review [compatibility](../../runtime/policies/index.md) and the [LeRobot integration reference](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/lerobot.md).

## Configuration

Keep dataset features, model settings, optimization settings, and backend choices in a reproducible experiment configuration. Native `ACT()` can initialize features through the data module during training. For LeRobot wrappers, use upstream `PreTrainedConfig` parameters rather than inventing parallel parameter names.

Next: [Python training](python.md), [CLI training](../reference/cli.md), or [extend a policy](extending.md).
