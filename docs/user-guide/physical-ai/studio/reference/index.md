# Studio reference

Studio reference describes application operations and integration boundaries, not an independently maintained copy of the Runtime or Training API.

- [Application and service commands](commands.md) identifies the Studio backend and remote trainer entry points.
- [Training backends](training-backends/index.md) compares local, self-hosted, and cloud workflows, including release/status limitations, dataset transfer, cancellation, and resource ownership.
- [Documentation source/version scope](../../runtime/reference/sources.md) records the coordinated snapshots reviewed by this site; these are not approved published release combinations.

The Studio backend's FastAPI/OpenAPI schema from the installed version is authoritative for client integration. The [backend guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/backend/README.md), [remote trainer contract](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/backend/docs/remote-trainer.md), and [plugin registration guide](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/application/docs/robot-plugins.md) own implementation detail.

For library contracts, use [Runtime reference](../../runtime/reference/index.md) or [Training reference](../../training/reference/index.md). Provider orchestration does not establish arbitrary training-engine replacement.
