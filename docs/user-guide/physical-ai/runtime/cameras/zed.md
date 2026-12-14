# Stereolabs ZED SDK

The ZED SDK plugin uses Runtime's `ZedCamera` adapter and the operator-installed Stereolabs SDK (`pyzed.sl`). It is distinct from the [SDK-free ZED UVC plugin](zed-uvc.md).

## Requirements and installation

Use Python 3.12+ and a ZED SDK release matching the camera, firmware, OS, NVIDIA driver, CUDA stack, and Python environment. The SDK/native libraries are installed through Stereolabs; the plugin does not download them as a Python dependency.

```bash
python -m pip install physicalai-zed-plugin
```

For Studio, install the SDK and plugin into the backend environment or image, supply USB and NVIDIA container access as required, and restart the backend.

## Configure a camera

Choose **Stereolabs ZED**, select the serial-numbered device, select a supported RGB profile, and choose the left or right eye. The serial is the physical-source identity. Selecting the other eye does not permit another independent owner of the same SDK pipeline.

Studio currently transports selected-eye RGB only. Direct Runtime applications can use the adapter's depth capabilities; this does not establish depth recording or depth-policy input support in Studio.

## Verify

Check that `pyzed.sl` imports inside the actual backend environment. If opening fails, verify profile support, USB access, SDK compatibility, NVIDIA/CUDA setup, and container device access. Do not install the SDK plugin expecting SDK-free operation.

Source: [ZED SDK requirements, eye selection, source claims, and troubleshooting](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-zed-plugin/README.md).
