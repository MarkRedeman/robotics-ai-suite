# Install Runtime

Install the deployment library in an isolated environment. Use Python 3.12+ when using the reviewed first-party plugins; verify the constraints of your selected release.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install physicalai
physicalai --help
```

## Add only the integrations you need

Examples documented by the reviewed Runtime:

```bash
python -m pip install physicalai-so101-plugin
python -m pip install 'physicalai[realsense]'
python -m pip install 'physicalai[plugin-mujoco]'
```

Choose plugins and extras from the matching release's [installation reference](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/docs/getting-started/installation.md). Do not install every hardware backend unless needed. Runtime's base OpenVINO/ONNX deployment path is separate from Training dependencies; the LeRobot robot plugin is one integration that adds Torch-related dependencies.

## Intel GPU inference

The host needs an OpenCL loader, Intel compute driver, and permission to access the GPU. Python package installation does not install host drivers. Check host setup in [Installation & Setup](../../../platform_foundation/getting_started.md) and verify backend device visibility:

```bash
python -c "import openvino as ov; print(ov.Core().available_devices)"
```

Run the check in the actual deployment environment or container. Begin with CPU if GPU support is not yet configured; do not assume GPU or NPU availability from the hardware product name alone.

## Verify imports

```bash
python -c "from physicalai.inference import InferenceModel; from physicalai.runtime import RobotRuntime; print('Runtime imports OK')"
```

Next: [Load an exported policy](inference.md).
