# X-VLA (LeRobot)

The `physicalai.policies.lerobot.XVLA` adapter binds upstream LeRobot policy name `xvla`. It exposes the upstream configuration through the named-policy/Lightning integration.

## Explicit vision configuration

The reviewed alias documents that upstream `XVLAConfig` requires an explicit `vision_config`. It cannot be inferred from a LeRobot dataset alone. Direct construction with a user-supplied vision configuration is the documented path; do not assume a generic `from_dataset()` recipe can supply it.

The dataset-derived equivalence case is marked as an expected failure in the reviewed suite. X-VLA is **not included in the fully validated output-equivalence subset** of the adapter guide.

## Prepare and verify

Use [Training's X-VLA configuration reference](../../training/reference/policies.md#x-vla) for model setup. Provision upstream model/inference assets, preserve the required vision configuration and observation/action features, and test initialization and a representative inference pass. Keep upstream configuration authoritative rather than translating native ACT settings.

Check actual training/export/backend coverage before selecting a Runtime deployment path. A named adapter and successful construction alone do not establish accelerator support or numerical equivalence.

Source: [X-VLA alias and required vision configuration](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/src/physicalai/policies/lerobot/aliases.py).
