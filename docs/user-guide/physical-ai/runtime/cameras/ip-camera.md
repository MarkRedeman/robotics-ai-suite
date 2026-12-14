# IP cameras

The IP camera plugin builds Runtime `IPCamera` sources from manually configured RTSP/HTTP stream endpoints and registers Studio's stable `ipcam` type. It does not automatically discover cameras on the network.

## Install and configure

```bash
python -m pip install physicalai-ip-camera-plugin
```

Install in Studio's backend environment and restart it. Select **IP Camera**, enter the stream endpoint, then request the image dimensions and FPS. Verify codec support, network reachability, and credentials from the backend host/container—not only from the browser.

For Runtime, use `physicalai.capture.IPCamera` with the supported endpoint and stream options. The same integration can consume the documented MuJoCo MJPEG camera endpoints.

## Security boundary

Endpoints can contain credentials. Runtime redacts URL credentials from camera identity/log messages, but configuration and backups still require protection. The reviewed adapter **does not verify TLS certificates for HTTPS streams**. Do not treat an `https://` endpoint as proof of authenticated camera identity; use trusted camera networks and appropriate network controls.

## Timing and dataset consistency

Measure decoded frame freshness and network jitter under realistic load. A requested FPS does not guarantee that every observation is new. Keep camera names, dimensions, and image conventions consistent with the policy. Define application behavior for stalled or unavailable streams.

Source: [IP camera manual configuration, endpoint security, and Studio behavior](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-ip-camera-plugin/README.md).
