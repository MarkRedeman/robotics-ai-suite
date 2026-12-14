# Test a workflow in simulation

**Goal:** verify a simulated robot, viewer, and camera stream before collecting data or executing a policy. This tests integration; it does not establish real-world task performance.

Prerequisites: Python 3.12+, compatible Runtime/plugin versions, rendering support, and network access for initial robot asset downloads.

## 1. Install and start

In your isolated Runtime environment:

```bash
python -m pip install physicalai-mujoco-plugin
physicalai-mujoco profiles
physicalai-mujoco start
```

The documented default is the SO-101 profile, owner name `mujoco-so101-follow`, viewer at `http://127.0.0.1:9090`, and HTTP camera/control service on port `8080`.

## 2. Verify streams

Open the viewer and inspect the scene and camera previews. Check the local service:

```bash
curl http://127.0.0.1:8080/health
```

The overview MJPEG stream is `http://127.0.0.1:8080/cameras/overview/mjpeg`. If rendering fails on a headless host, follow the plugin's EGL/OSMesa instructions; a robot owner running without usable cameras is not a complete recording setup.

## 3. Connect Studio, if needed

Install the plugin into Studio's **backend** environment and restart it. The plugin is not necessarily offered by the curated UI Plugins page. Use the matching plugin guide for native versus Docker installation, transport access, and IP camera configuration.

Start the simulation in an environment compatible with Studio's Runtime version. Add the **MuJoCo SO-101 Follower** using the owner name, then add its camera streams and create an environment. Docker's `127.0.0.1` refers to the container, so use the documented network/transport setup rather than assuming host-loopback access.

Proceed through [recording](../../studio/how-to/datasets.md) and training only after verified cameras and control. A policy for another robot or benchmark is not automatically suitable for this profile.

## 4. Stop

```bash
physicalai-mujoco stop --name mujoco-so101-follow
```

For bimanual scenes, alternate profiles, asset prefetching, and teleoperation recipes, use the pinned [MuJoCo guide](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-mujoco-plugin/README.md).

**Expected result:** a working simulated owner, viewer, camera stream, and clean shutdown. Simulation is not validation of physical-driver availability or safe sim-to-real transfer.
