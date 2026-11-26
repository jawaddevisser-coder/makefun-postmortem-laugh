# The Postmortem That Made Us Laugh

[![make.fun](https://make.fun/badge/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3.svg)](https://make.fun/bounty/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3)
[![make.fun rank](https://make.fun/badge/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3/jawaddevisser-coder/makefun-postmortem-laugh/rank.svg)](https://make.fun/bounty/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3)
[![make.fun reward](https://make.fun/badge/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3/jawaddevisser-coder/makefun-postmortem-laugh/reward.svg)](https://make.fun/bounty/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3)

Entry for the [funny postmortem bounty on make.fun](https://make.fun/bounty/u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3).

## The line

> "Timeline: 14:02 — everything fine. 14:03 — everything on fire. 14:04 — someone says 'it worked on my machine.' Resolution: we rolled back, bought cake, and added 'never deploy on Friday' to the list of rules we will ignore next Friday."

One postmortem (235/400 chars) of the Friday deploy that went exactly as expected.

## How it works

`main.ts` (Node 22, no dependencies) validates the line — 1–400 chars, no leading/trailing space — and writes it to `/output/entry.txt`.
