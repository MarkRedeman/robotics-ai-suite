# Configure a Runtime application

Runtime owns the shared configuration system. A configuration describes components and arguments; execution begins when the application invokes the workflow.

## YAML example

Save as `runtime.yaml`. This requires a calibrated SO-101, a UVC camera, and a compatible export. Replace hardware paths and mappings before use:

```yaml
runtime:
  robot:
    class_path: physicalai_so101_plugin.SO101
    init_args:
      port: /dev/ttyACM0
      calibration: ./calibration.json
  action_source:
    class_path: physicalai.runtime.PolicySource
    init_args:
      model:
        class_path: physicalai.inference.InferenceModel
        init_args:
          export_dir: ./exports/act
      execution:
        class_path: physicalai.runtime.SyncExecution
  cameras:
    wrist:
      class_path: physicalai.capture.UVCCamera
      init_args:
        device: /dev/video0
        width: 640
        height: 480
  fps: 30
```

```bash
physicalai run --config runtime.yaml --run.duration_s=10
```

Use persistent device identities where supported. A matching tensor shape is not enough; read [observations and actions](../reference/observations.md) before enabling motion.

## Component construction

Nested components use `class_path` and `init_args`. Python configuration construction, typed configuration, and serialization are documented by Runtime's [configuration reference](../reference/index.md). Training uses this shared machinery rather than shipping an independent config system.

Treat class-path configuration as trusted code: constructing a configured class can execute Python. Review configs and artifacts before loading them.

## Workflow versus manifest

The runtime YAML describes hardware, loop timing, and application composition. The export manifest describes model artifacts and inference processing. Keep their ownership distinct and do not edit manifests to conceal an incompatible export.
