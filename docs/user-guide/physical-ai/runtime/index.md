---
sidebar_position: 1
---

# OpenVINO Physical AI Runtime

`physicalai` provides deployment-side components for robot applications optimized for Intel hardware: camera capture, robot interfaces, policy inference, and a flexible control loop.

## Build from composable parts

- `Camera` integrations supply frames and timestamps.
- `Robot` implementations expose state and accept actions.
- `InferenceModel` loads a compatible exported policy.
- `ActionSource` decides what action to send (policy, teleoperation, or custom logic).
- `RobotRuntime` combines those components and owns loop timing.
- Execution strategies and action queues control how inference feeds the loop.

The base deployment path does not require Studio, PyTorch training, or Lightning. Optional adapters and hardware plugins may add dependencies. Runtime can consume compatible policies exported from Training/Studio; other pipelines need to satisfy the same artifact and observation contracts.

## Start here

1. [Install Runtime](how-to/installation.md).
2. [Load an exported policy](how-to/inference.md).
3. [Run a policy on a robot](how-to/run-policy.md).

For custom applications, read [configuration](how-to/configuration.md), [observations and actions](reference/observations.md), and [extension points](how-to/extending.md).

## Choose your plugins

Start with a dedicated [robot plugin](robots/index.md) and [camera plugin](cameras/index.md), then select a compatible [policy](policies/index.md). Install only the integrations you need. Their pages cover package names, calibration or SDK requirements, Studio registration, and device-specific limitations.

## Find the guidance you need

- [Tutorials](tutorials/index.md) introduce simulation and link to cross-product journeys.
- [How-to guides](how-to/index.md) cover installation, inference, application composition, and operation.
- [Concepts](explanation/index.md) explain components, execution, teleoperation, and simulation boundaries.
- [Reference](reference/index.md) describes observations/actions and links to the authoritative API/schema sources.

Runtime can be used without Studio or the training stack. The current policy-loading guide still requires a trusted export and representative observation supplied by you; it is not yet a fixture-backed CPU quickstart.
