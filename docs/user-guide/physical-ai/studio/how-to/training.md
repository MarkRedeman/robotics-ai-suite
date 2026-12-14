# Train & manage models

Studio creates training jobs from datasets and retrieves model artifacts for review, export, and execution.

## Start a job

Use the [training backend catalog](../reference/training-backends/index.md) to compare individual local, remote, AWS Batch, EC2, Modal, Nebius, and custom-integration pages before choosing a target. Availability/status is documented per backend.

1. Open **Models** and choose **Train model**.
2. Select a reviewed dataset and supported policy.
3. Select a [training target](../reference/training-backends/index.md).
4. Review batch size, training steps, data workers, precision, and compilation options supported by the policy.
5. Start the job and inspect its logs early.

The application's older user guide lists ACT, SmolVLA, and Pi0.5; newer library documentation lists additional policy families. Treat the installed Studio picker as the available UI surface and use the [policy compatibility guide](../../runtime/policies/index.md), rather than assuming every library policy appears in Studio.

## Monitor and compare

Track job status, loss curves, and logs. Record the dataset version, configuration, seed, target hardware, and software versions when comparing experiments. Validate task behavior; low training loss can coexist with poor closed-loop performance.

If memory is exhausted, reduce batch size or use a policy-compatible precision configuration. Check that the selected target has the intended accelerator and pretrained-model access.

## Interrupted and failed jobs

Inspect the job's state and saved artifacts before restarting. The reviewed Studio guide describes checkpoint/export behavior for interrupted training, but cancellation semantics differ by target. A remote job can continue after a network disconnect. See [remote training](../reference/training-backends/remote.md) and do not assume deleting a local registration cancels cloud resources.

## Artifact availability

Studio exports the backends supported by the policy and installation. A missing format can reflect an unavailable optional dependency, an unsupported policy backend, or a failed export. In-app execution supports a narrower set than all downloadable formats; see [run and export policies](deployment.md).

Next: [Choose a training target](../reference/training-backends/index.md).
