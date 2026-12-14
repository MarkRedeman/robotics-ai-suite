# Orbbec cameras

The Orbbec plugin discovers supported RGB-D devices by serial number, exposes supported RGB profiles, and registers Studio's stable `orbbec` camera type.

## Install

```bash
python -m pip install physicalai-orbbec-plugin
```

The reviewed dependency path supplies `pyorbbecsdk2`. Configure the vendor SDK, supported device/firmware combination, device permissions, and host prerequisites. Install into Studio's backend environment and restart it for catalog registration.

## Configure

In Studio, select **Orbbec RGB-D Camera**, choose the discovered serial-numbered source, and select a supported RGB width/height/FPS profile. Studio creates `OrbbecCamera` and owns the shared transport wrapper.

Runtime's compatible capture interface is `physicalai.capture.OrbbecCamera`; follow the adapter's device-specific configuration when building a custom application.

## Depth availability

The direct Runtime adapter supports depth and RGB-D reads, but the reviewed **Studio preview, recording, dataset, and policy-input workflow exposes RGB only**. Do not assume depth is stored because the catalog label includes RGB-D.

For a depth-enabled Runtime application, verify frame alignment, units, timestamp assumptions, and your policy's explicit preprocessing contract. Support depends on the actual Orbbec device and SDK version, not only the vendor name.

Source: [Orbbec SDK requirements, discovery, and Studio stream boundary](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-orbbec-plugin/README.md).
