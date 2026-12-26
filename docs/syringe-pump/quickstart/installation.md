---
sidebar_position: 1
description: Initial hardware and software setup description
title: Harp Syringe Pump Installation
sidebar_label: Installation
---

# Harp Syringe Pump Installation

---

## Hardware

### Step 1: Mechanical Assembly
1. Assemble the pump with the
   [assembly instructions](https://github.com/harp-tech/device.syringepump/blob/main/Hardware/Mechanical/Assembly_Instructions.pdf)
   and the
   [exploded view](https://github.com/harp-tech/device.syringepump/blob/main/Hardware/Mechanical/SHPSP_Frame_PC_V1_HAMILTON_SYR_10ml_exploded_descritive_view.pdf).
   If you received an assembled pump, go to Step 3.

### Step 2: Motor and Limit Switches Connection
1. Connect the motor to the **1B**, **1A**, **2A** and **2B** screw terminals. The motor used in the assembly has 8 wires, connected
   in pairs (bipolar parallel):

   | Terminal | Wires                     |
   |----------|---------------------------|
   | 1B       | Red + white/yellow        |
   | 1A       | Red/yellow + white        |
   | 2A       | Orange + white/black      |
   | 2B       | Orange/black + white      |

2. Connect the forward limit switch to **SW_F** and the reverse limit switch to **SW_R**.

:::warning[motor connection]
Never connect or disconnect the motor while the device is powered. This can damage the motor driver.
:::

### Step 3: Clock Synchronization
1. If using a Harp clock synchronizer board, connect the corresponding audio cable to the
   **clock sync (CLKIN)** input.

### Step 4: Power Connection
1. Plug a **12 V DC power adapter** into the barrel connector.

:::warning[supply voltage]
The device only accepts 12 V.
:::

### Step 5: USB connection
1. Connect the **USB cable** to the USB port and to your computer.
2. The green LED must start blinking.

### Step 6: Syringe
1. Use the **push** and **pull** [buttons](../overview.md#push-buttons) to move the block to the position of the plunger.
2. Place the filled syringe in the holder, and lock the body and the plunger with the thumb nuts.
3. Hold the push button until liquid comes out of the tube, to remove the air from the system.

---

## Software

### Bonsai

Bonsai is an open-source visual language for reactive programming. It's lightweight, easy to use and
has a great interoperability with the Harp ecosystem (including the Harp Syringe Pump).

#### Bonsai Installation

Before being able to control the Harp Syringe Pump through Bonsai, follow the installation steps
for Bonsai and for the necessary packages:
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

### Graphical User Interface (GUI)

A dedicated application is available to configure the device, start protocols and save the configuration in the device, without
Bonsai. Download it from the [releases page](https://github.com/harp-tech/device.syringepump/releases) of the device repository.
There are versions for Windows, Linux and macOS.

:::note[Linux]
On Linux, your user must have access to the serial port. On Ubuntu and Fedora, add it to the `dialout` group:

```sh
sudo usermod -a -G dialout <USERNAME>
```
:::
