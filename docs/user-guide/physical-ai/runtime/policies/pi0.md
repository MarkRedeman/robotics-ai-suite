# Pi0 (LeRobot)

Pi0 is exposed through `physicalai.policies.lerobot.PI0`, a named adapter for upstream LeRobot's Pi0 implementation. It is distinct from the native [Pi0.5](pi05.md) policy.

## Prepare the policy

Training owns [Pi0 dependencies and configuration](../../training/reference/policies.md#pi0). Provision the selected model's inference assets and provide compatible image, state, action, task, and normalization features. A policy being constructible does not mean its pretrained action representation matches your robot. Verify the checkpoint and embodiment contract before collecting trials.

## Compatibility

Pi0 belongs to the reviewed LeRobot output-equivalence subset. Export coverage is a separate question: do not inherit the native Pi0.5 backend list or assume the same Runtime manifest/pipeline without checking the installed adapter.

Use [LeRobot loading guidance](lerobot.md), evaluate the policy, and test any supported export on the intended backend/device before physical execution.

Source: [LeRobot Pi0 adapter and validated subset](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/lerobot.md).
