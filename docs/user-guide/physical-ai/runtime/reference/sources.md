# Documentation sources & version scope

These guides were reviewed against the following coordinated repository snapshots. This is a source baseline, **not a claim that the snapshots are published release versions**.

| Component | Reviewed source |
| --- | --- |
| OpenVINO Physical AI Runtime and plugins | [`0f5b560`](https://github.com/openvinotoolkit/physicalai/tree/0f5b560bf832a99ef67f64430caa852ea759985a) |
| Physical AI Training and Studio application | [`c789cb2`](https://github.com/open-edge-platform/physical-ai-studio/tree/c789cb2a414edf12738a08c9a5bb873bc74ee3c5) |

For installation, choose a coordinated supported release and use that release's constraints, dependency extras, and command help. Do not assume a source feature exists in an older PyPI package or container image.

## Ownership

- Runtime owns hardware/inference/runtime APIs, shared configuration, the CLI host, and deployment manifest consumption.
- Training owns policies, data modules, learning, evaluation, checkpoint handling, and export.
- Studio owns the UI workflow, application operations, and training-provider orchestration.
- This documentation site owns the unified introduction, starting paths, compatibility summaries, and cross-product tutorials.

## Updating these docs

Review both repositories together when changing the export/load contract or shared CLI. Update source pins and capability claims as a coordinated change. Verify examples against the target release and add evidence before promoting a planned/best-effort integration to supported guidance.

Older source examples show `metadata.yaml`/`metadata.json` export layouts; the reviewed Runtime quickstart uses `manifest.json`. These guides use the Runtime manifest contract and instruct users to preserve complete exports rather than reconstructing mixed layouts.

Modal/Nebius native provider instructions and arbitrary training-engine replacement are not established by this baseline. Keep that distinction explicit until documented implementations and validation are available.
