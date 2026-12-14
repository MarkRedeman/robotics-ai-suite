# CLI command map

Runtime owns `physicalai` and the `pai` alias. Training contributes commands through entry points when compatible distributions are installed together.

| Command | Owner | Purpose |
| --- | --- | --- |
| `physicalai run` | Runtime | Run a configured robot workflow |
| `physicalai inference …` | Runtime | Supported inference serving/utility subcommands |
| `physicalai fit` | Training | Train a policy |
| `physicalai validate` / `test` | Training | Run the configured validation/test workflow |
| `physicalai predict` | Training | Run configured prediction |
| `physicalai benchmark` | Training | Evaluate a policy with a configured benchmark |
| `physicalai export` | Training | Export a checkpoint for deployment |
| `physicalai-studio serve` | Studio application | Serve the backend/application |
| `physicalai-trainer` | Studio remote service | Serve remote training jobs |
| `physicalai-mujoco …` | MuJoCo plugin | Start/inspect/stop simulated robot owners |

## Inspect your installation

```bash
physicalai --help
physicalai run --help
physicalai fit --help
physicalai export --help
```

Installed command help is authoritative for accepted flags. Missing training commands usually indicate a missing/incompatible Training distribution or a different active environment.

Training configs specify policy/data/trainer objects. Runtime configs specify robot/cameras/action source/control rate. Do not pass one workflow's YAML to another command merely because both use `--config`.

The remote trainer is a separate service, not required for local Studio training. Its security and exposure constraints are described in [remote training](../../studio/reference/training-backends/remote.md).
