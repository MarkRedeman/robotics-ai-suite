# Robots & cameras in Runtime

Runtime unifies hardware interfaces while integrations own drivers and device-specific behavior. Use [robot](../robots/index.md) and [camera](../cameras/index.md) compatibility pages to find the correct plugin.

Each catalog entry now has a dedicated setup page. For example, use [SO-101](../robots/so101.md) with [UVC](../cameras/uvc.md), or select [Trossen WidowX AI](../robots/trossen.md) with [RealSense](../cameras/realsense.md). The combinations remain subject to the policy's observation and action contract.

## Robots

Robots expose connection lifecycle, observations, actions, and joint names through a protocol-based interface. Hardware classes do not need to inherit a single base class if they satisfy the protocol.

Verify serial/network identity, calibration, joint ordering, units, action timing, and limits through the integration's instructions. A protocol makes software composition possible; it does not make unrelated hardware behavior interchangeable.

## Cameras

Supported camera classes share connection, frame reading, and context-manager behavior. For a configured UVC integration:

```python
from physicalai.capture import UVCCamera

with UVCCamera(device="/dev/video0", width=640, height=480, fps=30) as camera:
    frame = camera.read_latest()
    print(frame.data.shape, frame.timestamp)
```

Use a valid device and supported mode. Check frame conventions and timestamp semantics. Naming views consistently matters more than enumeration order.

## Platform setup versus SDK setup

Use [Sensors](../../../components/sensors/index.md) for platform camera drivers and pipelines. Use Physical AI plugin instructions for Python capture and Studio catalog integration. Real-time host setup and middleware are separate layers, not prerequisites that every Runtime application automatically uses.

For shared hardware across processes, follow the Runtime transport/ownership guide in [reference](../reference/index.md); do not connect competing controllers to the same device.
