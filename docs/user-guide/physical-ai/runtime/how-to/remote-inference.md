# Remote inference

Remote inference runs a deployed policy on another compute host while Runtime remains connected to the robot and cameras. It is independent of [remote training](../../studio/reference/training-backends/remote.md).

## Architecture

- The server loads a complete exported `InferenceModel`.
- The robot-side client uses `RemoteInferenceModel`.
- Live observations travel to the server; model outputs return to the client.
- The client independently chooses synchronous, asynchronous, or compatible RTC scheduling.

The model stays on the server. The inference protocol is not a model-upload or arbitrary-class execution API.

## Deployment checklist

1. Install matching Runtime/transport dependencies on both hosts.
2. Transfer the trusted export separately and verify it loads on the server.
3. Choose an explicit deployment-slot name shared by client and server.
4. Start the server on loopback and use its documented SSH tunnel for authenticated, encrypted transport.
5. Configure the client model's name and matching endpoint/port.
6. Test reset and inference before enabling robot motion.

One server process/model instance serves one robot in the reviewed guide. Use distinct slot names for separate robots, even if they use the same policy.

:::warning Network security
The direct Zenoh transport has no application-level authentication or encryption. Do not expose it to the public internet. Use SSH or an appropriately restricted encrypted network; isolated direct LAN deployments require explicit firewall/access controls.
:::

## Latency and failures

Measure network latency and jitter along with inference and action-queue behavior. Define what the application does when requests time out or chunks arrive late. A remote model does not make the robot's protective functions remote-safe.

Use the pinned [server and client setup guide](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/how-to/runtime/run-inference-remotely.md) for exact CLI, ports, protocol handshake, and supported network options.
