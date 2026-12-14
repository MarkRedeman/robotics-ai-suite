# Pi0-fast (LeRobot)

The named `physicalai.policies.lerobot.PI0Fast` adapter binds upstream policy name `pi0_fast`. It provides Lightning integration around that upstream implementation, not a generic faster-execution switch for [Pi0](pi0.md) or [Pi0.5](pi05.md).

## Model and observation contract

Training owns [Pi0-fast dependencies and configuration](../../training/reference/policies.md#pi0-fast). Obtain a model with the matching upstream feature contract and preserve action representation, preprocessing, normalization, and task inputs. Pi0-fast is included in the reviewed adapter output-equivalence subset, but this does not validate every device, checkpoint, or export format.

## Deployment

Check the installed adapter's supported inference/export path. The native Pi0.5 export list does not apply automatically. Measure behavior and complete loop timing rather than inferring latency from the policy name.

Follow [LeRobot adapter guidance](lerobot.md) for checkpoint versus pretrained-directory loading and episode state.

Source: [named policy adapters and validation scope](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/explanation/policy/lerobot.md).
