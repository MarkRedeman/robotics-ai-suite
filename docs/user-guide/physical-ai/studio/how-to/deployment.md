# Run policies in Studio & export for deployment

You can execute a compatible trained model inside Studio or download artifacts and deploy without the application.

## In-app execution

1. Open a trained model in **Models** and choose **Run model**.
2. Choose an available inference backend and device.
3. Verify the environment loaded for the model.
4. Reset the task scene, confirm camera mappings and robot configuration, and start a supervised trial.

The reviewed deployment guide documents PyTorch and OpenVINO execution on CPU or GPU. Do not infer that every downloadable model format is an available in-app backend. Consult the installed UI and [compatibility guide](../../runtime/policies/index.md).

Studio loads the environment associated with the model's recording dataset. Changes to hardware, calibration, camera names, or action semantics require explicit compatibility checks.

:::warning Trial execution
Keep the workspace clear and use the hardware emergency stop for unsafe motion. Stopping a software session is not a safety-rated protective function.
:::

## Standalone deployment

Download the supported export for your target backend, extract the entire deployment package, and keep its manifest, preprocessing statistics, and model files together. Runtime consumes exports; it does not require the Studio UI or training environment for its base OpenVINO/ONNX deployment path.

Follow [Studio export → Runtime](../tutorials/studio-to-runtime.md) to construct a matching application configuration. For the export/runtime boundary and device restrictions, see [model compatibility](../../runtime/policies/index.md).
