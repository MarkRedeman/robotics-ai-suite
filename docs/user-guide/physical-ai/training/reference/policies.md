# Policy configuration and learning requirements

This reference owns the learning-side requirements for native policies and upstream adapters. Start with [Training installation](../how-to/installation.md), [policy selection](../how-to/policies.md), and a compatible [data module](datasets.md). Policy availability does not establish export, Runtime adapter, Studio UI, or device support; use the [Runtime deployment catalog](../../runtime/policies/index.md) for those boundaries.

These details describe the [reviewed source snapshots](../../runtime/reference/sources.md), not a versioned, executed compatibility matrix. Optional dependencies and configuration fields must be checked against the installed release.

## ACT

The native class is `physicalai.policies.ACT`; its typed configuration is `ACTConfig`. Features can be initialized from the data module. Multiple camera views must follow the configured image contract, including compatible image shapes.

`chunk_size` is the predicted action horizon; `n_action_steps` is the number of actions used before refreshing the prediction. The reviewed defaults are 100 for both, not universal control rates. Temporal ensembling requires `n_action_steps=1` in the reviewed configuration. Runtime control-loop FPS and queue scheduling are separate choices.

The native policy advertises PyTorch, OpenVINO, ONNX, and ExecuTorch export backends through `ACT.get_supported_export_backends()`. The separate `physicalai.policies.lerobot.ACT` wrapper uses upstream configuration and does not inherit the native export contract.

Sources: [configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/act/config.py), [policy/export implementation](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/act/policy.py). Deployment: [ACT](../../runtime/policies/act.md).

## Pi0.5

Enable the matching release's `pi05` dependencies. Native `physicalai.policies.Pi05` and `Pi05Config` expose action horizon, inference steps, image resolution, normalization, gradient checkpointing, and parameter-efficient fine-tuning settings. Pretrained assets can require Hub access and substantial memory.

Provide camera images, robot state, and task text matching the dataset and pretrained policy. Preserve state/action units and statistics when fine-tuning. Padding to a maximum dimension does not make a new embodiment compatible. LoRA/DoRA and expert-only/frozen-vision options have interaction constraints; do not enable every memory-saving option together.

Sources: [configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/pi05/config.py), [policy implementation](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/pi05/policy.py). Deployment: [Pi0.5](../../runtime/policies/pi05.md).

## SmolVLA

Enable the matching release's `smolvla` dependencies in the chosen CPU/XPU/CUDA environment and provision pretrained-model access. The native classes are `physicalai.policies.SmolVLA` and `SmolVLAConfig`. Use a reviewed SmolVLA recipe rather than unrelated ACT hyperparameters.

The configuration includes camera-slot count and `image_key_reorder_map`. Unfilled slots can be masked, but view identity remains meaningful. Preserve image preprocessing, task text, state/action normalization, and action horizon. Expert-only/frozen-vision defaults and optional ALOHA adaptation are configuration choices; enable embodiment conversion only for matching data.

Sources: [configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/smolvla/config.py), [policy implementation](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/smolvla/policy.py). Deployment: [SmolVLA](../../runtime/policies/smolvla.md).

## MolmoAct2

Enable `molmoact2` dependencies. Hub initialization uses `pretrained_name_or_path` and a normalization tag; restoring a Lightning checkpoint uses `MolmoAct2.load_from_checkpoint(...)`. These are different loading paths. The tag resolves checkpoint-specific camera, state, action, horizon, and control metadata.

Lazy training initialization derives features from the data module. Fine-tuning options include LoRA, gradient checkpointing, and retaining pretrained normalization for compatible data. Choosing pretrained versus dataset normalization changes the contract; record camera mapping, task inputs, and checkpoint identity. Quantile statistics can be required.

Tokenizer files are not embedded in Lightning checkpoints. Provision the configured tokenizer assets when restoring or moving a workload. A LIBERO checkpoint is not automatically suitable for a physical robot.

Source: [loading, fine-tuning, normalization, tokenizer, and export guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/molmoact2/README.md). Deployment: [MolmoAct2](../../runtime/policies/molmoact2.md).

## RLDX-1

Enable `rldx1` dependencies. Native `Rldx1` and `Rldx1Config` use `RLWRLD/RLDX-1-PT` as the reviewed default backbone; verify model access, license requirements, assets, memory, and the accelerator environment before initialization.

Video history length and stride are architectural requirements. Preserve history and view ordering rather than duplicating one current frame. Token length must cover the full multimodal sequence, including expanded image tokens and prompt template; undersizing it can truncate visual tokens and break alignment.

