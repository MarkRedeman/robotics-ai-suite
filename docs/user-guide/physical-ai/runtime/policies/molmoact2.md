# MolmoAct2

MolmoAct2 is a vision-language-action policy from the Allen Institute for AI. The native Physical AI implementation consumes camera images, robot state, and task text and predicts future action chunks.

## Checkpoint and observation contract

Training owns [MolmoAct2 loading, normalization, and fine-tuning configuration](../../training/reference/policies.md#molmoact2). Obtain an export or native model whose checkpoint-specific camera, state, action, horizon, and control metadata match the application. A LIBERO checkpoint is not automatically a policy for your physical robot.

Preserve the chosen normalization contract, camera mapping, task inputs, and checkpoint identity through deployment. Quantile statistics may be required by the selected configuration.

## Deployment and portability

The source provides native PyTorch and OpenVINO export recipes. Follow [export guidance](../../training/how-to/export.md) and preserve the complete package.

Tokenizer files are **not embedded in Lightning checkpoints**. A restored checkpoint still needs its configured tokenizer assets. Include required local assets when moving training or native-inference workloads to another machine; do not assume a weights file is self-contained.

Review the installed policy's export capabilities and test the exported processing contract before deploying with Runtime.

Source: [MolmoAct2 loading, fine-tuning, normalization, tokenizer, and export guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/molmoact2/README.md).
