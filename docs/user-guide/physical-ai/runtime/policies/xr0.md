# XR0

XR0 (Xiaomi Robotics-0) is a flow-matching VLA using a Qwen3-VL backbone and an action expert. Physical AI provides native `XR0` and `XR0Config` classes with Lightning training and deployment integration.

## Prepare deployment assets

Training owns [XR0 dependencies and learning configuration](../../training/reference/policies.md#xr0). Provision the selected model's backbone/inference assets and verify that its export preserves the camera and action contract.

## Camera mapping

`image_key_view_map` maps dataset views to canonical XR0 names such as `ego`, `base`, `wrist_left`, and `wrist_right`. Keys must match the data module's image keys. Preserve that mapping in the deployment processing contract.

The reviewed implementation conditions on the current observation; `n_obs_steps` is retained for configuration parity and does not establish multi-step history support.

## Actions and normalization

Choose absolute or delta action mode deliberately. Delta mode reconstructs actions relative to state and requires the corresponding statistics. State normalization is separately configurable; changing it changes what the checkpoint and exported manifest expect.

## Export

The native policy advertises **PyTorch and OpenVINO** in the reviewed supported-backend list. Preserve camera mapping and normalization in the complete export and [verify Runtime observations](../reference/observations.md) before enabling physical motion.

Sources: [XR0 configuration and data semantics](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/xr0/config.py), [native policy and supported exports](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/xr0/policy.py).
