# LeRobot policy adapters

Training wraps upstream LeRobot policies through `LeRobotPolicy` and named aliases. These adapters delegate to the original policy implementations and expose Lightning training and Physical AI data integration.

This is separate from the [LeRobot hardware plugin](../robots/lerobot.md). A robot adapter does not install or select a policy implementation.

## Native versus upstream source

For example, `physicalai.policies.ACT` is native Physical AI ACT, while `physicalai.policies.lerobot.ACT` is the upstream adapter. Choose the source explicitly in a reproducible experiment; matching family names do not establish identical parameter or export contracts.

The reviewed aliases cover ACT, diffusion, SmolVLA, Pi0, Pi0.5, Pi0-fast, GR00T, and XVLA. Training owns [upstream configuration, data formats, and loading methods](../../training/reference/policies.md#lerobot-adapters); Runtime requires a matching inference adapter and processing contract.

Read the individual [Diffusion](diffusion.md), [Pi0](pi0.md), [Pi0-fast](pi0-fast.md), [GR00T](groot.md), and [X-VLA](xvla.md) pages for adapter-specific guidance. The [ACT](act.md), [Pi0.5](pi05.md), and [SmolVLA](smolvla.md) pages distinguish native implementations from their upstream equivalents.

## Validation scope

The source documents output-equivalence validation for **ACT, diffusion, SmolVLA, Pi0, Pi0.5, and Pi0-fast**. Other registered policies or named aliases should not be presented as equivalently validated without their own evidence.

Lazy initialization can derive features from the attached data module. Explicit initialization requires compatible camera/state/action features and statistics. Hub pretrained directories and Lightning checkpoints use different loading methods.

## Export and integration

Verify wrapper-specific export support before choosing an Intel deployment path. Training/validation compatibility alone does not imply the same backend coverage as a native policy. Test preprocessing, normalization, reset, chunks, and behavior on the target backend.

Follow [Training extension guidance](../../training/how-to/extending.md) for new upstream policies and keep validation with the owning adapter.

Source: [LeRobot wrappers, supported aliases, configuration, and validation subset](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/lerobot.md).
