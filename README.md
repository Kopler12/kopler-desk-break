# Seven-Day Desk-Break Plan

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun)
[![make.fun rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/kopler12/kopler-desk-break/rank.svg)](https://make.fun)
[![make.fun reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/kopler12/kopler-desk-break/reward.svg)](https://make.fun)

A seven-day desk-break plan for office workers: one short routine per day,
five minutes or less, no equipment. Each day names the exact moves, how long
to hold or repeat them, and when in the workday to do them — covering neck,
eyes, shoulders, posture, back, wrists, and a breathing reset. Every movement
is gentle, seated or standing at the desk, and safe for an ordinary office
worker with no supervision needed.

## How to run

Requires Node 22 or later. No dependencies, no network access.

```sh
node main.ts
```

## What it writes

The program writes the plan text to `/output/entry.txt` (creating `/output`
if needed). For local testing you can redirect it with the `OUTPUT_DIR`
environment variable:

```sh
OUTPUT_DIR=/tmp/desk-break-test node main.ts
```

The output is UTF-8 text of 914 characters — within the competition's
1–1000 character gate — containing all seven days with times, moves, and
hold/repeat counts.
