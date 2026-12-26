---
sidebar_position: 2
description: A first temperature control, in the analog and digital modes
title: Harp TEC Controller Example
sidebar_label: Example
---

# Harp TEC Controller Example

---

The examples below list the register writes needed for common uses of the device. In Bonsai, each
write can be sent to the device with a `CreateMessage` operator, using the register address and type shown in
the [register summary](../registers.md#register-summary), connected to the `Device` operator.

## Configure the Peltier module

Do this once, before enabling the output. The values below are only an example. Use the ones in the
datasheet of the connected Peltier module:

| Step | Register          | Address | Type  | Value | Notes                            |
|------|-------------------|---------|-------|-------|----------------------------------|
| 1    | `VtecMaxValue`    | 51      | Float | 2.5   | Maximum voltage, in V            |
| 2    | `ItecMaxPosValue` | 49      | Float | 1     | Maximum positive current, in A   |
| 3    | `ItecMaxNegValue` | 50      | Float | 1     | Maximum negative current, in A   |

If the thermistor does not match the built-in table, also write its resistance values. See
[Thermistor table](../registers.md#thermistor-table).

## Keep a target temperature

Keep the temperature at **15 °C**, with the loop closed by the device:

| Step | Register            | Address | Type  | Value | Notes                  |
|------|---------------------|---------|-------|-------|------------------------|
| 1    | `PidMode`           | 48      | U8    | 0     | `Analog` mode          |
| 2    | `EnableTec`         | 32      | U8    | 1     | Enable the output      |
| 3    | `TargetTemperature` | 42      | Float | 15    | 15 °C                  |

:::warning[target after enabling]
Enabling the output always resets the target to **25 °C**. Write `TargetTemperature` after `EnableTec`, every time the
output is enabled.
:::

The target can be changed at any time with a new write to `TargetTemperature`. To stop, write `0` to
`EnableTec`.

## Control the current from software

Cool at **half** of the control range, with the loop closed by your own algorithm:

| Step | Register           | Address | Type  | Value | Notes                                |
|------|--------------------|---------|-------|-------|--------------------------------------|
| 1    | `EnableTec`        | 32      | U8    | 1     | Enable the output                    |
| 2    | `PidMode`          | 48      | U8    | 1     | `Digital` mode, starts from neutral  |
| 3    | `DigitalModeValue` | 43      | Float | -50   | Negative values cool, positive heat  |

:::warning[order of the writes]
Follow this order. If the output is enabled when the device is already in the `Digital` mode, it starts by heating at about
half of the control range. `DigitalModeValue` is ignored in the `Analog` mode.
:::

Repeat step 3 with a new value on each iteration of the algorithm.

## Monitor the temperature

To read the temperature once per second, connect a `Timer` operator with a period of 1 s to a
`CreateMessage` operator with the following configuration, and that one to the `Device` operator:

| Message type | Register            | Address | Type  |
|--------------|---------------------|---------|-------|
| `Read`       | `ActualTemperature` | 35      | Float |

The device replies to each read with a time-stamped message with the temperature, in °C. The value is only updated while the output
is enabled, every 0.5 s.
