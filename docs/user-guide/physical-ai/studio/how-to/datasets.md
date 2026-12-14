# Record, review, import & export datasets

Studio stores demonstrations in LeRobot v3 format. A dataset contains episodes plus metadata describing tasks, observations, actions, and sampling rate.

## Record an episode

Create a dataset, select its environment, and provide a name and task. Open recording only after checking the follower workspace and leader/follower calibration.

Repeat this cycle:

1. Reset the physical scene and robot to a known starting state.
2. Confirm the task instruction.
3. Start an episode and demonstrate the complete task.
4. Accept a useful episode or discard a failed or corrupted one.
5. Review recordings before committing to a long collection session.

Check image quality, timestamp consistency, missing frames, joint traces, and task labels. Cover useful variations in object position and lighting. The source guide recommends at least 50 episodes as a starting point, but the required amount depends on task complexity and policy; it is not a success threshold.

## Review and curate

Replay episodes and inspect joint-state graphs. Remove unsuitable demonstrations deliberately. Preserve a backup before destructive curation, and record the dataset version used for each experiment.

## Import

Import a LeRobot v3 dataset or Studio dataset export through the UI, then assign a name, task, and environment. Check feature names, units, ordering, and camera mappings before training. Do not associate an unrelated dataset with a robot just because tensor dimensions agree.

## Export

Export the complete dataset in LeRobot v3 format. It can be imported into another Studio instance or consumed by Training or LeRobot tooling. Preserve metadata and video/data shards together.

Exporting locally does not publish the dataset. Remote training and optional Hub publishing are separate transfers; see [data privacy](../explanation/storage.md).

Next: [Train and manage models](training.md), or [load a local dataset in Python](../../training/reference/datasets.md).