Backbone and action-head tuning are separate, with backbone LoRA options. Trainable-layer and dtype choices affect memory. The reviewed configuration includes OpenVINO FP16 weight-compression settings, not evidence of every possible export backend.

Sources: [configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/rldx1/config.py), [policy implementation](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/rldx1/policy.py). Deployment: [RLDX-1](../../runtime/policies/rldx1.md).

## XR0

Enable `xr0` dependencies and provision the Qwen3-VL backbone, accelerator environment, and memory. Native `XR0` and `XR0Config` expose precision, gradient checkpointing, trainable components, action horizon, and optimizer choices. Low-bit optimizers have optional dependencies and fallback behavior; check logs for the optimizer actually used.

`image_key_view_map` maps data-module views to names such as `ego`, `base`, `wrist_left`, and `wrist_right`. The implementation conditions on the current observation; `n_obs_steps` is retained for configuration parity, not established history support. Absolute/delta action mode and independently configurable state normalization determine the statistics and processing contract.

Sources: [configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/xr0/config.py), [policy implementation](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/xr0/policy.py). Deployment: [XR0](../../runtime/policies/xr0.md).

## Cosmos3

Enable `cosmos3` dependencies and provision pretrained assets. CPU/XPU/CUDA source paths do not establish usable performance for every model/configuration. Select a supported embodiment such as `pusht`, `droid_lerobot`, or `aloha`; action width, mapping, normalization, and gripper conventions come from its pretrained contract.

Views are composed into a single canvas with configured geometry and viewpoint tags. Task instructions are per sample. Prompt format, resolution, FPS, and horizon matter for released-checkpoint parity, and lightweight fine-tuning defaults can differ deliberately. `policy` mode serves action control; forward-dynamics, inverse-dynamics, and joint-training modes have different objectives.

The reviewed guide places ONNX, OpenVINO, and ExecuTorch export out of scope. Do not apply the ACT export recipe unchanged.

Source: [Cosmos3 embodiment, conditioning, and deployment guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/cosmos3.md). Deployment: [Cosmos3](../../runtime/policies/cosmos3.md).

## LeRobot adapters

`LeRobotPolicy` and named aliases wrap upstream implementations for Lightning and Physical AI data integration. Use upstream `PreTrainedConfig` fields and the wrapper's data format, commonly `data_format="lerobot"`. Matching native/upstream family names do not establish identical configuration or export behavior.

Aliases include ACT, diffusion, SmolVLA, Pi0, Pi0.5, Pi0-fast, GR00T, and XVLA. The reviewed output-equivalence subset is ACT, diffusion, SmolVLA, Pi0, Pi0.5, and Pi0-fast only. Lazy initialization derives features from the data module; explicit initialization needs compatible features and statistics. Hub pretrained directories and Lightning checkpoints use different loading methods.

### Diffusion

`physicalai.policies.lerobot.Diffusion` uses upstream `DiffusionConfig`. Match image/state features, action horizon, normalization, and task/embodiment requirements, rather than substituting ACT configuration. Deployment: [Diffusion Policy](../../runtime/policies/diffusion.md).

### Pi0

`physicalai.policies.lerobot.PI0` uses its own upstream dependencies, assets, and feature contract. Features can be derived during training setup or supplied explicitly. Constructibility is not embodiment compatibility. Deployment: [Pi0](../../runtime/policies/pi0.md).

### Pi0-fast

`physicalai.policies.lerobot.PI0Fast` binds `pi0_fast`, not a generic faster-execution switch for another Pi policy. Preserve its action representation, normalization, and task inputs. Deployment: [Pi0-fast](../../runtime/policies/pi0-fast.md).

### GR00T-N1

`physicalai.policies.lerobot.Groot` binds `groot`. The reviewed Eagle2 backbone hardcodes `flash_attention_2`, unavailable on CPU and dependent on supported GPU/attention packages. Construction can succeed before the first forward pass fails. Its reviewed equivalence case is an expected failure, not part of the validated subset. Deployment: [GR00T-N1](../../runtime/policies/groot.md).

### X-VLA

`physicalai.policies.lerobot.XVLA` binds `xvla`. Upstream `XVLAConfig` requires explicit `vision_config`, which cannot be inferred from a dataset alone. Direct construction with user-supplied vision configuration is the documented path; dataset-derived equivalence is an expected failure in the reviewed suite. Deployment: [X-VLA](../../runtime/policies/xvla.md).

Sources: [wrapper configuration and validation contracts](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/lerobot.md), [alias-specific restrictions](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/lerobot/aliases.py). Deployment: [LeRobot adapter catalog entry](../../runtime/policies/lerobot.md).
