---
title: Focus Tiles
date: 2026-12-24
tags: macos, productivity, open source
excerpt: Set your desk up once. Stop rebuilding it every few hours.
---

# d.log's Focus Tiles

If you work across a few different modes in a day, you know the pain. You set up your screen just right for reading, then you have to switch to code, then tickets show up. A few hours in, your desktop looks nothing like how you wanted it to look, and you're dragging windows around again.

I wanted a few setups I could jump between: a reading space with zero distractions, one for my coding workflows and one for general ticketing. So I built Focus Tiles.

Focus Tiles is a free, open source macOS menu bar app that launches your apps and puts every window back where it belongs.

![Focus Tiles layouts, shown with sample data](focus-tiles-layouts.png)

## What I Tried First

There are a lot of great window managers out there, and I got a lot of inspiration from them. I tried Rectangle, AeroSpace and Moom, and I messed with my dotfiles trying to get the configuration I wanted. None of it gave me everything I wanted in one application: snapping, saved workspaces and the shortcuts I was after.

## What It Does

- **Layouts:** capture the windows on screen, then restore them in one click or with a shortcut
- **Desktops:** switching layouts hides the other layouts' apps
- **Snapping:** halves, thirds, quarters and more, by shortcut or by dragging
- **Monitors:** a separate arrangement for each monitor setup
- **Focus:** dim other windows and run timed sessions
- **App rules:** send an app's new windows to the same spot

My favorite part is swapping between presets. Since building it I keep fine-tuning mine until I'm absolutely satisfied, and it's been a joy to work with.

![Snapping shortcuts](focus-tiles-snapping.png)

## Yes, I Vibe Coded It

I'm pretty open about this: I used vibe coding, and AI did a lot of the developing. I brought a lot of the ideas, did a lot of the hands-on testing and reviewed a lot of the code. I also learned things I didn't know before, which has been phenomenal.

## What Broke

A lot of things broke along the way. The big one was undocking. My display would go from the ultrawide to the laptop screen and things would fall apart. It's better now: I can keep separate profiles for the laptop and the ultrawide and configure each one. I'm still working on it.

![Monitor settings](focus-tiles-monitors.png)

## Known Bug

This isn't a perfect application. It's very much a work in progress.

Right now, with two monitors connected, it can mix them up. Say you set up a preset on monitor A, then set up another on monitor B that uses the same app. If that app is already open on monitor A, it gets pulled over to monitor B. I'm working on a fix.

## Who It's For

If you want complete control of your desktop, this is for you.

You build it from source (the steps are on the website), so you'll need macOS 14 or later, the Swift toolchain and a code signing certificate (a free Apple Development one works). The app asks for Accessibility permission so it can move windows. It makes no network calls and has no telemetry.

[Website](https://darixn.github.io/focus-tiles/) | [GitHub](https://github.com/darixn/focus-tiles)

> Set your desk up once, then get back to work.
