# UVC cameras

The UVC plugin provides USB RGB capture, discovery, stream profiles, and Studio's stable `usb_camera` catalog type. It owns the UVC backend dependencies rather than installing unrelated vendor camera SDKs.

## Install and configure

Use a coordinated available `physicalai-uvc-plugin` release in the Runtime or Studio backend environment. If using the source snapshot before publication, follow its package-development instructions rather than assuming every snapshot is on PyPI.

Runtime supports the compatible capture import:

```python
from physicalai.capture import UVCCamera

camera = UVCCamera(device="/dev/video0", width=640, height=480, fps=30)
```

The dedicated package also exposes `physicalai_uvc_plugin.UVCCamera`. Choose a valid capture device and a supported stream profile. On Linux, configure V4L2/device permissions and use a persistent identity where supported.

## Studio workflow

Install the plugin into the backend environment and restart Studio. Add the USB camera, select the discovered source/profile, and verify its preview. Studio owns connection lifetime, shared transport, and physical-source claims; do not separately open the same source from another controller.

## Deployment checks

Keep camera name, placement, dimensions, color convention, and rate aligned with the dataset and policy. Verify USB bandwidth and frame freshness under load. A device working in a desktop camera app does not establish that its selected profile works inside the Studio container.

Source: [UVC plugin, backend ownership, discovery, and compatible imports](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-uvc-plugin/README.md).
