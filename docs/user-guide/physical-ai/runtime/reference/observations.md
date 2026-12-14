# Observations, actions & preprocessing

Most deployment failures at the product boundary come from mismatched semantics, not simply a missing model file.

## Observation contract

Runtime inference receives a dictionary of arrays whose names match the exported policy pipeline. An illustrative observation may contain:

```python
observation = {
    "state": joint_positions,
    "image.wrist": wrist_image,
    "image.front": front_image,
}
```

The variables must be supplied by your application, and these keys are **illustrative**, not universal. Read the package manifest and source policy requirements for exact keys and processing.

Check image layout, color convention, value range, resolution, data type, state ordering, units, and task inputs. Preprocessing and normalization may be encoded in the export; do not apply them twice.

## Action contract

Confirm whether actions represent joint positions, deltas, velocities, or another control representation. Preserve units, joint names/order, gripper conventions, action horizon, and timing. An array with six elements does not necessarily command the correct six joints.

## Episode and timing contract

Reset policy state between episodes. Coordinate sensor timestamps and control rate with training assumptions. A runtime queue can manage chunk delivery, but it cannot repair a model trained with incompatible action semantics.

## Diagnose a mismatch

Compare a representative training observation, the export's preprocessing pipeline, and a live Runtime observation before connecting action dispatch. Test inference without motion and inspect output ranges. Re-export from a compatible checkpoint if metadata is missing; do not guess normalization statistics.

Next: [Execution modes and queues](../explanation/execution-modes.md).
