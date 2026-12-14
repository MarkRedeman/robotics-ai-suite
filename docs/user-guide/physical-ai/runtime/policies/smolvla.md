# SmolVLA

SmolVLA is a lightweight language-conditioned policy built from a visual/language backbone and flow-matching action expert. Its smaller design can make it a useful VLA starting point, but memory and throughput still depend on the actual configuration and hardware.

## Obtain a compatible policy

Training owns [SmolVLA dependencies and learning configuration](../../training/reference/policies.md#smolvla). Obtain an export matching the robot, camera views, and task; native and upstream SmolVLA are distinct implementations.

## Camera and action contract

The configuration includes camera-slot count and `image_key_reorder_map` for ordering dataset views. Unfilled configured slots can be masked; that does not make camera ordering irrelevant. Preserve view identity, image preprocessing, task text, state/action normalization, and action horizon through deployment.

## Export and deploy

The native implementation advertises **PyTorch and OpenVINO** export backends in the reviewed snapshot. Do not infer ONNX or ExecuTorch support from the platform's general format list.

Export the selected checkpoint, verify representative inference, and benchmark chunk delivery on the target device. Use [Runtime queues](../explanation/execution-modes.md) for the control loop, and reset policy state between episodes.

The LeRobot SmolVLA adapter is a distinct implementation with upstream parameters and its own validation/export boundary; see [LeRobot policies](lerobot.md).

Sources: [SmolVLA configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/smolvla/config.py), [native policy and backend list](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/smolvla/policy.py).
