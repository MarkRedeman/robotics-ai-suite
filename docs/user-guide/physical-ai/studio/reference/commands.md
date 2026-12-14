# Studio application and service commands

The Studio application and remote training service have separate entry points. They are not Runtime robot-execution commands or replacements for Training's `fit` and `export` workflows.

| Entry point | Owner | Responsibility |
| --- | --- | --- |
| `physicalai-studio serve` | Studio application | Serve the backend/application |
| `physicalai-trainer` | Studio remote service | Serve remote training jobs |

Use the installed command's `--help` output and the matching release's [installation guide](../how-to/installation.md) for accepted flags and deployment options. Container operations must target the backend environment, not merely a Python environment on the browser host.

The remote trainer is optional for local Studio training. It has security, network, and retention constraints; do not expose it publicly or infer authentication from the existence of a service command. Read [self-hosted remote training](training-backends/remote.md) before deployment.

For the complete cross-product command ownership map, see [Runtime CLI reference](../../runtime/reference/cli.md).
