# Intel RealSense

The RealSense plugin discovers cameras by serial number, exposes supported RGB stream profiles, and registers the stable `realsense` type in Studio.

## Install

Install into your Runtime or Studio backend environment:

```bash
python -m pip install physicalai-realsense-plugin
```

The plugin supplies the documented Python integration dependencies. Configure the supported librealsense SDK, device permissions, and platform prerequisites on the host. Restart Studio after installing the plugin into its backend environment.

## Configure

In Studio, choose **Intel RealSense RGB-D Camera**, select the discovered serial-numbered device, then select its supported RGB dimensions and FPS. Studio stores the serial as the physical fingerprint and owns the shared camera wrapper.

Runtime's compatible capture interface is `physicalai.capture.RealSenseCamera`. Configure the serial and supported mode before connecting it to your application.

## RGB versus depth

The direct Runtime adapter supports depth/RGB-D access. **Studio's preview, recording, dataset, and policy-input workflow is RGB-only in the reviewed integration.** The RGB-D catalog name does not imply that depth is recorded into Studio datasets.

For a custom depth-enabled application, explicitly define the observation and policy preprocessing contract rather than substituting depth for an RGB input. Verify units, alignment, timestamps, and device mode in the adapter/vendor documentation.

Source: [RealSense plugin setup, serial identity, profiles, and RGB-only Studio behavior](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/cameras/physicalai-realsense-plugin/README.md).
