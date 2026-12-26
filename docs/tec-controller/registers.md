---
sidebar_position: 2
title: Harp TEC Controller Registers
sidebar_label: Device Registers
description: 'Registers of the Harp TEC Controller. Operating modes, measurements, Peltier module limits, thermistor table and events.'
---
# Harp TEC Controller Registers

---

## Registers
The [Harp protocol](https://harp-tech.org/protocol/BinaryProtocol-8bit.html) relies on registers with specific functionalities and data types, and are essentially used to exchange information with the device.

The register names below are the ones used by the software. They are described here according to their functionality, for quick reference and easier understanding.

Some registers support multiple states, by using bit masks, where each bit represents a specific state. In contrast, group masks are typically used for configuration, allowing only one state to be active at a time.

:::note[bit mask]
A bit mask is a binary pattern used to manipulate specific bits within a value. It helps selectively enable, disable, or extract particular bits in the registers.
:::

---

## Output control
The `EnableTec` register switches the drive of the Peltier module on and off:

| Value      | Hex  |
|------------|------|
| `Disabled` | 0x00 |
| `Enabled`  | 0x01 |

Configure the [Peltier module limits](#peltier-module-limits) before enabling the output.

:::warning[target after enabling]
Each time the output is enabled, the target goes back to **25 °C**, whatever the value written before in `TargetTemperature`. Write
`TargetTemperature` again after `EnableTec`.
:::

---

## Operating mode
The `PidMode` register selects how the temperature is controlled:

| Name      | Value | Description                                                                             |
|-----------|-------|-----------------------------------------------------------------------------------------|
| `Analog`  | 0     | The device adjusts the current to reach the [target temperature](#target-temperature).  |
| `Digital` | 1     | The current follows the [digital mode value](#digital-mode-value) written by the user.  |

### Target temperature
In the `Analog` mode, the device brings the temperature to the value of the `TargetTemperature`
register, in **°C**. The accepted range is **-15 to 75 °C**.

### Digital mode value
In the `Digital` mode, an external algorithm controls the Peltier module through the `DigitalModeValue`
register:

| Value          | Effect  |
|----------------|---------|
| -100 to \< 0   | Cool    |
| 0              | Neutral |
| \> 0 to 100    | Heat    |

The register is only accepted in the `Digital` mode, and is ignored in the `Analog` mode. Writing `Digital` to `PidMode` sets the output
to neutral, so enable the output first and select the `Digital` mode after. Enabling the output when the `Digital` mode is already
selected starts it by heating, at about half of the control range.

---

## Measurements
The following registers report the state of the temperature control:

- `ActualTemperature`: temperature measured by the thermistor, in **°C**.
- `PeltierCurrent`: current of the Peltier module, in **A**.
- `ThermistorValue`: raw ADC value of the thermistor.
- `ItecValue`: raw ADC value of the current of the Peltier module.

The values are updated every **0.5 s**, and only while the output is enabled. `ActualTemperature` and
`ThermistorValue` also need the `ThermValue` [event](#events) to be enabled, and `PeltierCurrent` and `ItecValue` need the `ItecValue` event.

:::tip[reading the temperature]
`ActualTemperature` is not sent as an event, so it has to be read with a `Read` message. To follow the temperature at a fixed rate, read
it periodically. See the [Example](./quickstart/example.md#monitor-the-temperature) section.
:::

---

## Peltier module limits
These registers adapt the device to the connected Peltier module. The values are in the datasheet of the
module.

- `VtecMaxValue`: maximum voltage of the Peltier module, in **V** (0 to 4).
- `ItecMaxPosValue`: maximum positive current, in **A** (0 to 3).
- `ItecMaxNegValue`: maximum negative current, in **A** (0 to 3). Write it as an absolute value, i.e. a
  positive number.

---

## Thermistor table
The device converts the resistance of the thermistor to a temperature with a table. If the connected
thermistor does not match the built-in table, a custom one can be used:

- `TableArray`: array of **91 unsigned 16 bit values** with the resistance of the thermistor, in **Ω**. There is
  one value for each °C, from **-15 °C** to **75 °C**: the first value is the resistance at -15 °C, and the value at
  position `n` (starting from 0) is the resistance at `n - 15` °C.
- `EnTableArray`: selects the table in use.

| Value      | Hex  | Description                                |
|------------|------|--------------------------------------------|
| `Disabled` | 0x00 | Use the built-in table.                    |
| `Enabled`  | 0x01 | Use the values written in `TableArray`.    |

:::note[resistance range]
Each value has 16 bits, so the largest resistance that can be written is 65535 Ω.
:::

---

## Digital IOs
Two digital inputs and two digital outputs are available in the device.

:::warning[not available in firmware 1.1]
In firmware 1.1 the digital inputs have no effect: `DigitalInputState` is not updated, and `StartRisingStopFall` does not start or stop
the output. `MimicEnableTec` does not work either. Keep `DO0Sync` and `DO1Sync` in `None`, and use the digital outputs only by software.
:::

### Digital inputs
The state of the digital inputs is reported by the `DigitalInputState` event. The register uses the
following bit mask:

| Name  | Hex mask | Binary mask |
|-------|----------|-------------|
| DI0   | 0x01     | 0b00000001  |
| DI1   | 0x02     | 0b00000010  |

The function of each input is configured through the `DI0Trigger` and `DI1Trigger` registers:

| Name                  | Value | Available in | Description                                                          |
|-----------------------|-------|--------------|----------------------------------------------------------------------|
| `Sync`                | 0     | DI0, DI1     | The input is only used as a digital input.                           |
| `StartRisingStopFall` | 1     | DI0          | The output starts on a rising edge and stops on a falling edge.      |

### Digital outputs
The digital outputs can be controlled through the registers `OutputSet`, `OutputClear`,
`OutputToggle` and `OutputState`, using the following bit mask:

| Name  | Hex mask | Binary mask |
|-------|----------|-------------|
| DO0   | 0x01     | 0b00000001  |
| DO1   | 0x02     | 0b00000010  |

- `OutputSet`: sets the output lines whose bits are set in the written mask.
- `OutputClear`: clears the output lines whose bits are set in the written mask.
- `OutputToggle`: toggles the output lines whose bits are set in the written mask.
- `OutputState`: writes the state of **all** output lines at once.

Each output can instead report the state of the device, configured through the `DO0Sync` and `DO1Sync`
registers:

| Name             | Value | Description                                      |
|------------------|-------|--------------------------------------------------|
| `None`           | 0     | The output is controlled by software.            |
| `MimicEnableTec` | 1     | The output follows the state of `EnableTec`.     |

---

## Events
The events published by the device are configured through the `EnableEvents` register, using the
bit mask below. Only the events whose bit is set are sent by the device.

| Name       | Hex mask | Binary mask | Event                                     |
|------------|----------|-------------|-------------------------------------------|
| DIs        | 0x01     | 0b00000001  | `DigitalInputState` (not in firmware 1.1) |
| ThermValue | 0x02     | 0b00000010  | `ThermistorValue`                         |
| ItecValue  | 0x04     | 0b00000100  | `ItecValue` and `PeltierCurrent`          |

---

## Register summary
| Address | Register                | Access | Type       | Description                                                        |
|---------|-------------------------|--------|------------|--------------------------------------------------------------------|
| 32      | `EnableTec`             | Write  | U8         | Enables the output.                                                |
| 33      | `DigitalInputState`     | Event  | U8         | State of the digital inputs.                                       |
| 34      | `ThermistorValue`       | Event  | U16        | Raw ADC value of the thermistor.                                   |
| 35      | `ActualTemperature`     | Read   | Float      | Measured temperature, in °C.                                       |
| 36      | `PeltierCurrent`        | Event  | Float      | Current of the Peltier module, in A.                               |
| 37      | `ItecValue`             | Event  | U16        | Raw ADC value of the Peltier module current.                       |
| 38      | `OutputSet`             | Write  | U8         | Sets the specified digital output lines.                           |
| 39      | `OutputClear`           | Write  | U8         | Clears the specified digital output lines.                         |
| 40      | `OutputToggle`          | Write  | U8         | Toggles the specified digital output lines.                        |
| 41      | `OutputState`           | Write  | U8         | Writes the state of all digital output lines.                      |
| 42      | `TargetTemperature`     | Write  | Float      | Target temperature in the `Analog` mode [-15:75] °C.               |
| 43      | `DigitalModeValue`      | Write  | Float      | Control signal in the `Digital` mode [-100:100].                   |
| 44      | `DO0Sync`               | Write  | U8         | Configuration of the digital output 0.                             |
| 45      | `DO1Sync`               | Write  | U8         | Configuration of the digital output 1.                             |
| 46      | `DI0Trigger`            | Write  | U8         | Configuration of the digital input 0.                              |
| 47      | `DI1Trigger`            | Write  | U8         | Configuration of the digital input 1.                              |
| 48      | `PidMode`               | Write  | U8         | Operating mode.                                                    |
| 49      | `ItecMaxPosValue`       | Write  | Float      | Maximum positive current [0:3] A.                                  |
| 50      | `ItecMaxNegValue`       | Write  | Float      | Maximum negative current, as an absolute value [0:3] A.            |
| 51      | `VtecMaxValue`          | Write  | Float      | Maximum voltage [0:4] V.                                           |
| 52–57   | `Reserved0`–`Reserved5` | Read   | U8         | Reserved.                                                          |
| 58      | `TableArray`            | Write  | U16 [91]   | Resistance of the thermistor from -15 °C to 75 °C, in Ω.           |
| 59      | `EnTableArray`          | Write  | U8         | Enables the custom thermistor table.                               |
| 60      | `EnableEvents`          | Write  | U8         | Specifies the active events in the device.                         |
