# Install & update Studio

Docker is the recommended end-user setup. Native installation is mainly for development and advanced integration.

## Docker installation

Install Docker Engine 24.0+ and Docker Compose v2.24.0+. Check `docker version` and `docker compose version`. The host also needs drivers and permissions for any attached GPUs, cameras, and serial devices.

```bash
git clone https://github.com/open-edge-platform/physical-ai-studio.git
cd physical-ai-studio/application/docker
cp .env.example .env
./setup-devices.sh --cpu # choose --xpu for Intel GPU or --cuda for NVIDIA GPU
docker compose up -d
```

For reproducible deployments, check out a reviewed Studio release before running its setup commands and retain the matching Compose configuration. Do not mix an old configuration with an unrelated image version.

Open `http://localhost:7860`. You should see the projects page. Check containers with `docker compose ps` and inspect startup failures with `docker compose logs`.

:::warning Device access
Device setup and Docker access can grant substantial host privileges. Review the setup script and mounts before use. Run Studio on a trusted host, not as a publicly exposed multi-tenant service.
:::

## Hugging Face access

Some policies download pretrained assets. In Docker, configure a read-only `HF_TOKEN` in `application/docker/.env`, then recreate the containers. In a native installation, use **Settings > General > Hugging Face**. Use a token scoped to the required repositories; never commit it.

## Native setup

Follow the [source installation guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/docs/01-installation.md) for OS libraries, uv, and Node.js v24. Run the backend with `uv run --extra cpu physicalai-studio serve` (or `xpu`/`cuda`) from `application/backend`, and the UI with `npm run start` from `application/ui` after installing dependencies. The development UI opens at `http://localhost:3000`.

## Updating

Back up persistent data and configuration first. Stop active recording and execution sessions and resolve running training jobs. Follow the [matching release's update guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/docs/02-update-existing-installation.md), retaining storage mounts and secrets. Avoid `docker compose down -v`: it can remove persistent volumes.

Next: [First workflow](../tutorials/quickstart.md).
