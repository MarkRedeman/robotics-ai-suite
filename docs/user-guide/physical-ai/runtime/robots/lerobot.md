# LeRobot hardware bridge

The LeRobot plugin adapts registered upstream robot and teleoperator configurations to Runtime and Studio. It is separate from the [LeRobot policy adapters](../policies/lerobot.md).

| Item | Integration |
| --- | --- |
| Package | `physicalai-lerobot-plugin` |
| Reviewed Runtime requirement | 0.4.0+ for structured calibration errors |
| Configuration source | Installed LeRobot robot/teleoperator dataclasses |

## Install and select a device

```bash
python -m pip install physicalai-lerobot-plugin
```

The bridge adds LeRobot/Torch-related dependencies, so it is not equivalent to Runtime's lightweight base installation. For Studio, install into the backend environment and restart it.

The reviewed source lists SO-100/SO-101, OpenArm, reBot, Koch, OMX, and additional upstream configurations. This is dynamic upstream coverage, not a certification that every listed device/version has been tested together. Select the actual upstream `config_type` and supply its required `config_kwargs`.

## Calibrate first

Connections are non-interactive. Calibrate through LeRobot before connecting from Runtime or Studio. For an existing calibration file, configure `calibration_dir` and `id` to resolve the intended file. Missing or mismatched calibration produces a structured error rather than automatic rewriting.

## Third-party extensions

Unverified LeRobot extensions are not imported by default. The source documents a trust opt-in that executes extension package code. Review the package and hardware SDK before enabling it; do not use a trust-all setting to solve an unexplained discovery failure.

Source: [LeRobot bridge configuration, calibration, supported types, and extension trust](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-lerobot-plugin/README.md).
