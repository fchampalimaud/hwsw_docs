---
sidebar_position: 1
description: Initial hardware and software setup description
title: Harp Fish Feeder Installation
sidebar_label: Installation
---

# Harp Fish Feeder Installation

---

## Hardware

### Step 1: Mounting
1. Loosen the **locking knob**.
2. Place the feeder over the wall of the tank, with the **delivery tube** on the inside. The wall must fit in the 10.9 mm slot of the
   feeder.
3. Tighten the locking knob until the feeder does not move.
4. Check that the end of the delivery tube is above the water. A wet tube can block the pellets.

:::warning[electronics near water]
Mount the feeder firmly before connecting the power, and keep the connectors and cables dry.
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

### Step 5: Loading the Pellets
1. Press the **home** button and wait for the disk to stop.
2. Slide the transparent lid open.
3. Place one pellet in each slot. Leave the home position, marked with a triangle, over the delivery opening.
4. Close the lid.

:::tip[pellet size]
Use pellets that fall freely through the slots and the delivery tube. Test a few deliveries before the experiment.
:::

---

## Software

### Bonsai

Bonsai is an open-source visual language for reactive programming. It's lightweight, easy to use and
has a great interoperability with the Harp ecosystem (including the Harp Fish Feeder).

#### Bonsai Installation

The feeder uses the interface package of the [Harp Syringe Pump](../../syringe-pump/overview.md). Before being able to control it
through Bonsai, follow the installation steps for Bonsai and for the necessary packages:
1. Download and install the [Bonsai Installer](https://bonsai-rx.org/docs/articles/installation.html).
2. Install the necessary packages:
    1. Open Bonsai.
    2. Click on `Manage Packages`.
    3. Select `All` in _Package source_.
    4. Search and install the following packages:
        - Harp.SyringePump (ID: Harp.SyringePump)
        - Bonsai - Starter Pack (ID: Bonsai.StarterPack)
        - Bonsai - Harp Design Library (ID: Bonsai.Harp.Design)

:::warning[warning]

For the time being, Bonsai is only available for Windows.

:::

:::warning[firmware]
The feeder and the [Harp Syringe Pump](../../syringe-pump/overview.md) have the same device identifier, so the software cannot tell them
apart. Do not install the syringe pump firmware in a feeder.
:::
