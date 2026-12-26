---
sidebar_position: 2
description: A first pellet delivery
title: Harp Fish Feeder Example
sidebar_label: Example
---

# Harp Fish Feeder Example

---

The examples below list the register writes needed for common uses of the device. In Bonsai,
each write can be sent to the device with a `CreateMessage` operator (from `Harp.SyringePump`), connected
to the `Device` operator.

## Deliver one pellet

Turn the disk by one slot, in 1/16 step mode:

| Step | Register            | Address | Type | Value | Notes                                                  |
|------|---------------------|---------|------|-------|--------------------------------------------------------|
| 1    | `StepMode`          | 44      | U8   | 4     | `Sixteenth`                                            |
| 2    | `ProtocolDirection` | 55      | U8   | 0     | Same direction as the right arrow button               |
| 3    | `ProtocolStepCount` | 45      | U16  | 80    | [One slot](../registers.md#steps-per-slot)             |
| 4    | `ProtocolPeriod`    | 47      | U16  | 10    | 10 ms per step, so each delivery takes 0.8 s           |
| 5    | `EnableProtocol`    | 33      | U8   | 1     | Start the delivery                                     |

The configuration is only needed once. After that, repeat step 5 for each pellet. The `Protocol` event reports when the delivery starts
(`Running`) and ends (`Idle`).

## Deliver pellets periodically

To deliver one pellet every 30 seconds, connect a `Timer` operator with a period of 30 s to the `CreateMessage` operator of step 5, and that one to the
`Device` operator.

## Complete experiment

The Bonsai workflows of the experiments with goldfish published with the GoFish platform are available in the
[GoFish repository](https://github.com/PTMonteiro/GoFish_Ajuwon_etal_2022). They include video tracking, stimuli presentation and
closed-loop control of two feeders.
