# Projects, hardware & environments

An environment is a reusable combination of robot and camera configuration. It establishes the hardware context for recording and subsequent model execution.

## Configure robots

1. Select the correct robot integration from the catalog.
2. Configure its serial port, network address, or transport identity as required by the plugin.
3. Load or perform calibration using the integration's instructions.
4. Verify the follower and leader independently before coupling them.

Stable serial paths such as `/dev/serial/by-id/...` are preferable to enumeration-dependent device names when supported. Do not grant unrestricted device permissions as a workaround; configure access for the Studio process or container.

## Configure cameras

Identify each device by its persistent ID or serial where available. Set supported image dimensions and frame rate, then verify previews under the lighting and layout you will use for demonstrations. Label views by purpose, such as `wrist` and `overview`, and retain those names for training and deployment.

## Save the environment

Choose the follower, teleoperator, and camera set, and save the environment in the project. Confirm that recorded action/state features and joint ordering match the intended robot. A different robot with the same number of joints is not interchangeable.

Changing camera placement, joint units, or robot calibration changes the learning problem. Keep a record of environment changes and evaluate whether existing datasets and models remain compatible.

## Add an integration

Use the [Robots](../../runtime/robots/index.md) and [Cameras](../../runtime/cameras/index.md) catalogs to find plugin documentation. Runtime protocol support does not by itself add a robot to Studio's UI catalog; Studio also requires plugin registration and configuration metadata. See [extending Runtime](../../runtime/how-to/extending.md).

Next: [Record and manage datasets](datasets.md).
