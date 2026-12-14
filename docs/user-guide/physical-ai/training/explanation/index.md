# Training concepts

Training turns a dataset and policy configuration into an experiment, evaluated checkpoints, and supported deployment exports. These artifacts have distinct responsibilities: a dataset describes demonstrations, a checkpoint preserves model/training state, and an export carries a backend-specific inference contract.

Read [the learning workflow](learning-workflow.md) for the relationship between data modules, policies, Lightning, evaluation, and export. The [policy configuration reference](../reference/policies.md) records model-specific learning requirements; the Runtime [deployment catalog](../../runtime/policies/index.md) records deployment boundaries.

For a visual introduction to demonstrations, environments, and learned behavior, see [Physical AI concepts in Studio](../../studio/explanation/physical-ai.md). For practical learning, use [Training tutorials](../tutorials/index.md), and for a specific operation use [how-to guides](../how-to/index.md).
