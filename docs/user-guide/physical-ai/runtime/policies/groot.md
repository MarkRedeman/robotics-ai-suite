# GR00T-N1 (LeRobot)

Physical AI exposes upstream LeRobot's GR00T-N1 policy through `physicalai.policies.lerobot.Groot`, binding policy name `groot`. This is an upstream adapter, not a claim that every NVIDIA GR00T release has native Physical AI support.

## Requirements and known limitation

The reviewed alias documents an upstream Eagle2 backbone that hardcodes `flash_attention_2`. That backend is unavailable on CPU and requires a supported GPU/attention installation. Construction can succeed while the first forward pass still fails on unsupported hardware.

The corresponding wrapper-equivalence case is marked as an expected failure in the reviewed integration suite. GR00T therefore is **not part of the equivalently validated subset** described for ACT, diffusion, and selected Pi/SmolVLA wrappers.

## Use deliberately

Use [Training's GR00T configuration reference](../../training/reference/policies.md#gr00t-n1) for upstream model setup. Provision the exact model assets and inference dependencies and run a representative forward pass before attaching robot execution. Do not infer Intel accelerator or OpenVINO export compatibility from the general Training capability list.

Verify the specific adapter's training, export, and native-inference paths and document any tested combination. Follow [LeRobot integration guidance](lerobot.md) for configuration and checkpoint loading.

Source: [GR00T alias and attention-backend restriction](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/lerobot/aliases.py).
