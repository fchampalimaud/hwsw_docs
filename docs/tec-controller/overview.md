---
sidebar_position: 1
title: Harp TEC Controller
sidebar_label: Device Overview
description: 'Temperature controller for Peltier modules: architecture, operating modes, connectors and specifications.'
---
import useBaseUrl from '@docusaurus/useBaseUrl';

# Harp TEC Controller

---

## Introduction

The Harp TEC Controller is a [Harp Standard](https://harp-tech.org/) device developed at the Champalimaud Foundation. It regulates the
temperature of a **Peltier module** (a thermoelectric cooler, or TEC) by controlling the current that
drives it, heating or cooling as needed.

The device works with different Peltier modules and thermistors. The voltage and current limits of the
module, and the resistance curve of the thermistor, are configured by software.

As with every Harp device, all events are time-stamped by the device and synchronized with the
remaining Harp devices of the rig, so the temperature can be aligned with the other data of the
experiment.

<br />

<center>
<img
  width="480"
  alt="Harp TEC Controller in its enclosure"
  src={useBaseUrl('/img/devices/tec-controller/device.webp')}
/>
</center>

---

## Architecture

The device is built around a **bidirectional Peltier driver** (MAX1968), which can source current in both
directions through the module: one direction heats, the other cools. Around it, the board has:

- a **thermistor input**, that measures the temperature of the object being controlled;
- an **analog control loop**, that adjusts the current of the Peltier module to bring the measured
  temperature to the target;
- an **18-bit DAC**, that sets the control signals of the driver;
- a **12-bit ADC**, that reads the thermistor and the current of the Peltier module back to the
  microcontroller.

---

## Mode of Operation

The output is enabled and disabled through the [`EnableTec`](./registers.md#output-control) register. The
[`PidMode`](./registers.md#operating-mode) register selects who closes the temperature loop:

- **Analog mode:** the device closes the loop. It continuously monitors the temperature and adjusts the
  current to reach the setpoint written in [`TargetTemperature`](./registers.md#target-temperature).
- **Digital mode:** the user closes the loop. An external algorithm, running for example in Bonsai,
  writes the amount of heating or cooling in [`DigitalModeValue`](./registers.md#digital-mode-value),
  from -100 (cooling) to 100 (heating).

In both modes the measured temperature and the current of the Peltier module are available in the
[`ActualTemperature` and `PeltierCurrent`](./registers.md#measurements) registers, while the output is enabled.

:::warning[Peltier module limits]
Always configure the [voltage and current limits](./registers.md#peltier-module-limits) of the connected
Peltier module before enabling the output. The wrong limits can damage the module.
:::

---

## Key Features

- **Heating and Cooling:** bidirectional drive of a single Peltier module, up to 3 A in each direction
- **Two Control Modes:** closed loop in the device (analog), or in software (digital)
- **Compatible with Different Peltier Modules:** configurable maximum voltage and maximum positive and
  negative currents
- **Compatible with Different Thermistors:** custom resistance table, from -15 °C to 75 °C
- **Harp Time-stamping:** every event is time-stamped by the device and synchronized with the
  remaining Harp devices of the rig
- **Digital Outputs:** 2x digital outputs, controlled by software

---

## Connectivity

- **State LED [STATE]**: Green LED Harp status indicator
- **Peltier Module [TEC0, TEC1]:** 2 positions of the 4-way screw terminal
- **Thermistor [TH0, TH1]:** 2 positions of the same 4-way screw terminal
- **Digital IN/OUT [DI0, DI1, DO0, DO1, 5V, GND]:** 8-way screw terminal with 2x digital inputs, 2x digital
  outputs, 5 V and ground
- **Auxiliary Serial Port [VDD, TX, RX, GND]:** 4-way screw terminal, electrically isolated from the rest of the board
- **Clock Sync Input [CLKIN]:** 1x Stereo jack clock input
- **Computer Interface [USB]:** 1x USB Mini-B
- **Power Supply [12V]:** 1x barrel connector jack, 12 V DC

<br />

<center>
<img
  width="560"
  alt="Harp TEC Controller board, with the name of each connector"
  src={useBaseUrl('/img/devices/tec-controller/pcb.webp')}
/>
</center>

---

## Technical Specifications

| Parameter                    | Specification                              |
|------------------------------|--------------------------------------------|
| Channels                     | 1x Peltier module + 1x thermistor          |
| Target Temperature           | -15 to 75 °C                               |
| Maximum Peltier Current      | Configurable, up to 3 A in each direction  |
| Maximum Peltier Voltage      | Configurable, up to 4 V                    |
| Thermistor Table             | 91 values, one per °C from -15 to 75 °C    |
| Digital Inputs               | 2x                                         |
| Digital Outputs              | 2x (5 V)                                   |
| Computer Interface           | USB                                        |
| Power Supply                 | 12 V DC                                    |
