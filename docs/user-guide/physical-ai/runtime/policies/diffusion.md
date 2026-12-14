# Diffusion Policy (LeRobot)

The `physicalai.policies.lerobot.Diffusion` adapter delegates to upstream LeRobot's diffusion policy and connects it to Lightning training. It is not a separate native Physical AI implementation.

## Obtain a compatible policy

Training owns [Diffusion configuration and learning requirements](../../training/reference/policies.md#diffusion). Obtain a compatible pretrained policy or deployment export; a Lightning training adapter alone does not provide a Runtime inference adapter.

Match image/state features, action horizon, normalization, and task/embodiment requirements. The adapter does not replace upstream policy configuration with ACT or another native policy's parameters.

## Validation and deployment

Diffusion is part of the reviewed adapter output-equivalence subset. That validation does not establish universal backend/device support or compatibility with every upstream revision. Verify your installed wrapper's export and inference path before choosing a deployment format.

Preserve preprocessing and episode-reset behavior and test closed-loop results on the actual target. Use [LeRobot adapter guidance](lerobot.md) for loading pretrained directories versus Lightning checkpoints.

Source: [LeRobot configuration and validation contracts](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/lerobot.md).
