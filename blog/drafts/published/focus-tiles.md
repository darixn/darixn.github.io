---
title: Focus Tiles
date: 2026-12-24
tags: macos, productivity, open source
excerpt: A few hours in, my desk looked nothing like how I set it up.
---

# d.log's Focus Tiles

A few hours in, my desk looked nothing like how I set it up.

I'd get the screen just right for a reading project. Zero distractions. Then I'd need to code. Then tickets. Every time I switched, I was rebuilding the whole layout.

I wanted to set it up once and swap between them. Rectangle, AeroSpace, Moom, dotfiles. I wanted snapping and saved workspaces in the same app. None of them did all of it.

So I built one.

![Focus Tiles layouts, shown with sample data](focus-tiles-layouts.png)

## How it works

You set up your windows, save that as a layout, and get it back with a click or a shortcut. The other layouts' apps get hidden so you're not looking at Jira while you're trying to read.

It snaps into halves, thirds, quarters. Remembers your setup per monitor too. And it can dim everything else for timed focus sessions.

Swapping between presets is my favorite part.

![Snapping shortcuts](focus-tiles-snapping.png)

## I vibe coded it

AI did a lot of the developing. I brought the ideas, did all the testing hands on and reviewed the code. Trust but verify.

I learned things I didn't know before, which has been phenomenal.

## What broke

Undocking. Going from my ultrawide to my laptop screen changed the resolution and broke things. It's better now. I can keep separate profiles for the laptop and the ultrawide. Still dealing with it.

![Monitor settings](focus-tiles-monitors.png)

Also, there's a bug with two monitors. If you set up a preset on monitor A, then another on monitor B that uses the same app, it gets pulled from A to B. Working on a fix.

## "Why not just use Rectangle?"

Rectangle is good. I wanted my workspaces saved too, in the same app. That's why this exists.

It's not done. But it works.

You build it from source. macOS 14 or later, Swift toolchain and a code signing certificate (a free Apple Development one works). It needs Accessibility permission to move windows. No network calls, no telemetry.

[Website](https://darixn.github.io/focus-tiles/) | [GitHub](https://github.com/darixn/focus-tiles)
