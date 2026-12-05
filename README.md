# Down to the Minute

A workday calculator project that actually looks nice compared to every other top-level Google search result right now (😛). 

Link to Website: [ejyu.tech/projects/downtotheminute](https://ejyu.tech/projects/downtotheminute/)

## Background: Why does this project exist?

I got my first job in 2024.

And, long story short, at this job, the protocol was to clock in and out every time I was working. Okay, simple enough. Right?

But sometimes, my work periods weren't as simple as, "Clock in at 8:00 AM. Clock out at 12:00 PM for lunch. Then back clock in at 12:30 PM after lunch. And, finally, clock out at 4:30 PM, which was my EOD." (Notice how those clock-ins and clock-outs are all times at either the hour or the half-hour.)

My work schedule was freeform — and it needed to be. So, sometimes, I'd clock in for, let's say, an hour, but between non-typical periods of time from, like, 4:57 AM until 5:59 AM, for example. Then I'd clock in for my regular work hours at 8:01 AM or something. And then maybe the rest of my clock-ins and clock-outs for the day might be just like that: not right at the hour, not right at the half-hour, and sometimes all in the same day.

Those odd starts and stops made it difficult to calculate by hand when my EOD\* was. (\**when I didn't have to work overtime*) 

It wasn't impossible, of course. But, still, this happened often enough that it got me wondering, "How could I save time figuring out how much of my workday is left?"

[Down to the Minute](https://ejyu.tech/projects/downtotheminute/) is something that I started working on not too long after I got hired. Not because there wasn't anything like this out there, but rather because the options that *were* out there (and are *still* out there as top Google search results right now) just *completely* sucked, man. For a plethora of reasons, too. Sure, they... "*worked*," I guess, but I wasn't calling them garbage for no reason. They were garbage to me because they were either extremely ugly, not very user-friendly, and / or barely followed good design principles to the point where using it just felt like *ass*. And I'd like to put emphasis on that last part in particular. Some of these sites were so divorced from good design principles that the experience felt like an afterthought or an oversight. Most of them were confusing and cluttered, some were locked behind account requirements, and very few handled the specific way I needed to enter irregular time. Also, (and thank goodness I remembered this after typing that last sentence out,) even if the option in question *was* able to handle the specific ways that I needed to enter irregular time, it took forrrreeeeeever to do it. Sometimes I'd rather just count stuff in my head. It was that bad. So, I needed to make sure that this "new project in question" (now named [Down to the Minute](https://ejyu.tech/projects/downtotheminute/)) not only functioned perfectly as a workday calculator, but was also (1) fast to use, (2) fast to load, and (3) extremely friendly with working folks rushing to get the numbers in. (Because why use a tool if it's barely makes the task faster to get done, right?) [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) would need to do all of that, and I'm proud to say that it does *mainly because of its design*.

With that said, **that is the PAR (problem, action, and result) driving the efforts behind [Down to the Minute](https://ejyu.tech/projects/downtotheminute/):**

- **Problem:** I needed to be able to quickly calculate my remaining work time from multiple, irregular periods, while accounting for breaks and the fact that some shifts can continue past midnight. Most available tools made that simple task harder than it needed to be and — more importantly (to me, at least) — were not very attractive solutions that made me proud to use them.
- **Action:** I built a small, browser-based calculator that accepts a custom workday goal and any number of clock-in / clock-out periods. It converts each period to minutes, adds the completed periods together, and immediately updates the remaining time and progress.
- **Result:** I can enter 4:57 AM to 5:59 AM, 8:01 AM to 12:17 PM, or any other combination, and [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) shows exactly how much of my workday remains. The result is not guesswork, and I do not need an account or a spreadsheet to calculate it. The design is very straight-forward, lightweight, and easy to build muscle memory for.

[Down to the Minute](https://ejyu.tech/projects/downtotheminute/) is intentionally narrow. It does not try to be a full payroll, attendance, or employee-management system. Its purpose is to simply answer one question quick as hell no matter what your physical environment\* constraints are, and that question is: **How much time do I have left in my workday?**

**Asterisk (\*):** (in a rush, your device has network slowness, barely any service, wi-fi sucks, etc.)

## What This Does

[Down to the Minute](https://ejyu.tech/projects/downtotheminute/) is **not** supposed to cater to *just me*.

Sure, I built it solely *for* me (and, therefore, [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) will always have at least one user using this project on a daily basis — *me* 🤣), **but**

I eventually wanted it to cover as many scenarios as possible (to a logical amount of reasonability) so that *others* could use it too. 

Here's exactly what [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) does right now:

- Sets a workday goal in hours and minutes. Why hours and minutes? Because not every(one's) workday is exactly 7 hours or 8 hours like mine.
- Supports a goal from 1 minute through 24 hours.
- Loads in with one editable work period by default, with the ability to let the user add more periods as needed (for breaks, separate shifts, or whatever the reason is).
- Accepts browser-native clock-in and clock-out time inputs. Meaning, the clock-in and clock-out fields use HTML’s built-in `<input type="time">` controls, rather than a custom time picker.
- Automatically totals all completed periods.
- Calculates the time remaining until the user's goal* is reached. (\**as in, workday goal*)
- Displays worked time, the configured goal, and a percentage-based progress bar.
- Prevents the remaining-time and progress values from going below or above their limits.
- Updates everything immediately as values change.
- Renumbers periods and updates their accessible labels after a period is removed.
- Handles clock-out times earlier than clock-in times as periods that end on the following day.
- Calculates in the browser; work-period values are not sent to a server or saved.
- And this is all done in the form of a beautiful, responsive, carefully-designed website that actually looks great.

Some other things that are good to know:

- [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) includes light and dark themes and follows the device's system preference when no theme selection is saved.
- Shows the active theme beside the header toggle; an outlined pastel green dot means the system preference is in use, outlined pastel yellow means light mode was selected manually, and the blue accent with a deeper matching blue outline means dark mode was selected manually. The label is hidden at viewport widths of 380px and below when the header gets crowded.
- The app does not set cookies or include analytics or advertising scripts. Its stylesheet requests fonts from Google Fonts.

## How to Use [Down to the Minute](https://ejyu.tech/projects/downtotheminute/)

[Down to the Minute](https://ejyu.tech/projects/downtotheminute/) is automatically deployed to production every single time changes are pushed to the `main` branch.

You can use it by simply following these steps:

1. Visit [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) in a modern web browser.
2. Set the **WORKDAY GOAL** using the hours and minutes fields. The default is 8 hours.
3. Enter a **CLOCK IN** and **CLOCK OUT** for the first work period.
4. Use **Add period** for another work period after a break, a second shift, and / or an(y) additional clock-in(s).
5. Remove any period with the **×** button.
6. Read the remaining time in the highlighted result card. The card also shows the total worked time and progress toward the goal.

Good to know:

- A period only counts after it has both a clock-in and clock-out value.
- Blank periods are ignored.
- If a period has a clock-out but no clock-in, then the calculator displays an error instead of silently counting or guessing the missing time.

## Calculation Rules and Edge Cases

This gets a little bit technical, so I'd only recommend reading through this part if you're a developer curious in how this code works.

- Goal hours must be from 0 to 24, and goal minutes must be from 0 to 59. An empty field is treated as zero.
  - A goal of 24 hours is accepted only with zero minutes.
  - A goal of 0 hours and 0 minutes isn't allowed and displays an error.
- Each work period is represented by minutes after midnight.
  - (Yes, I know that sounds confusing. Please re-read that carefully.)
  - So, a period from 4:57 AM to 5:59 AM adds 62 minutes.
- A clock-out earlier than its clock-in is treated as the next day.
  - For example, 11:30 PM to 1:00 AM calculates as 90 minutes.
- Equal start and end times count as zero minutes.
- Work periods are counted independently and added together.
  - They are not "merged" or automatically adjusted around breaks. (The latter's impossible anyway because, well, how would it know when your breaks are? You're not giving [Down to the Minute](https://ejyu.tech/projects/downtotheminute/) that information.)
- **Important:** If periods overlap, the calculator currently does count both intervals; it does not infer or remove overlap.
- The calculator does not validate whether periods are in chronological workday order.
  - It only compares the start and end of each individual period.
- A complete period can extend beyond the configured goal.
  - The worked-time total and result caption include overtime, while "time left" stops at 0 hours 0 minutes and the progress bar stops at 100%.
- An incomplete period does not contribute to the worked total.
- **Important:** Invalid goal or incomplete-period data keeps the most recent valid summary visible instead of replacing it with a fake zero or an incorrect result.
- **Important:** Work-period values are not saved to local storage, cookies, or an account. Refreshing or closing the page clears the entered periods.
  - The only saved browser preference is the selected light or dark theme.
- The calculation is independent of the current date and does not apply daylight-saving-time conversions. Overnight periods are treated as a continuous 24-hour-minute range.
- Time-input formatting can vary by browser and operating system, but the underlying value is converted consistently as hours and minutes.

## Theme Preference Behavior

[Down to the Minute](https://ejyu.tech/projects/downtotheminute/) supports both **Light Mode** and a **Dark Mode** themes, and the way I implemented it is something that I'm extremely proud of.

- On page load, a saved `light` or `dark` choice in local storage (`down-to-the-minute-theme`) takes precedence. If there is no valid saved choice, the page follows the device's `prefers-color-scheme` setting.
- The status dot is pastel green with a dark outline whenever the system preference is in use, in either theme. It is outlined pastel yellow for a manually selected light theme and uses the theme's blue accent with a deeper matching blue outline for a manually selected dark theme. When visible, its accessible label and hover title also identify the source; the full indicator is hidden at widths of 380px and below.
- The system preference is checked on page load, not continuously. If the device's theme changes while the page is open, reload the page to apply it—unless a saved theme choice is overriding it.
- If the preference query works but does not report dark mode, the page uses light mode.
- The theme choice is stored only in this browser's local storage, not in a cookie or on any kind of server. It is scoped to the browser and site origin, so it does not sync across devices and should not be expected to carry over between a local-file preview and the hosted site.
- If browser storage is blocked or unavailable, the theme toggle still works until the page is reloaded, but the choice cannot be remembered; the page then follows the system preference again.
- To return to system-based selection after saving a theme, remove the `down-to-the-minute-theme` local-storage entry for this site. If JavaScript is unavailable, the static HTML / CSS fallback is light mode with a yellow dot; it cannot detect or indicate the system preference.

## How the Project is Built

The project is a static website built with HTML, CSS, and vanilla JavaScript, with no package or build dependencies.

### HTML

The document is structured with a page shell, top brand area, introduction, calculator, result card, calculation note, and creator credit. The goal card has separate numeric inputs for hours and minutes, allowing partial-hour targets such as 7 hours 35 minutes. Work-period rows are generated by JavaScript inside `#period-list`.

The markup also provides labels and ARIA metadata for assistive technology:

- Workday goal fields have explicit and screen-reader-only labels.
- Dynamic period inputs receive `aria-label` values.
- Remove buttons identify the period they remove.
- Validation messages use `role="alert"`.
- The summary and progress bar use live-region and ARIA progress attributes.

### CSS

`styles.css` creates the soft blue-and-white interface with a broad radial background glow that scales with viewport width, restrained borders, rounded cards, responsive control layouts, and the DM Sans / Manrope font pairing. The glow's horizontal radius is the larger of 34rem or 40% of the viewport width, with a 52rem vertical radius. This was an intentional ultrawide design decision: the glow expands with very wide screens so it reads as ambient lighting, not a small, isolated spotlight above the centered calculator. The brand mark, status dot, summary dots, progress track, and clock icon carry the visual identity, while focus states make keyboard and pointer interaction easier to see.

The light and dark palettes are defined with shared CSS custom properties. The base variables create the white, soft-blue appearance, while `:root[data-theme="dark"]` overrides backgrounds, text, borders, result panels, fields, shadows, and controls for the dark palette. This keeps the component structure consistent instead of maintaining two separate layouts.

The header mode indicator reflects the currently applied theme and whether it follows the system preference or a manual selection. Its status dot color key is described under Theme Preference Behavior. The indicator is hidden at viewport widths of 380px and below, where the header is narrow enough for it to crowd the project name. At 300px and below, the brand mark is also hidden to keep the theme toggle from crowding the project name.

The layout uses a 760-pixel page shell and flexible rows. It switches from a wide row of time fields to compact stacked fields on mobile. At 560 pixels and below, the period card becomes a two-column grid with the remove button beside the row. At 380 pixels and below, the clock-in and clock-out fields stack vertically. At 280 pixels and below, the goal inputs can wrap within their card to avoid horizontal overflow; at 220 pixels and below, the work-period controls, heading, and summary reflow further to fit the narrow viewport. Separate rules handle very narrow screens and the `prefers-reduced-motion` setting.

The calculator is horizontally centered within the page shell at the responsive widths tested. Its surrounding spacing balances the header and footer so it appears centered in the viewport when there is enough vertical space; at extremely narrow widths, wrapping in those elements can shift the vertical balance slightly. The introduction aligns to the bottom of the first flexible row and the calculation note to the top of the last. If centered layout would make the document taller than the viewport, JavaScript applies `compact-layout` and switches to natural document flow so every control remains reachable by scrolling. Layout checks are coalesced to animation frames and measure the required centered height without temporarily switching layouts during a resize.

### JavaScript

`app.js` manages the data and behavior rather than relying on a framework. The project has no package or build dependencies; it is a static HTML, CSS, and vanilla JavaScript site. The stylesheet requests DM Sans and Manrope from Google Fonts and falls back to system sans-serif fonts if they are unavailable.

- `getGoal()` validates the workday goal and converts it to whole minutes.
- `parseTime()` converts browser `HH:MM` values to minutes after midnight.
- `formatDuration()` converts totals into labels such as `1h 45m`.
- `addPeriod()` creates a work-period row, attaches input listeners, and connects its remove button.
- `renumberPeriods()` keeps visible labels and accessible names synchronized after removal.
- `update()` validates input, totals completed periods, and refreshes the summary.
- `syncPageLayout()` measures whether centered content fits and switches to compact document flow only when needed; resize checks are coalesced to animation frames.
- `getPreferredTheme()` honors the saved theme first, otherwise uses the device's system color preference and identifies the source.
- `applyTheme()` updates the `<html>` theme and source state, header mode indicator, accessible dot label, toggle label, icon, and browser theme color.

The calculator recalculates after a goal edit, period edit, period addition, or period removal. On browser resize, the script rechecks whether the page needs compact document flow. Invalid input leaves the prior valid summary intact while an error message explains what to correct.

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
- Invalid goals: both fields blank (zero / zero), negative values, 24 hours plus extra minutes, and minutes outside 0–59.
- Emptying one goal field while entering a positive value in the other (the empty field is treated as zero).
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
- Standard and no-animation / reduced-motion browser preferences.
- System light / dark preferences and manual theme-toggle switching.
- Dark-theme persistence after a page reload and storage-unavailable fallback behavior.
- Contrast and readability for every card, input, button, result, and caption in both themes.
- Keyboard-only use for goal fields, time fields, add / remove buttons, and focus states.
- Long browser zoom levels and text scaling.

Fresh-load, resize, invalid-input, and overtime behavior should produce no JavaScript errors and should keep the latest valid result visible where the interface promises to do so.

---

## Behavior Notes for Future Review

These notes describe current edge-case behavior that may be useful to revisit later. I just don't have the time to look into these things right now, and I think the project already functions great enough as-is.

But just for future reference...

- If a period is incomplete and no completed work has accumulated, the result caption asks for the missing clock-out. If completed work has accumulated, the caption reports the worked time instead; the incomplete period remains excluded, and the general tip below the summary still explains that only complete periods count.
- A broader browser contrast check found multiple sampled light-theme text colors below the WCAG AA 4.5:1 target for normal-sized text: the remove glyph was about 2.37:1, the result caption and summary about 3.35:1, the eyebrow about 3.41:1, intro and footer copy about 3.57:1, section kickers about 3.66:1, the periods description about 3.80:1, time labels about 3.82:1, the period number about 3.97:1, accent text and the footer link about 4.10:1, and the add-period button about 4.40:1. The sampled dark-theme period number was about 4.34:1; other sampled dark-theme text was at least 5.76:1. Decorative icons were assessed separately from text. These are computed color samples, not a complete rendered contrast audit; the light page's radial glow also varies the background slightly by position.
- If `window.matchMedia` is unavailable or throws while the system theme is being checked, the stylesheet still displays its light-mode fallback, but the exception is not caught. A browser test confirmed the script stops before creating the initial work period or wiring up the calculator and theme controls.
- At viewport widths of 380px and below, the theme-source indicator (its label and dot) is hidden to make room in the header. Because the whole indicator is hidden, the page does not expose whether the active theme came from the system or a manual choice in that layout.
- A very narrow viewport sweep found horizontal overflow when `window.innerWidth` was between 80px and 137px: the document required 126px of width, so some header and calculator content extends beyond the available viewport. The tested 160px-and-wider samples did not overflow; the calculator card itself remained horizontally centered.
- When a period is removed using its keyboard-focused remove button, focus falls back to the document body rather than moving to a nearby control. Keyboard users may need to tab through the page again to continue.
- Compact layout preserves access to content when the centered layout would be too tall, but the calculator is not always vertically centered in that mode. Browser checks measured it about 41px below the viewport center at 1920×1080 and 43px below at 320×1400; a 1280×800 check also selected compact flow and produced a 978px-tall document. It centered when sufficient space was available. Whether to prioritize strict vertical centering over the current natural-flow behavior remains undecided.
- Progress is rounded to a whole percent. With a 7h35 goal and 1 minute worked, it displays 0%; with a 24-hour goal and 23h53 worked, it displays 100% while 7 minutes remain. The result caption still says to keep going, but the bar can look empty or complete slightly before those states are true.
- An extreme browser stress test with 5,000 periods kept numbering and input IDs unique, calculated 83h20m correctly for 5,000 one-minute periods, and produced no JavaScript errors. Adding all rows took about 23.8 seconds and removing them took about 28.4 seconds in that run; timings depend on the browser and device, but performance degrades noticeably at this unusually high count. The interface does not impose a maximum period count.
- The page's calculation runs locally and its fonts have system fallbacks, but a hosted page still needs to load over a network on an uncached visit. The broad description of working despite environment constraints should be read with that limitation in mind.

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