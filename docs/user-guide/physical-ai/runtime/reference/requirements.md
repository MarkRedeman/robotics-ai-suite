# Requirements & compatibility

Choose requirements for the workflow you will actually run. Training compute, deployment compute, and hardware connectivity have different needs.

| Workflow | Requirements to verify |
| --- | --- |
| Studio with Docker | Docker Engine 24.0+, Compose v2.24.0+, device access, persistent storage, and the selected CPU/XPU/CUDA image |
| Training | Python 3.12+ for the reviewed library, FFmpeg/video support, compatible PyTorch build, policy dependencies, and enough memory |
| Runtime with plugins | Python 3.12+ for the reviewed plugins, compatible Runtime, hardware drivers, and the chosen inference backend |
| Intel GPU inference | Host Intel compute driver, OpenCL loader, GPU device permissions, and OpenVINO device visibility |
| Remote training | A trusted target, network connectivity, credentials, storage, and policy-compatible compute |

Check your installed release's Python constraints; the Training repository README lists Python 3.12–3.14, while individual dependencies can be narrower. Use coordinated Runtime and Training versions and record them with your experiment.

## Training hardware is not deployment hardware

Training supports CPU, Intel GPU (XPU), and NVIDIA GPU (CUDA) environments. CPU is useful for smoke tests; larger policies generally need an appropriately sized GPU. A policy trained on NVIDIA hardware can be exported for Intel deployment when that policy supports the target backend.

Do not infer that every policy supports every accelerator or that OpenVINO's general NPU support establishes NPU compatibility for a particular policy export. Consult [policy and backend compatibility](../policies/index.md) and measure on your target device.

## Storage and network

Allow space for recordings, encoded video, caches, checkpoints, export directories, and remote-job staging. Dataset and pretrained-weight downloads may require network access and access to gated model repositories. Offline operation requires provisioning these assets ahead of time.

## Hardware bring-up

Use [Installation & Setup](../../../platform_foundation/getting_started.md) and [Sensors](../../../components/sensors/index.md) for host drivers and platform configuration. Use the [Robots](../robots/index.md) and [Cameras](../cameras/index.md) catalogs for SDK integrations. A connected camera or robot is not automatically a supported Physical AI integration.

Next: choose [Studio](../../studio/how-to/installation.md), [Training](../../training/how-to/installation.md), or [Runtime](../how-to/installation.md) installation.
