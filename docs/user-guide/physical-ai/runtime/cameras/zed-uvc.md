# Stereolabs ZED UVC

The ZED UVC plugin supports packed-UVC capture on compatible Stereolabs devices such as ZED Mini. It returns one selected RGB eye without the ZED SDK, CUDA installation, or vendor Python module.

## Install

```bash
python -m pip install physicalai-zed-uvc-plugin
```

Install into Studio's backend environment and restart it. On Linux, configure V4L2/UVC device permissions and sufficient USB bandwidth for the packed stream.

## Configure

Select a capture-capable ZED UVC source, choose the left or right eye, and select one of the reported **per-eye** profiles. The plugin reads the raw side-by-side stream and converts it to a normal single-eye RGB frame. Metadata-only UVC nodes are intentionally not offered as capture sources.

Runtime's adapter is `ZedUvcCamera`. Use the documented packed-stream configuration rather than treating the source as an arbitrary plain UVC image.

## Limits and source ownership

Studio claims the physical packed source exclusively. A second configuration cannot open the same source even if it selects the other eye. This prevents competing processes from independently reconfiguring one physical stream.

This path is **single-eye RGB**, not depth reconstruction or synchronized stereo-policy input. Use the [ZED SDK integration](zed.md) when the application needs its supported SDK/depth capabilities and can meet those dependencies.

Source: [ZED UVC profiles, physical-source claims, and SDK-free requirements](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-zed-uvc-plugin/README.md).
