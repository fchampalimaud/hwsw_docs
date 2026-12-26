---
sidebar_position: 3
title: Harp Fish Feeder Registers
sidebar_label: Device Registers
description: 'Registers of the Harp Fish Feeder. Pellet deliveries, steps per slot and digital inputs and outputs.'
---
# Harp Fish Feeder Registers

---

## Registers
The [Harp protocol](https://harp-tech.org/protocol/BinaryProtocol-8bit.html) relies on registers with specific functionalities and data types, and are essentially used to exchange information with the device.

The Harp Fish Feeder has the **same registers, addresses and device identifier** (`WhoAmI` 1296) as the
[Harp Syringe Pump](../syringe-pump/registers.md), so it uses the same software interface, the `Harp.SyringePump` package. This page
describes the registers needed to control the feeder.

---

## Protocol
Each delivery is a protocol, i.e. a sequence of motor steps that the device executes by itself. It is configured through the following
registers:

- `ProtocolStepCount`: number of steps (1 to 65535). The default is 15.
- `ProtocolPeriod`: period of each step, in **ms** (1 to 65535). The default is 10 ms.
- `ProtocolDirection`: direction of the movement. `Reverse` (0) is the direction of the right arrow button, and the default. `Forward` (1)
  is the direction of the left arrow button.

The `EnableProtocol` register starts (`Enabled`, 1) and stops (`Disabled`, 0) the delivery. The `Protocol` event reports when it starts,
`Running` (1), and when it ends, `Idle` (0).

### Steps per slot
The number of steps that turns the disk by one slot depends on the [step mode](../syringe-pump/registers.md#step-mode). The slots are 9° apart, and
the motor turns 1.8° in each full step:

| Step mode           | Steps per slot |
|---------------------|----------------|
| `Full` (default)    | 5              |
| `Half`              | 10             |
| `Quarter`           | 20             |
| `Eighth`            | 40             |
| `Sixteenth`         | 80             |

:::tip[check the first deliveries]
Test the configuration without pellets first, and check that each delivery moves the disk by exactly one slot.
:::

---

## Digital IOs

### Digital input
The function of the digital input is configured through the `DI0Trigger` register:

| Name            | Value | Description                                                                                       |
|-----------------|-------|---------------------------------------------------------------------------------------------------|
| `None`          | 0     | Each transition is reported by the `DigitalInputState` event (default).                           |
| `Step`          | 1     | Each rising edge moves the motor one step.                                                        |
| `StartProtocol` | 2     | A rising edge starts the delivery, and a falling edge stops it.                                   |

:::warning[trigger duration]
With `StartProtocol`, the input must stay high until the delivery ends. A shorter pulse interrupts the movement, and the disk stops between two
slots.
:::

### Digital outputs
The two digital outputs work as in the [Syringe Pump](../syringe-pump/registers.md#digital-outputs).

---

## Register summary
| Address | Register             | Access       | Type  | Description                                                    |
|---------|----------------------|--------------|-------|----------------------------------------------------------------|
| 32      | `EnableMotorDriver`  | Write        | U8    | Enables the motor driver.                                      |
| 33      | `EnableProtocol`     | Write        | U8    | Starts and stops a delivery.                                   |
| 34      | `Step`               | Write, Event | U8    | State of the step pin of the motor driver.                     |
| 35      | `Direction`          | Write, Event | U8    | State of the direction pin of the motor driver.                |
| 36      | `ForwardSwitch`      | Event        | U8    | State of the SW_F input.                                       |
| 37      | `ReverseSwitch`      | Event        | U8    | State of the SW_R input.                                       |
| 38      | `DigitalInputState`  | Event        | U8    | State of the digital input.                                    |
| 39      | `DigitalOutputSet`   | Write        | U8    | Sets the specified digital output lines.                       |
| 40      | `DigitalOutputClear` | Write        | U8    | Clears the specified digital output lines.                     |
| 41      | `DO0Sync`            | Write        | U8    | Signal mimicked in the digital output 0.                       |
| 42      | `DO1Sync`            | Write        | U8    | Signal mimicked in the digital output 1.                       |
| 43      | `DI0Trigger`         | Write        | U8    | Function of the digital input 0.                               |
| 44      | `StepMode`           | Write        | U8    | Step mode of the motor.                                        |
| 45      | `ProtocolStepCount`  | Write        | U16   | Number of steps of each delivery [1:65535].                    |
| 47      | `ProtocolPeriod`     | Write        | U16   | Period of each step of the delivery [1:65535] ms.              |
| 52      | `EnableEvents`       | Write        | U8    | Specifies the active events in the device.                     |
| 54      | `Protocol`           | Event        | U8    | State of the delivery.                                         |
| 55      | `ProtocolDirection`  | Write        | U8    | Direction of the delivery.                                     |
