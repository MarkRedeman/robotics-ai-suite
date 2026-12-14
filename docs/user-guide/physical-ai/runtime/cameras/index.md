# Cameras

Camera compatibility has two layers: host/platform support and the Physical AI capture integration. A device working in another application does not necessarily have the required SDK or Studio plugin installed.

| Integration | Typical use | Plugin package |
| --- | --- | --- |
| [UVC](uvc.md) | USB RGB cameras | `physicalai-uvc-plugin` |
| [Intel RealSense](realsense.md) | RGB in Studio; direct Runtime RGB-D | `physicalai-realsense-plugin` |
| [Basler](basler.md) | Industrial RGB cameras | `physicalai-basler-plugin` |
| [IP camera](ip-camera.md) | Manually configured RTSP/HTTP streams | `physicalai-ip-camera-plugin` |
| [Orbbec](orbbec.md) | RGB in Studio; direct Runtime RGB-D | `physicalai-orbbec-plugin` |
| [ZED SDK](zed.md) | SDK-backed selected-eye RGB; direct depth access | `physicalai-zed-plugin` |
| [ZED UVC](zed-uvc.md) | SDK-free selected-eye RGB | `physicalai-zed-uvc-plugin` |

The reviewed Runtime repository contains dedicated packages under its [camera plugin directory](https://github.com/openvinotoolkit/physicalai/tree/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras). Consult each package's instructions before advertising a specific device as supported.

## GMSL and MIPI

These describe platform camera connections, not automatic Physical AI camera classes. Follow [Sensors](../../../components/sensors/index.md) for drivers, firmware, and pipelines, then confirm a supported capture path. Do not imply a dedicated GMSL SDK integration merely from host sensor support.

## Recording/deployment consistency

Keep camera names, placement, resolution, color convention, frame rate, and timestamp assumptions aligned with the dataset and export. Check that multiple streams are sufficiently fresh and coordinated for the task; simultaneous reads are not proof of hardware synchronization.

Continue with [Studio configuration](../../studio/how-to/environments.md) or [Runtime capture](../how-to/hardware.md).
