---
sidebar_position: 2
---

# Choose your starting point

You do not need to install the entire Physical AI stack. Start with the product that matches your immediate goal.

| Your goal | Start here | What you need |
| --- | --- | --- |
| Deploy an already-exported policy | [Runtime inference](../../runtime/how-to/inference.md) | Runtime and a compatible deployment package |
| Build a custom robot application | [Runtime configuration](../../runtime/how-to/configuration.md) | Runtime plus your hardware integrations |
| Train from an existing dataset | [Training quickstart](../../training/tutorials/quickstart.md) | Training library, a dataset, and suitable compute |
| Get started visually with hardware, data collection, and training | [Studio quickstart](../tutorials/quickstart.md) | Studio, a supported environment, and sufficient storage |
| Try hardware integration without a physical robot | [Simulation tutorial](../../runtime/tutorials/simulation-workflow.md) | Runtime's MuJoCo plugin and its prerequisites |

## Understand the names

`physicalai` is the deployment distribution. `physicalai-train` is the training distribution. They expose different modules in the shared `physicalai` Python namespace: for example, `physicalai.inference` belongs to Runtime, while `physicalai.train` belongs to Training.

Runtime owns the `physicalai` executable and `pai` alias. Installing a coordinated Training release adds commands such as `fit`, `benchmark`, and `export`. The Studio application has its own `physicalai-studio` entry point. See the [CLI command map](../../runtime/reference/cli.md).

## Before moving a robot

Check the [requirements](../../runtime/reference/requirements.md) and [robot compatibility](../../runtime/robots/index.md). Clear the workspace, verify calibration and joint limits, and keep the hardware's emergency-stop mechanism accessible. A software stop is not a safety-rated emergency stop.

Training success does not establish safe robot behavior. Evaluate the policy, verify observations and action units, and begin with supervised trials in a controlled environment.

Next: [How the stack fits together](architecture.md).
