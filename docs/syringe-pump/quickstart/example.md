---
sidebar_position: 2
description: A first delivery, and how to calibrate the volume
title: Harp Syringe Pump Example
sidebar_label: Example
---

# Harp Syringe Pump Example

---

The examples below list the register writes needed for common uses of the device. In Bonsai,
each write can be sent to the device with a `CreateMessage` operator (from `Harp.SyringePump`), connected
to the `Device` operator.

## Deliver a reward

Configure a protocol of **20 steps**, with a period of **5 ms**, and execute it:

| Step | Register            | Address | Type | Value | Notes                       |
|------|---------------------|---------|------|-------|-----------------------------|
| 1    | `StepMode`          | 44      | U8   | 0     | `Full`                      |
| 2    | `ProtocolDirection` | 55      | U8   | 1     | `Forward`                   |
| 3    | `ProtocolStepCount` | 45      | U16  | 20    | 20 steps                    |
| 4    | `ProtocolPeriod`    | 47      | U16  | 5     | 5 ms per step               |
| 5    | `EnableProtocol`    | 33      | U8   | 1     | Start the delivery          |

The configuration is only needed once. After that, repeat step 5 for each reward. The `Protocol` event reports when the delivery
starts (`Running`) and ends (`Idle`).

## Trigger the delivery with a digital input

Start the same protocol from another device of the rig, connected to **DI0**:

| Step | Register     | Address | Type | Value | Notes                                          |
|------|--------------|---------|------|-------|------------------------------------------------|
| 1    | `DI0Trigger` | 43      | U8   | 2     | `StartProtocol`                                |

The protocol starts when **DI0** goes high. Keep it high for the whole delivery, as a falling edge stops the protocol. In this example,
the pulse must be longer than 21 periods of 5 ms, i.e. 105 ms.

## Calibrate the volume

The device counts steps, not volume. The volume of each step depends on the diameter of the syringe and on the step mode, so measure it
for your setup:

1. Configure the protocol with the step mode, the number of steps and the period that you will use in the experiment.
2. Deliver the protocol a large number of times (e.g. 100) to a small container.
3. Weigh the liquid. For water, 1 mg corresponds to 1 µL.
4. Calculate the volume of each step:

```
volume per step [µL] = weight [mg] / (number of deliveries x steps per delivery)
```

The number of steps for a given reward is then the wanted volume divided by the volume per step. Repeat the calibration if you change the syringe
or the step mode.
