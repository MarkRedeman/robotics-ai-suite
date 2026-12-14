# RLDX-1

RLDX-1 is RLWRLD's multi-embodiment vision-language-action policy. The native Physical AI implementation exposes `Rldx1` and `Rldx1Config` through the Training library.

## Prepare deployment assets

Training owns [RLDX-1 dependencies, backbone setup, and fine-tuning configuration](../../training/reference/policies.md#rldx-1). Provision the model/tokenizer assets and inference dependencies required by the chosen export; verify model access, licensing, memory, and the exact observation contract.

## Temporal and multimodal inputs

The reviewed configuration makes video context an architectural contract, with configured history length and stride. Provide the correct history and view ordering; duplicating one current image does not establish equivalent temporal inputs.

Token length must cover the **full multimodal sequence**, including expanded visual tokens and prompt template, not only the instruction text. Undersizing it can truncate image tokens and break alignment with pixel inputs.

## Deployment

The source configuration includes OpenVINO export settings such as FP16 weight compression. Use the installed implementation's supported export path and verify its tokenizer, history, preprocessing, and normalization contract. Do not assume every platform backend is supported merely because the policy is listed.

Preserve the complete [deployment export](../../training/how-to/export.md) and benchmark its live-observation behavior before robot trials.

Sources: [RLDX-1 configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/rldx1/config.py), [native policy implementation](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/rldx1/policy.py).
