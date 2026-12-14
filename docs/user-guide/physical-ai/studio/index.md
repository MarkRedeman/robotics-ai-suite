---
sidebar_position: 1
---

# Physical AI Studio

Studio is a local-first application for managing the robot-learning workflow through a web UI. It connects hardware configuration, demonstration recording, datasets, training, model management, and robot execution.

## What Studio manages

- **Projects:** group related work.
- **Robots and cameras:** configure and verify hardware integrations.
- **Environments:** combine robots, teleoperators, and cameras into reusable setups.
- **Datasets:** record, review, import, and export demonstrations.
- **Models and training jobs:** choose policies and compute targets, monitor progress, and retrieve artifacts.
- **Execution:** run a compatible model in Studio or export it for standalone Runtime deployment.

Studio uses the Training library for learning and Runtime components for hardware and inference. Installing the application is not required for Python or CLI workflows.

## Start here

New to learned robot behavior? Read [Physical AI concepts](explanation/physical-ai.md) and [how the products fit together](explanation/architecture.md).

1. [Install Studio](how-to/installation.md).
2. [Complete the first workflow](tutorials/quickstart.md).
3. Read [storage and data privacy](explanation/storage.md) before configuring remote services.

For programmatic training, use [Physical AI Training](../training/index.md). To build a standalone application, use [Runtime](../runtime/index.md).

## Find the guidance you need

- [Tutorials](tutorials/index.md) teach the end-to-end visual workflow and the handoff to standalone deployment.
- [How-to guides](how-to/index.md) cover specific application tasks.
- [Concepts](explanation/index.md) explain demonstrations, environments, policies, artifacts, and data movement.
- [Reference](reference/index.md) identifies application/service contracts and training-target boundaries.

## Configure integrations

Use the dedicated [robot](../runtime/robots/index.md) and [camera](../runtime/cameras/index.md) plugin pages for hardware setup, then choose a [policy](../runtime/policies/index.md) and [training backend](reference/training-backends/index.md). Backend pages explain registration, dataset transfer, resource lifecycle, and whether a provider is available in the reviewed release.
