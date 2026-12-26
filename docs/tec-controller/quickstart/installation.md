---
sidebar_position: 1
description: Initial hardware and software setup description
title: Harp TEC Controller Installation
sidebar_label: Installation
---

# Harp TEC Controller Installation

---

## Hardware

### Step 1: Peltier Module and Thermistor Connection
1. Connect the two wires of the Peltier module to the **TEC0** and **TEC1** screw terminals.
2. Connect the two wires of the thermistor to the **TH0** and **TH1** screw terminals. A thermistor has no
   polarity.
3. Place the thermistor in good thermal contact with the object whose temperature is controlled.

:::warning[polarity of the Peltier module]
Swapping the wires of the Peltier module swaps heating and cooling. In the analog mode, the temperature
then moves away from the target instead of reaching it. Do the first test with low
[current limits](../registers.md#peltier-module-limits), and if the temperature moves in the wrong
direction, disable the output and swap the two wires.
:::

:::warning[heat dissipation]
The side of the Peltier module opposite to the controlled object must be coupled to a heat sink. Without it
the module can overheat.
:::

### Step 2: Clock Synchronization
1. If using a Harp clock synchronizer board, connect the corresponding audio cable to the
   **clock sync (CLKIN)** input.

### Step 3: Power Connection
1. Plug a **12 V DC power adapter** into the barrel connector.

:::warning[supply voltage]
The device only accepts 12 V.
:::

### Step 4: USB connection
1. Connect the **USB cable** to the USB port and to your computer.
2. The green LED must start blinking.

---

## Software

### Bonsai

Bonsai is an open-source visual language for reactive programming. It's lightweight, easy to use and
has a great interoperability with the Harp ecosystem (including the Harp TEC Controller).

#### Bonsai Installation

Before being able to control the Harp TEC Controller through Bonsai, follow the installation steps
for Bonsai and for the necessary packages:
1. Download and install the [Bonsai Installer](https://bonsai-rx.org/docs/articles/installation.html).
2. Install the necessary packages:
    1. Open Bonsai.
    2. Click on `Manage Packages`.
    3. Select `All` in _Package source_.
    4. Search and install the following packages:
        - Bonsai - Starter Pack (ID: Bonsai.StarterPack)
        - Bonsai - Harp Library (ID: Bonsai.Harp)
        - Bonsai - Harp Design Library (ID: Bonsai.Harp.Design)

:::warning[warning]

For the time being, Bonsai is only available for Windows.

:::

:::note[device interface package]
The device repository, with the design files and the dedicated `Harp.TecController` interface package for
Bonsai, is not public yet. Until then, write to
[hardware@research.fchampalimaud.org](mailto:hardware@research.fchampalimaud.org) to request them. The
device registers can also be accessed by address, with the generic operators of the `Bonsai.Harp` package, as
shown in the [Example](./example.md) section.
:::
