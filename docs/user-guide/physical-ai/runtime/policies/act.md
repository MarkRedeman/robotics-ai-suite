# ACT

ACT (Action Chunking with Transformers) learns a sequence of future actions from demonstrations. It is a useful first policy for verifying the dataset → training → export → Runtime pipeline without a large language-conditioned backbone.

## Obtain a compatible policy

Use a reviewed ACT export trained for the target dataset and robot. Training owns the [ACT configuration and learning requirements](../../training/reference/policies.md#act) and [first-policy tutorial](../../training/tutorials/quickstart.md). Its PushT learning example is not a deployable policy for a physical arm.

## Chunking settings

`chunk_size` is the predicted action horizon; `n_action_steps` is how many of those actions are used before refreshing the prediction. The reviewed defaults are 100 for both, but these are not suitable universal robot rates. The control-loop FPS is configured separately in Runtime.

Temporal ensembling has its own constraints: the reviewed ACT configuration requires `n_action_steps=1` when enabling it. Do not confuse policy-level ensembling with a Runtime queue.

## Export and deploy

The native implementation advertises PyTorch, OpenVINO, ONNX, and ExecuTorch export backends in the reviewed snapshot:

Export support does not establish that every Runtime adapter or device is available. Install the dependencies for the selected backend, then [load the complete package in Runtime](../how-to/inference.md). Test numerical and behavioral results on the target device.

The separate `physicalai.policies.lerobot.ACT` wrapper delegates to upstream LeRobot. Its configuration and export coverage are not interchangeable with the native implementation.

Sources: [ACT configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/act/config.py), [native policy and export backends](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/act/policy.py).
