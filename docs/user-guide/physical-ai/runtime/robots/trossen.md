# Trossen WidowX AI

The Trossen plugin provides WidowX AI drivers, single-arm and bimanual composition, Studio catalog entries, and robot description assets.

| Item | Integration |
| --- | --- |
| Package | `physicalai-trossen-plugin` |
| Runtime classes | `WidowXAI`, `BimanualWidowXAI` |
| Vendor dependency | `trossen-arm` |

## Requirements

Use Python **3.12 or 3.13** for the reviewed hardware SDK: it does not publish wheels for Python 3.14+. Configure the robot network, vendor prerequisites, and access from the actual Runtime or Studio backend host.

## Install and configure

```bash
python -m pip install physicalai-trossen-plugin
```

For Studio, install into its backend environment and restart it to load the catalog entries. A Runtime configuration can construct the follower using its network address:

```python
from physicalai_trossen_plugin import WidowXAI

robot = WidowXAI(ip="192.168.1.100", role="follower")
```

For bimanual setups, give each arm a distinct address and compose left/right `WidowXAI` instances with `BimanualWidowXAI`. Keep arm ordering consistent with the dataset and policy.

## Before execution

Follow vendor setup and verify joint conventions, control timing, and protective mechanisms before enabling motion. Studio's single-arm leader entry uses the documented left-handed model; bimanual descriptions distinguish left and right arms.

Use [Runtime hardware composition](../how-to/hardware.md) or [Studio environment setup](../../studio/how-to/environments.md), then evaluate the policy with the matching observation/action contract.

Source: [Trossen plugin requirements and assets](https://github.com/openvinotoolkit/physicalai/blob/0f5b560bf832a99ef67f64430caa852ea759985a/plugins/robots/physicalai-trossen-plugin/README.md).
