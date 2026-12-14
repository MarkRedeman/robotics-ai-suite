# Export & optimize for deployment

Export the selected checkpoint to a backend supported by both the policy and deployment environment. OpenVINO targets Intel-optimized inference; ONNX and other formats offer different portability and dependency tradeoffs.

## Export a checkpoint

```python
from physicalai.policies import ACT

policy = ACT.load_from_checkpoint("./checkpoints/best.ckpt")
policy.export("./exports/act", backend="openvino")
```

Or use the shared CLI:

```bash
physicalai export \
  --policy physicalai.policies.ACT \
  --ckpt_path ./checkpoints/best.ckpt \
  --backend openvino \
  --output_dir ./exports/act
```

The checkpoint must match the policy class and installed version. Replace the example path with an actual checkpoint.

## Preserve the deployment package

Runtime's reviewed contract uses a manifest to describe artifacts, runner configuration, preprocessing/postprocessing, and hardware metadata. Keep the complete output directory, including model weights and normalization statistics. Older source guides show different metadata layouts; do not manually reconstruct an export from those examples.

Test the package with the coordinated Runtime version using [policy loading](../../runtime/how-to/inference.md). If its layout or manifest is incompatible, check the export/runtime version pair before changing files.

## Optimization

The reviewed library provides an OpenVINO INT8 symmetric weight-compression hook through NNCF:

```bash
python -m pip install 'physicalai-train[nncf]'
```

```python
from physicalai.export import compress_weights_openvino_int8_sym

policy.export(
    "./exports/act-int8",
    backend="openvino",
    post_export_hooks=[compress_weights_openvino_int8_sym],
)
```

Here `policy` is the loaded compatible policy. Measure size, latency, and task behavior before selecting the optimized export. ExecuTorch/OpenVINO delegate compression uses a different pre-lowering configuration, not a post-export rewrite; follow the [export reference](https://github.com/open-edge-platform/physical-ai-studio/blob/c789cb2a414edf12738a08c9a5bb873bc74ee3c5/library/docs/how-to/export/export_inference.md).

See [policy/backend compatibility](../../runtime/policies/index.md), then [deploy with Runtime](../../runtime/how-to/run-policy.md).
