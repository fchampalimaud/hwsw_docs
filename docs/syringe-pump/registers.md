---
sidebar_position: 3
title: Harp Syringe Pump Registers
sidebar_label: Device Registers
description: 'Registers of the Harp Syringe Pump. Step mode, protocols, limit switches, digital inputs and outputs, and events.'
---
# Harp Syringe Pump Registers

---

## Registers
The [Harp protocol](https://harp-tech.org/protocol/BinaryProtocol-8bit.html) relies on registers with specific functionalities and data types, and are essentially used to exchange information with the device.

The Harp Syringe Pump registers are declared in the device's [`device.yml`](https://github.com/harp-tech/device.syringepump/blob/main/device.yml) file.

These register names are used by the software and will be described here according to their functionality, for quick reference and easier understanding.

Some registers support multiple states, by using bit masks, where each bit represents a specific state. In contrast, group masks are typically used for configuration, allowing only one state to be active at a time.

:::note[bit mask]
A bit mask is a binary pattern used to manipulate specific bits within a value. It helps selectively enable, disable, or extract particular bits in the registers.
:::

---

## Motor driver
The `EnableMotorDriver` register switches the motor driver on (`Enabled`, 1) and off (`Disabled`, 0). The driver is off
after power-up, and it is switched on automatically by the first step. While the driver is off the motor has no holding
torque.

### Step mode
The `StepMode` register selects how far the motor moves on each step. Smaller steps give a finer volume resolution, and need
more steps for the same volume:

| Name        | Value | Steps for the same movement |
|-------------|-------|-----------------------------|
| `Full`      | 0     | 1x (default)                |
| `Half`      | 1     | 2x                          |
| `Quarter`   | 2     | 4x                          |
| `Eighth`    | 3     | 8x                          |
| `Sixteenth` | 4     | 16x                         |

---

## Protocol
A protocol is a sequence of steps that the device executes by itself, with a constant period. It is configured through the
following registers:

- `ProtocolStepCount`: number of steps (1 to 65535). The default is 15.
- `ProtocolPeriod`: period of each step, in **ms** (1 to 65535). The default is 10 ms.
- `ProtocolDirection`: direction of the movement, `Reverse` (0) or `Forward` (1, default).

The `EnableProtocol` register starts (`Enabled`, 1) and stops (`Disabled`, 0) the protocol. The first step happens one period
after the start.

The `Protocol` event reports the state of the execution: `Running` (1) when the protocol starts, and `Idle` (0) when it ends.

:::note[changing a running protocol]
The step count, the period and the direction are read when the protocol starts. New values are only used the next time it starts.
:::

---

## Single steps
- `Step`: writing `High` (1) moves the motor one step in the current direction. The pin returns to `Low` (0) by itself.
- `Direction`: sets the direction of the next steps, `Reverse` (0) or `Forward` (1). The protocols use `ProtocolDirection`
  instead, and restore the previous direction when they end.

Both registers also report their changes as events.

---

## Limit switches
The `ForwardSwitch` and `ReverseSwitch` events report the state of each limit switch: `High` (1) when it is pressed, and
`Low` (0) when it is released.

While a switch is pressed, the steps and protocols in its direction are ignored. If a protocol reaches a limit switch, it stops
before all the steps are executed. Use these events to detect it.

:::tip[no limit switches]
The inputs expect **normally closed** switches, so an input with nothing connected is read as a pressed switch. To use the board without
limit switches, connect the two pins of **SW_F** together, and the same for **SW_R**.
:::

---

## Digital IOs
One digital input and two digital outputs are available in the device.

### Digital input
The function of the digital input is configured through the `DI0Trigger` register:

| Name            | Value | Description                                                                                       |
|-----------------|-------|---------------------------------------------------------------------------------------------------|
| `None`          | 0     | Each transition is reported by the `DigitalInputState` event (default).                           |
| `Step`          | 1     | Each rising edge moves the motor one step.                                                        |
| `StartProtocol` | 2     | A rising edge starts the protocol, and a falling edge stops it.                                   |

:::warning[trigger duration]
With `StartProtocol`, the input must stay high until the protocol ends. A shorter pulse interrupts the protocol.
:::

### Digital outputs
The digital outputs are controlled through the `DigitalOutputSet` and `DigitalOutputClear` registers, using the following bit
mask:

| Name  | Hex mask | Binary mask |
|-------|----------|-------------|
| DO0   | 0x01     | 0b00000001  |
| DO1   | 0x02     | 0b00000010  |

- `DigitalOutputSet`: sets the output lines whose bits are set in the written mask.
- `DigitalOutputClear`: clears the output lines whose bits are set in the written mask.

Each output can instead mimic a signal of the device, configured through the `DO0Sync` and `DO1Sync` registers:

| Name          | Value | Available in | Description                                          |
|---------------|-------|--------------|------------------------------------------------------|
| `None`        | 0     | DO0, DO1     | The output is controlled by software (default).      |
| `SwitchState` | 1     | DO0          | High when a limit switch is pressed.                 |
| `Heartbeat`   | 1     | DO1          | Toggles every second.                                |
| `Step`        | 2     | DO1          | Follows the step pin of the motor driver.            |

---

## Events
The events published by the device are configured through the `EnableEvents` register, using the
bit mask below. Only the events whose bit is set are sent by the device. All events are enabled by default.

| Name          | Hex mask | Binary mask | Event               |
|---------------|----------|-------------|---------------------|
| Step          | 0x01     | 0b00000001  | `Step`              |
| Direction     | 0x02     | 0b00000010  | `Direction`         |
| ForwardSwitch | 0x04     | 0b00000100  | `ForwardSwitch`     |
| ReverseSwitch | 0x08     | 0b00001000  | `ReverseSwitch`     |
| DigitalInput  | 0x10     | 0b00010000  | `DigitalInputState` |
| Protocol      | 0x20     | 0b00100000  | `Protocol`          |

---

## Register summary
| Address | Register             | Access       | Type  | Description                                                    |
|---------|----------------------|--------------|-------|----------------------------------------------------------------|
| 32      | `EnableMotorDriver`  | Write        | U8    | Enables the motor driver.                                      |
| 33      | `EnableProtocol`     | Write        | U8    | Starts and stops the protocol.                                 |
| 34      | `Step`               | Write, Event | U8    | State of the step pin of the motor driver.                     |
| 35      | `Direction`          | Write, Event | U8    | State of the direction pin of the motor driver.                |
| 36      | `ForwardSwitch`      | Event        | U8    | State of the forward limit switch.                             |
| 37      | `ReverseSwitch`      | Event        | U8    | State of the reverse limit switch.                             |
| 38      | `DigitalInputState`  | Event        | U8    | State of the digital input.                                    |
| 39      | `DigitalOutputSet`   | Write        | U8    | Sets the specified digital output lines.                       |
| 40      | `DigitalOutputClear` | Write        | U8    | Clears the specified digital output lines.                     |
| 41      | `DO0Sync`            | Write        | U8    | Signal mimicked in the digital output 0.                       |
| 42      | `DO1Sync`            | Write        | U8    | Signal mimicked in the digital output 1.                       |
| 43      | `DI0Trigger`         | Write        | U8    | Function of the digital input 0.                               |
| 44      | `StepMode`           | Write        | U8    | Step mode of the motor.                                        |
| 45      | `ProtocolStepCount`  | Write        | U16   | Number of steps of the protocol [1:65535].                     |
| 47      | `ProtocolPeriod`     | Write        | U16   | Period of each step of the protocol [1:65535] ms.              |
| 52      | `EnableEvents`       | Write        | U8    | Specifies the active events in the device.                     |
| 54      | `Protocol`           | Event        | U8    | State of the protocol.                                         |
| 55      | `ProtocolDirection`  | Write        | U8    | Direction of the protocol.                                     |

:::note[private registers]
Addresses 46, 48 to 51 and 53 are declared as private in the `device.yml` file. They are meant for volume based protocols, calibration
and the board type, and have no effect on the movement of the motor in the current firmware.
:::
