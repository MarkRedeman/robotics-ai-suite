# Policies

Keep policy availability, export capability, runtime adapter availability, and device support separate. None implies all the others.

## Choose a policy integration

| Policy | Main role | Implementation |
| --- | --- | --- |
| [ACT](act.md) | Demonstration-based action chunking; a useful first deployment baseline | Native `ACT` |
| [Pi0.5](pi05.md) | Language-conditioned flow-matching policy | Native `Pi05` |
| [SmolVLA](smolvla.md) | Lightweight vision-language-action policy | Native `SmolVLA` |
| [MolmoAct2](molmoact2.md) | Multi-input VLA with checkpoint-specific normalization | Native `MolmoAct2` |
| [RLDX-1](rldx1.md) | Multi-embodiment VLA with video context | Native `Rldx1` |
| [XR0](xr0.md) | Flow-matching VLA with explicit camera/action mapping | Native `XR0` |
| [Cosmos3](cosmos3.md) | World Action Model with embodiment-aware video/action inputs | Native `Cosmos3`; PyTorch deployment |
| [LeRobot policies](lerobot.md) | Third-party policy adapters | Upstream implementations wrapped for Lightning |
| [Diffusion Policy](diffusion.md) | Upstream diffusion-based action prediction | LeRobot `Diffusion` adapter |
| [Pi0](pi0.md) | Upstream Pi0 VLA | LeRobot `PI0` adapter |
| [Pi0-fast](pi0-fast.md) | Upstream Pi0-fast policy | LeRobot `PI0Fast` adapter |
| [GR00T-N1](groot.md) | Upstream NVIDIA policy with attention-backend restrictions | LeRobot `Groot` adapter |
| [X-VLA](xvla.md) | Upstream X-VLA with explicit vision configuration | LeRobot `XVLA` adapter |

Policies are Training implementations or adapters, not hardware-plugin distributions. Each dedicated Runtime page describes the deployment input contract and execution restrictions, linking to [Training's policy configuration reference](../../training/reference/policies.md) for dependencies and learning detail. Choose a [robot plugin](../robots/index.md) and [camera plugin](../cameras/index.md) whose observations/actions match the policy.

## Documented execution boundaries

| Format/backend | Training export | Standalone Runtime | Studio execution |
| --- | --- | --- | --- |
| OpenVINO | Policy-specific support | Built-in adapter in reviewed Runtime | Documented CPU/GPU execution |
| ONNX | Policy-specific support | Built-in adapter; execution providers/dependencies vary | Not established by the reviewed in-app execution guide |
| PyTorch | Checkpoint/model support depends on policy path | Requires suitable companion adapter/dependencies; not the lightweight base deployment promise | Documented CPU/GPU execution |
| ExecuTorch | Policy/dependency-specific export | Companion adapter/dependencies required | Export availability does not establish in-app execution support |

This is a **capability boundary summary**, not a fully tested policy × device matrix. Check the installed policy's supported export backends, installed Runtime adapters, Studio options, and target device before committing to a workflow.

## Important limitations

- The reviewed trainer's XPU installation omits ExecuTorch because of PyTorch-build dependency conflicts; export can be skipped there.
- OpenVINO's general CPU/GPU/NPU capabilities do not mean every policy export works on NPU.
- Native policy coverage differs from third-party wrapper coverage and Studio's UI policy list.
- LeRobot output-equivalence validation applies to a documented subset, not every registered upstream policy.
- A successful export still needs numerical and behavioral verification on the target backend/device.

## Establish a deployment combination

Record policy class/version, checkpoint, dataset feature schema, export backend/precision, Runtime adapter, device/driver, and observed test results. Start with CPU and a native policy such as ACT when verifying the pipeline, then expand the combination deliberately.

For detailed policy implementation coverage, consult the pinned [library policy list](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/README.md#supported-policies) and [export contract](../../training/how-to/export.md).
