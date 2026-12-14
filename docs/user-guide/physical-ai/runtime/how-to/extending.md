# Extend hardware & inference integrations

Runtime's interfaces are intended for composable applications. Extend the smallest relevant contract and keep device-specific behavior in its owning plugin.

| Need | Integration point |
| --- | --- |
| New robot | Robot protocol and device driver |
| New camera | Capture interface, discovery, and optional plugin packaging |
| New operator/control behavior | Action source |
| Product-specific logging or recording | Runtime callbacks |
| New deployment format/backend | Inference adapter and manifest/processing contract |
| Hardware in Studio's UI | Studio plugin registration and configuration/catalog metadata |

## Hardware tests

Test lifecycle, identity/discovery, calibration handling, units, joint ordering, frame conventions, timestamps, timeouts, and safe teardown. Keep simulated/unit tests separate from supervised hardware verification.

A class satisfying the robot protocol can be used in Runtime without inheriting a shared base class. Studio needs more than the protocol: it also needs a discoverable integration and the metadata/configuration UI requires.

## Inference tests

Validate preprocessing, task inputs, output semantics, episode reset, chunk behavior, backend/device selection, and artifact compatibility. Avoid inventing a new manifest layout when the existing export/load contract can describe the integration.

Use the authoritative [Robot, Camera, Runtime, and Inference APIs](../reference/index.md). For Studio packaging, see its pinned [plugin guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/docs/robot-plugins.md).
