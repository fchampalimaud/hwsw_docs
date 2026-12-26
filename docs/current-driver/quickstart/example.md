---
sidebar_position: 2
description: A first stimulation protocol with pulses and ramps
title: Harp Current Driver Example
sidebar_label: Example
---

# Harp Current Driver Example

---

The examples below list the register writes needed for common stimulation protocols. In Bonsai,
each write can be sent to the device with a `CreateMessage` operator (from `Bonsai.Harp`), using the
register address and type shown in the [register summary](../registers.md#register-summary), connected
to the `Device` operator.

## Constant current

Drive the LED connected to `LED0` with a constant current of **200 mA**:

| Step | Register         | Address | Type  | Value |
|------|------------------|---------|-------|-------|
| 1    | `Led0MaxCurrent` | 42      | Float | 250   |
| 2    | `LedEnable`      | 37      | U8    | 0x01  |
| 3    | `Led0Current`    | 40      | Float | 200   |

To turn the LED off, write `0` to `Led0Current`, or write `0x01` to `LedDisable` (address 38) to
switch off the driver while keeping the configured current.

## Pulse train

Drive the LED connected to `LED0` with a **20 Hz**, **10 %** duty cycle pulse train at **200 mA**:

| Step | Register             | Address | Type  | Value | Notes                                |
|------|----------------------|---------|-------|-------|--------------------------------------|
| 1    | `Led0MaxCurrent`     | 42      | Float | 250   | The default limit is 100 mA          |
| 2    | `LedEnable`          | 37      | U8    | 0x01  | The driver is off after power-up     |
| 3    | `PulseFrequencyLed0` | 49      | U8    | 20    | 20 Hz                                |
| 4    | `PulseDutyCycleLed0` | 47      | U8    | 10    | 10 % (5 ms on per 50 ms period)      |
| 5    | `PulseEnable`        | 46      | U8    | 0x01  | Select pulses in channel 0           |
| 6    | `Led0Current`        | 40      | Float | 200   | Start the pulse train at 200 mA      |

To stop the pulse train, write `0x00` to `PulseEnable` and then `0` to `Led0Current`.

:::warning[order of the writes]
The pulse registers are only applied on the next write of the current (or of the voltage) of the channel, so
`Led0Current` must be the last write. If `PulseEnable` is written after it, the LED stays on continuously.
:::

## Ramp

Ramp the LED connected to `LED0` up to **200 mA** over **2 s**, and back down to 0 mA over **500 ms**:

| Step | Register         | Address | Type  | Value | Notes                                      |
|------|------------------|---------|-------|-------|--------------------------------------------|
| 1    | `Led0MaxCurrent` | 42      | Float | 250   | The default limit is 100 mA                |
| 2    | `LedEnable`      | 37      | U8    | 0x01  | The driver is off after power-up           |
| 3    | `PulseEnable`    | 46      | U8    | 0x00  | Ramps only work with pulses disabled       |
| 4    | `RampConfig`     | 53      | U8    | 0x03  | `Led0Rise` and `Led0Fall`                  |
| 5    | `RampLed0`       | 51      | U16   | 2000  | 2000 ms                                    |
| 6    | `Led0Current`    | 40      | Float | 200   | Ramp up to 200 mA                          |
| 7    | `RampLed0`       | 51      | U16   | 500   | 500 ms                                     |
| 8    | `Led0Current`    | 40      | Float | 0     | Ramp down to 0 mA, after the ramp up ends  |
