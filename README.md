# Down to the Minute

A workday calculator project that actually looks nice compared to every other top-level Google search result right now (😛). 

Link to Website: [ejyu.tech/projects/downtotheminute](https://ejyu.tech/projects/downtotheminute/)

## Background: Why does this project exist?

I got my first job in 2024. And, long story short, at this job, the protocol was to clock in and out every time I was working. But sometimes, my work periods weren't as simple as, "Clock in at 8:00 AM. Clock out at 12:00 PM for lunch. Then back clock in at 12:30 PM after lunch. And, finally, clock out at 4:30 PM, which was my EOD." My work schedule was freeform — and it needed to be. Sometimes I'd clock in for an hour but between periods of time from, like, 4:57 AM until 5:59 AM, for example. Then I'd clock in for my regular work hours at 8:01 AM or something. And then maybe the rest of my clock-ins and clock-outs for the day might be just like that: not right at the hour, not right at the half-hour, and sometimes all in the same day.

Those odd starts and stops made it difficult to calculate by hand when my EOD\* was. (\**when I didn't have to work overtime*) 

Down to the Minute is something that I started working on not too long after I got hired. Not because there wasn't anything like this out there, but rather because the options that were out there (and still are out there as top Google search results right now) just *completely* suck, man. For a plethora of reasons, too. I'm not just calling them garbage for no reason. They're garbage because they're extremely ugly, not very user-friendly, and barely followed good design principles to the point where using it just felt like ass. And I'd like to put emphasis on that last part in particular. Some of these sites were so divorced from good design principles that the experience felt like an afterthought. Most of them were confusing and cluttered, some were locked behind account requirements, and few handled the specific way I needed to enter irregular time.

**That is the problem, action, and result behind [Down to the Minute](https://ejyu.tech/projects/downtotheminute/):**

- **Problem:** I needed to calculate my remaining work time from multiple, irregular periods, while accounting for breaks and the fact that some shifts can continue past midnight. Most available tools made that simple task harder than it needed to be and — more importantly (to me, at least) — were not very attractive solutions.
- **Action:** I built a small, browser-based calculator that accepts a custom workday goal and any number of clock-in / clock-out periods. It converts each period to minutes, adds the completed periods together, and immediately updates the remaining time and progress.
- **Result:** I can enter 4:57 AM to 5:59 AM, 8:01 AM to 12:17 PM, or any other combination, and Down to the Minute shows exactly how much of my workday remains. The result is not guesswork, and I do not need an account or a spreadsheet to calculate it.

Down to the Minute is intentionally narrow. It does not try to be a full payroll, attendance, or employee-management system. Its purpose is to answer one question quick as hell no matter what your environment\* constraints are: **How much time do I have left in my workday?**

**Asterisk (\*):** (in a rush, your device has network slowness, barely any service, wi-fi sucks, etc.)

## What This Does

- Sets a workday goal in hours and minutes.
  - Why hours and minutes? Because not every(one's) workday is exactly 7 hours or 8 hours like mine.
- Supports a goal from 1 minute through 24 hours.
- Starts with one editable work period and adds more periods for breaks or separate shifts.
- Accepts browser-native clock-in and clock-out time inputs.
- Automatically totals all completed periods.
- Calculates the time remaining until the goal is reached.
- Displays worked time, the configured goal, and a percentage-based progress bar.
- Prevents the remaining-time and progress values from going below or above their limits.
- Updates everything immediately as values change.
- Renumbers periods and updates their accessible labels after a period is removed.
- Handles clock-out times earlier than clock-in times as periods that end on the following day.
- Runs entirely on the device with no account, server-side processing, or stored personal records.
- No cookies, no ads, no trackers, no bullshit.

## How to Use [Down to the Minute](https://ejyu.tech/projects/downtotheminute/)

[Down to the Minute](https://ejyu.tech/projects/downtotheminute/) is automatically deployed to production every single time changes are pushed to `main`.

You can use it by simply following these steps:

1. Visit [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) on any web browser.
2. Set the **WORKDAY GOAL** using the hours and minutes fields. The default is 8 hours.
3. Enter a **CLOCK IN** and **CLOCK OUT** for the first work period.
4. Use **Add period** for another work period after a break, a second shift, and / or an(y) additional clock-in(s).
5. Remove any period with the **×** button.
6. Read the remaining time in the highlighted result card. The card also shows the total worked time and progress toward the goal.

A period only counts after it has both a clock-in and clock-out value. Blank periods are ignored. If a period has a clock-out but no clock-in, then the calculator displays an error instead of silently counting or guessing the missing time.

## Calculation Rules and Edge Cases

- Goal hours must be from 0 to 24, and goal minutes must be from 0 to 59. A goal of 24 hours is accepted only with zero minutes; a goal of 0 hours and 0 minutes is rejected.
- Each work period is represented by minutes after midnight. A period from 4:57 AM to 5:59 AM adds 62 minutes.
- A clock-out earlier than its clock-in is treated as the next day. For example, 11:30 PM to 1:00 AM calculates as 90 minutes.
- Work periods are counted independently and added together. They are not merged or automatically adjusted around breaks.
- If periods overlap, the calculator currently counts both intervals; it does not infer or remove overlap.
- The calculator does not validate whether periods are in chronological workday order. It only compares the start and end of each individual period.
- A complete period can extend beyond the configured goal. The worked-time total and result caption include overtime, while "time left" stops at 0 hours 0 minutes and the progress bar stops at 100%.
- An incomplete period does not contribute to the worked total. The result card explains that a clock-out still needs to be entered.
- Invalid goal or incomplete-period data keeps the most recent valid summary visible instead of replacing it with a fake zero or an incorrect result.
- No data is saved to local storage, cookies, or an account. Refreshing or closing the page clears the entered periods.
- The calculation is independent of the current date and does not apply daylight-saving-time conversions. Overnight periods are treated as a continuous 24-hour-minute range.
- Time-input formatting can vary by browser and operating system, but the underlying value is converted consistently as hours and minutes.

## How the Project is Built

The project is a dependency-free static website built with HTML, CSS, and vanilla JavaScript.

### HTML

The document is structured with a page shell, top brand area, introduction, calculator, result card, calculation note, and creator credit. The goal card has separate numeric inputs for hours and minutes, allowing partial-hour targets such as 7 hours 35 minutes. Work-period rows are generated by JavaScript inside `#period-list`.

The markup also provides labels and ARIA metadata for assistive technology:

- Workday goal fields have explicit and screen-reader-only labels.
- Dynamic period inputs receive `aria-label` values.
- Remove buttons identify the period they remove.
- Validation messages use `role="alert"`.
- The summary and progress bar use live-region and ARIA progress attributes.

### CSS

`styles.css` creates the soft blue-and-white interface with a light radial background, restrained borders, rounded cards, fixed-width control panels, and the DM Sans / Manrope font pairing. The brand mark, status dot, summary dots, progress track, and clock icon carry the visual identity, while focus states make keyboard and pointer interaction easier to see.

The layout uses a 760-pixel page shell and flexible rows. It switches from a wide row of time fields to compact stacked fields on mobile. At 560 pixels and below, the period card becomes a two-column grid with the remove button beside the row. At 380 pixels and below, the clock-in and clock-out fields stack vertically. Separate rules handle very narrow screens and the `prefers-reduced-motion` setting.

One of the design choices I am especially proud of is the way the page uses oversized space. In both a large browser window and a large device viewport, the `<section class="calculator">` stays centered vertically in the page with the same visual care as the rest of the interface. The introduction is anchored right above it, and `p.calculation-note` is anchored directly below it, which keeps the title and supporting note visually connected to the actual calculator without pulling the calculator away from the middle of the page. The surrounding areas absorb extra height from the remaining rows, so the main calculator stays as perfectly centered as possible instead of drifting toward the top or bottom.

The JavaScript also adds a `compact-layout` class when document height is greater than the viewport height. This lets the page use natural document flow instead of trying to squeeze the calculator into a viewport that is too short.

### JavaScript

`app.js` manages the data and behavior rather than relying on a framework:

- `getGoal()` validates the workday goal and converts it to whole minutes.
- `parseTime()` converts browser `HH:MM` values to minutes after midnight.
- `formatDuration()` converts totals into labels such as `1h 45m`.
- `addPeriod()` creates a work-period row and adds input/change listeners.
- `renumberPeriods()` keeps visible labels and accessible names synchronized after removal.
- `update()` validates input, totals completed periods, and refreshes the summary.
- `syncPageLayout()` decides whether the shell needs compact document flow.

The script recalculates after a goal edit, period edit, period addition, period removal, or browser resize. Invalid input leaves the prior valid summary intact while an error message explains what to correct.

### Hosting

The repository is a static deployment with no build step (because it doesn't need one). Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which uploads the public files to the `/projects/downtotheminute/` directory on EJYu.Tech with FTP.

## Validation and Testing Checklist

The project currently has no automated test suite. It should be checked through manual browser testing across the following cases:

- 8-hour default goal with no entered periods.
- Partial goals, including 7 hours 35 minutes.
- A single period at hour boundaries and at irregular minute values.
- Multiple periods representing both breaks and separate clock-ins.
- Goal, worked, and remaining values of exactly 1 minute.
- The 24-hour goal limit.
- Invalid goals: blank values, negative values, 24 hours plus extra minutes, and zero/zero.
- A clock-out entered before a clock-in.
- A shift ending exactly at midnight.
- A shift crossing midnight in both directions.
- Overlapping periods.
- Leaving one field blank in a period.
- Removing the first period and renumbering the remaining periods.
- Adding enough periods to make the page scroll.
- Reaching and exceeding the workday goal.
- Browser resize and viewport height changes.
- Desktop, tablet, mobile, and very narrow widths.
- Standard and no-animation/reduced-motion browser preferences.
- Keyboard-only use for goal fields, time fields, add/remove buttons, and focus states.
- Long browser zoom levels and text scaling.

Fresh-load, resize, invalid-input, and overtime behavior should produce no JavaScript errors and should keep the latest valid result visible where the interface promises to do so.

## Branching Guidelines (WIP)
*Based on ISO 8601, but without seperators.*

- `YYYYMMDDHHmm-BranchNameInPascalCase` where it is always:
  - `YYYY` = 4-digit year
  - `MM` = 2-digit month
  - `DD` = 2-digit day
  - `HH` = 2-digit hour (24-hour clock)
  - `mm` = 2-digit minute
  - **Examples:**
    - `202612011713-ThisIsABranch`
    - `202612010123-WithLeadingZeroesAlways`
    - `202612011000-AlwaysTwoDigits`
    - `202601010000-NothingTrimmedFromDate`

**Note:** The date part of the branch name is **not** following my usual (personal) *file name prefixing preferences*, which looks like this. (*See below.*)

- `YYYYMMDD.HH.mm` where:
  - `YYYY` = always 4-digit year
  - `MM` = always 2-digit month
  - `DD` = always 2-digit day
  - `HH` = 2-digit hour (24-hour clock), less any leading zeroes
  - `mm` = 2-digit minute, less any leading zeroes
  - **Examples:**
    - `20261201.17.13`
    - `20261201.1.23`
    - `20261201.10.0`
    - `20260101.0.0`

Might take a while to get used to, but I feel like this is a nice practice.