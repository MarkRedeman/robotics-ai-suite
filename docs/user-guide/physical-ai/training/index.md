---
sidebar_position: 1
---

# Physical AI Training

`physicalai-train` is the code-first library for training, evaluating, and exporting robot policies. It builds on PyTorch Lightning and provides data modules, policy implementations, benchmark integrations, and export tooling.

Training supports appropriately configured Intel GPU (XPU), NVIDIA GPU (CUDA), and CPU environments. Training hardware and deployment hardware can differ: export a compatible policy for OpenVINO to deploy on Intel hardware.

## Core workflow

```text
LeRobotDataModule → policy → Trainer → checkpoint → evaluation → export
```

Use Python for application-specific control or the shared `physicalai` CLI for reproducible configurations. Studio uses this same library, but is not required for code-first training.

Start with [installation](how-to/installation.md) and [your first policy](tutorials/quickstart.md). Continue with [datasets](reference/datasets.md), [policy selection](how-to/policies.md), [evaluation](how-to/evaluation.md), and [export](how-to/export.md).

Third-party policies are integrated through adapters; compatibility is validated for specific subsets rather than guaranteed for every upstream policy. See [extension guidance](how-to/extending.md).

Use the [policy deployment catalog](../runtime/policies/index.md) for deployment differences and [Training policy configuration](how-to/policies.md) for the learning path. For Studio-managed local or remote job submission, choose a [training backend](../studio/reference/training-backends/index.md); the Python library alone does not provision cloud resources or submit to every provider automatically.

## Find the guidance you need

- [Tutorials](tutorials/index.md) teach a first training run and the Python-to-Runtime journey.
- [How-to guides](how-to/index.md) cover training, checkpoint management, evaluation, export, and extension tasks.
- [Concepts](explanation/index.md) explain the learning workflow and artifact boundaries.
- [Reference](reference/index.md) owns data-module, policy-configuration, and command detail.
