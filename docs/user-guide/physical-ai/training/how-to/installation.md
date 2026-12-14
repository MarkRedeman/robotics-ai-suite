# Install Training: CPU, Intel GPU & NVIDIA GPU

Use an isolated environment with Python 3.12+ and FFmpeg/video dependencies appropriate to your OS. Check the supported Python range in the target release and its optional dependencies.

## Package installation

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install physicalai-train
physicalai --help
```

The `physicalai` CLI host comes from Runtime. A coordinated Training installation contributes training commands. If `fit` is missing, check both installed distributions and release compatibility.

## Accelerator-specific source environment

Use the reviewed Studio repository's `library` environment when you need its hardware-specific dependency resolution:

```bash
git clone https://github.com/open-edge-platform/physical-ai-studio.git
cd physical-ai-studio/library
# Check out the coordinated release you intend to use before syncing.
uv sync --extra cpu --extra all
# Alternatives; choose exactly one hardware environment:
# uv sync --extra xpu --extra all
# uv sync --extra cu132 --extra all
```

These extra names are specific to the reviewed source snapshot. Use the matching release's instructions rather than substituting CUDA package names from another release. Reuse the environment with `uv run --no-sync`, or repeat the chosen extras when running uv to avoid resolving a different PyTorch build.

## Verify

```bash
python -c "from physicalai.train import Trainer; from physicalai.policies import ACT; from physicalai.data import LeRobotDataModule; print('Training imports OK')"
python -c "import torch; print('CUDA:', torch.cuda.is_available()); print('XPU:', torch.xpu.is_available())"
ffmpeg -version
```

Run these through the same environment used for training (`uv run --no-sync python ...` for a uv-managed environment). Host drivers are separate from Python dependencies. A successful import does not establish that the GPU is accessible or that a policy fits in memory.

See the pinned [library installation guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/getting-started/installation.md) for optional policy dependencies.

Next: [Train your first policy](../tutorials/quickstart.md).
