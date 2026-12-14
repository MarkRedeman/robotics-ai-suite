# Cosmos3

Cosmos3 is a World Action Model using a multimodal diffusion backbone and rectified flow over actions. Physical AI supplies a native Lightning integration with embodiment-aware features, fine-tuning modes, and native PyTorch inference.

## Model and embodiment contract

Training owns [Cosmos3 dependencies, fine-tuning, and conditioning configuration](../../training/reference/policies.md#cosmos3). Provision the model assets and companion inference dependencies for the native execution path before deployment.

Select a supported embodiment such as `pusht`, `droid_lerobot`, or `aloha`. Its action width, action-space mapping, normalization, and gripper convention are part of the pretrained contract, not values that can always be inferred from dataset shape.

## Images and task conditioning

Cosmos3 composes camera views into a single image canvas using the configured geometric layout and viewpoint tags. Preserve the expected mosaic rather than sending an arbitrary list of camera tensors.

Task instructions are per sample. Prompt formatting, resolution, FPS, and chunk horizon matter when reproducing released embodiment checkpoints. The lightweight fine-tuning defaults can deliberately differ from released-checkpoint parity settings.

## Deployment restriction

**The reviewed Cosmos3 guide explicitly places ONNX, OpenVINO, and ExecuTorch export out of scope for its multimodal diffusion backbone.** It documents native PyTorch inference for deployment and benchmarking. Do not apply the ACT/OpenVINO export tutorial to Cosmos3 unchanged.

Use `policy` mode for robot action control; forward-dynamics, inverse-dynamics, and joint-training modes serve different objectives. Check the installed inference adapter and dependencies when integrating native execution with an application.

Source: [Cosmos3 embodiments, camera composition, conditioning, and PyTorch-only deployment scope](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/cosmos3.md).
