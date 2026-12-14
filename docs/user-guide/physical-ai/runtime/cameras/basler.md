# Basler cameras

The Basler plugin integrates industrial cameras through `BaslerCamera`, serial-number discovery, and Studio's stable `basler` catalog type.

## Install

```bash
python -m pip install physicalai-basler-plugin
```

The documented integration provides `pypylon` through Runtime's Basler dependency path. Configure the supported pylon SDK, transport/device permissions, and vendor platform prerequisites. For Studio, install in its backend environment and restart it.

## Configure a stream

Choose **Basler Camera** in Studio, select the serial-numbered source, and enter requested RGB width, height, and FPS. Runtime's compatible interface is `physicalai.capture.BaslerCamera`.

The reviewed adapter does not offer a non-streaming API to enumerate supported profiles. Studio therefore treats the entered profile as **requested settings**, not a validated list of sensor modes. Runtime can capture the full sensor image and resize RGB output; unsupported FPS requests may be rejected by the camera.

## Verify before recording

Check the actual output dimensions, observed rate, exposure/image quality, and frame freshness. Requested dimensions do not prove a physical sensor crop or acquisition mode. Preserve the same image convention, view placement, and camera name between training and deployment.

For GigE or other vendor transport configuration, use the exact camera/SDK guide rather than generic UVC setup. Test access inside the deployment container as well as on the host.

Source: [Basler plugin configuration and requested-profile limitations](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-basler-plugin/README.md).
