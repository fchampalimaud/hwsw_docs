---
sidebar_position: 1
title: Harp Syringe Pump
sidebar_label: Device Overview
description: 'Stepper motor syringe pump for small and reproducible volumes: architecture, mode of operation, connectors and specifications.'
---
import useBaseUrl from '@docusaurus/useBaseUrl';

# Harp Syringe Pump

---

## Introduction

The Harp Syringe Pump is a [Harp Standard](https://harp-tech.org/) device developed at the Champalimaud Foundation. It delivers
small and reproducible volumes of liquid by moving the plunger of a syringe with a **stepper motor**.

Its main application is the delivery of liquid rewards in behavior experiments. The system, its assembly and
its benchmarks are described in
[Cruz *et al.*, bioRxiv (2024)](https://doi.org/10.1101/2024.04.27.590287).

As with every Harp device, all events are time-stamped by the device and synchronized with the
remaining Harp devices of the rig. Each step of the motor can be reported as an event.

<br />

<center>
<img
  className="imageFrame"
  width="680"
  alt="Assembled Harp Syringe Pump, with a syringe on the left and the stepper motor on the right"
  src={useBaseUrl('/img/devices/syringe-pump/device.webp')}
/>
</center>

---

## Architecture

The device is composed of an **electronic board** and a **mechanical assembly**:

- The **board** has a microcontroller, an on-board stepper motor driver with microstepping, two limit switch
  inputs, two push buttons, and digital inputs and outputs.
- The **assembly** is made of laser cut acrylic and 3D printed parts. A NEMA 17 stepper motor turns an M5
  threaded rod, which moves the block that pushes or pulls the plunger. A limit switch at each end stops the
  movement before the block reaches the end of its travel.

There are 3D printed syringe holders for 5 mL and 10 mL Hamilton syringes, and a locker plate for 6 mL plastic
syringes.

The board does not depend on this assembly. It can also be used as a **general stepper motor driver**, with
other motors and mechanical designs.

The design files, firmware, interface and assembly instructions are available in the
[device repository](https://github.com/harp-tech/device.syringepump).

---

## Mode of Operation

The motor can be moved in four ways:

- **Protocol:** the main mode. The user configures the [number of steps, the period and the direction](./registers.md#protocol),
  and the device executes the whole movement by itself when the protocol starts. A protocol can be started by
  software, or by the digital input.
- **Single steps:** each write to the [`Step`](./registers.md#single-steps) register, or each pulse in the digital
  input, moves the motor one step.
- **Buttons:** the [push buttons](#push-buttons) of the board move the plunger by hand, for example to load the syringe.
- **External control:** an external controller drives the motor driver directly, through the
  [low-level interface](#low-level-interface).

The forward direction pushes the plunger and delivers liquid. The reverse direction pulls it. When a limit switch
is pressed, the movement in that direction stops and only the opposite direction is allowed.

### Push buttons

| Button        | Short press         | Long press (more than 0.5 s)     |
|---------------|---------------------|----------------------------------|
| Push (green)  | One step forward    | Moves forward until released     |
| Pull (red)    | One step in reverse | Moves in reverse until released  |

---

## Key Features

- **Protocols Executed by the Device:** up to 65535 steps, with a step period of 1 ms or more
- **Microstepping:** full, half, quarter, eighth and sixteenth step modes
- **Limit Switches:** two inputs that stop the motor at each end of the travel
- **Hardware Triggers:** the digital input can trigger a single step or a protocol
- **Low-level Interface:** direct access to the motor driver, from any controller with digital outputs
- **Harp Time-stamping:** every event is time-stamped by the device and synchronized with the
  remaining Harp devices of the rig

---

## Connectivity

- **State LED [STATE]**: Green LED Harp status indicator
- **Motor [1B, 1A, 2A, 2B]:** 4-way screw terminal for a bipolar stepper motor
- **Limit Switches [SW_F, SW_R]:** 2x screw terminals, for the forward and the reverse limit switches
- **Digital IN/OUT [DO0, DO1, GND, DI0]:** pluggable terminal with 2x digital outputs and 1x digital input
- **Low-level Interface [STEP, DIR, GND, MS1, MS2, MS3, !EN, GND]:** pluggable terminal with the inputs of the motor driver
- **Output Voltage Jumper [3V - 5V]:** selects the voltage of the digital outputs, 3.3 V or 5 V
- **Clock Sync Input [CLKIN]:** 1x Stereo jack clock input
- **Computer Interface [USB]:** 1x USB Mini-B
- **Power Supply [12V]:** 1x barrel connector jack, 12 V DC

<br />

<center>
<img
  width="620"
  alt="Harp Syringe Pump board"
  src={useBaseUrl('/img/devices/syringe-pump/pcb.webp')}
/>
</center>

### Low-level interface

When the **!EN** input is pulled low, the microcontroller releases the motor driver and the external controller takes
over: **STEP** moves the motor, **DIR** selects the direction, and **MS1**, **MS2** and **MS3** select the step mode:

| Step mode | MS1  | MS2  | MS3  |
|-----------|------|------|------|
| Full      | Low  | Low  | Low  |
| Half      | High | Low  | Low  |
| Quarter   | Low  | High | Low  |
| Eighth    | High | High | Low  |
| Sixteenth | High | High | High |

---

## Technical Specifications

| Parameter               | Specification                                         |
|-------------------------|-------------------------------------------------------|
| Motor                   | 1x bipolar stepper motor (NEMA 17 in the assembly)    |
| Step Modes              | Full, 1/2, 1/4, 1/8, 1/16                             |
| Steps per Protocol      | 1–65535                                               |
| Step Period             | 1–65535 ms                                            |
| Limit Switches          | 2x, normally closed                                   |
| Digital Inputs          | 1x                                                    |
| Digital Outputs         | 2x (3.3 V or 5 V, selected with a jumper)             |
| Computer Interface      | USB                                                   |
| Power Supply            | 12 V DC                                               |
| Board Dimensions        | 100 x 48 mm                                           |
