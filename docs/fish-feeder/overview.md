---
sidebar_position: 1
title: Harp Fish Feeder
sidebar_label: Device Overview
description: 'Automatic pellet dispenser for behavior experiments with fish: architecture, mode of operation, connectors and specifications.'
---
import useBaseUrl from '@docusaurus/useBaseUrl';

# Harp Fish Feeder

---

## Introduction

The Harp Fish Feeder is a [Harp Standard](https://harp-tech.org/) device developed at the Champalimaud Foundation. It is an
automatic **pellet dispenser** that clamps to the wall of a fish tank and drops food pellets in the water, one slot at a time.

It was developed for behavior experiments with goldfish, and it is part of **GoFish**, an open-source platform for closed-loop
experiments in aquatic species, described in
[Ajuwon *et al.*, Behavior Research Methods 56:318–329 (2024)](https://doi.org/10.3758/s13428-022-02049-2).

As with every Harp device, all events are time-stamped by the device and synchronized with the
remaining Harp devices of the rig, so each delivery can be aligned with the video and the other data of the experiment.

<br />

<center>
<img
  width="440"
  alt="Harp Fish Feeder, seen from the side of the connectors and of the locking knob"
  src={useBaseUrl('/img/devices/fish-feeder/device.webp')}
/>
</center>

---

## Architecture

The pellets are loaded in the slots of a transparent **feeding disk**. A NEMA 17 stepper motor turns the disk, and when a slot
passes over the opening of the base, its pellet falls through the **delivery tube** to the water.

The disk has 40 positions, 9° apart: **39 slots** for pellets, and one position without a slot, marked with a triangle, which is
the **home** position. A magnet and a proximity sensor detect the home position.

The body is made of laser cut acrylic. It fits over the wall of the tank, and a **locking knob** holds it in place.

<br />

<center>
<img
  className="imageFrame"
  alt="Technical drawing of the Harp Fish Feeder, with dimensions in millimeters"
  src={useBaseUrl('/img/devices/fish-feeder/drawing.webp')}
/>
</center>

### Electronics

The feeder uses the same electronic board as the [Harp Syringe Pump](../syringe-pump/overview.md), with its **own firmware**
and the same [registers](./registers.md).

The design files and the firmware are available in the
[device repository](https://bitbucket.org/fchampalimaud/device.pump.fishfeeder).

---

## Mode of Operation

Each delivery is a **protocol**: a number of motor steps, configured by the user, that turns the disk to the next slot. The
[protocol](./registers.md#protocol) is executed by the device, and it can be started by software or by the digital input.

The disk can also be moved with the buttons on the top of the feeder:

| Button symbol | Action                                                      |
|---------------|-------------------------------------------------------------|
| Right arrow   | Hold to turn the disk in one direction                      |
| Left arrow    | Hold to turn the disk in the opposite direction             |
| House         | Turns the disk until the home position is detected          |

---

## Key Features

- **39 Pellet Slots:** in a removable disk
- **Automatic Homing:** the feeder finds the home position with a magnet and a proximity sensor
- **Manual Control:** buttons to move the disk in both directions and to return to the home position
- **Clamp Mount:** fixed to the wall of the tank with a knob, without tools
- **Hardware Trigger:** the digital input can start a delivery
- **Harp Time-stamping:** every event is time-stamped by the device and synchronized with the
  remaining Harp devices of the rig

---

## Connectivity

- **State LED [STATE]**: Green LED Harp status indicator
- **Digital IN/OUT [DO0, DO1, GND, DI0]:** pluggable terminal with 2x digital outputs and 1x digital input
- **Low-level Interface [STEP, DIR, GND, MS1, MS2, MS3, !EN, GND]:** pluggable terminal with the
  [inputs of the motor driver](../syringe-pump/overview.md#low-level-interface)
- **Clock Sync Input [CLKIN]:** 1x Stereo jack clock input
- **Computer Interface [USB]:** 1x USB Mini-B
- **Power Supply [12V]:** 1x barrel connector jack, 12 V DC

---

## Technical Specifications

| Parameter               | Specification                                         |
|-------------------------|-------------------------------------------------------|
| Pellet Slots            | 39, plus the home position                            |
| Angle between Slots     | 9°                                                    |
| Motor                   | NEMA 17 stepper motor                                 |
| Wall Slot               | 10.9 mm wide                                          |
| Dimensions              | 170 x 114 x 96 mm, including the knob                 |
| Digital Inputs          | 1x                                                    |
| Digital Outputs         | 2x (3.3 V or 5 V, selected with a jumper)             |
| Computer Interface      | USB                                                   |
| Power Supply            | 12 V DC                                               |
