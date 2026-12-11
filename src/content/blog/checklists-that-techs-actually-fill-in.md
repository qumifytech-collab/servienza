---
title: Checklists your technicians will actually fill in — and what to put on them
description: A good service checklist takes a technician under two minutes and gives you a record that settles disputes, catches problems early and sells the next job. Here's how to design one — which field types to use for what, when to make something required, and why "custom" matters more than "complete".
date: 2026-12-09
tags: [checklists, service reports, field app]
---

Every service company has a checklist somewhere. On paper in the truck, as a form in the office, as a habit in a senior technician's head. And almost every company has the same complaint about it: it doesn't get filled in. Not on the hot days, not on the day the route ran long, not by the new hire who didn't know it existed.

The problem is rarely the technician. It's the checklist — too long, in the wrong place, asking for things in the wrong form. Here's how to design one that gets done, what it should capture for the trades we see most, and how to build it so the office can change it without a meeting.

## Why the checklist matters more than it looks

A completed checklist is four things at once:

- **The service report.** Text the customer "Treated the perimeter, replaced two bait stations, no activity at the back fence" and they know what they paid for. A quarterly program renews on those texts.
- **Your defence.** The pool turned green, the AC failed a week after the tune-up, the dog got out. "Here are the readings and photos from the last four visits, time-stamped" ends most of those conversations.
- **The early warning.** A filter pressure that's crept from 12 to 24 psi over three visits is a filter clean you can sell *before* it's an emergency call.
- **Training.** A checklist is the senior tech's judgment written down. A new hire with a good checklist is competent on day three.

None of that happens if it's a chore. So the design goal isn't "capture everything" — it's **under two minutes, on the phone, at the stop.**

## Use the right kind of field

A checklist that's all free text is a checklist nobody fills in. Most of what a technician records is a number, a yes/no, or a choice — and each wants a different control:

| What you're recording | Field to use | Why |
| --- | --- | --- |
| A reading with a normal range (pH, chlorine, refrigerant pressure, filter psi) | **Stepper** or **slider** with a unit, min/max and an *ideal range* | Two taps instead of typing; out-of-range values are highlighted on the spot |
| A quantity you added (tabs, gallons, bags) | **Stepper** with a step size | Counts the inventory you used, feeds the invoice |
| A yes/no task (baskets emptied, breaker reset, gate locked) | **Toggle** | One tap, visible gaps |
| One choice from a short list (equipment condition: OK / Watch / Needs repair) | **Chips** or **selector** | Forces a decision, no spelling |
| A condition at a glance (water clarity, system health) | **Stoplight** (green / amber / red) | Reads instantly on the report and in history |
| A measurement without a range (gallons pumped, hours) | **Number** with a unit | Keeps the keyboard numeric |
| A photo the customer or you will want (before/after, the problem, the bait station) | **Photo**, required where it matters | Settles disputes; sells the repair |
| Customer sign-off on site | **Signature** | For installs, deliveries, anything with a walkthrough |
| Something that genuinely needs words | **Text** or **textarea**, optional, *last* | Keep to one or two per checklist |

The rule of thumb: if the technician has to think about how to phrase it, you've chosen the wrong field.

## Make the right things required

"Required" is a blunt tool; use it on the three or four items that you'd actually want to chase a technician for — the readings that drive the chemistry, the before/after photos on a repair, the signature on an install. Everything else should be quick to fill in and quick to skip. A checklist with twelve required fields gets twelve guesses.

Ideal ranges are the gentler version of required: the tech enters pH 7.9 and the field is highlighted as out of range — nobody's blocked, but it isn't invisible either.

## Build per service, not per company

The weekly pool checklist and the green-to-clean checklist are different jobs; the AC tune-up and the furnace tune-up are different jobs. One master checklist with "N/A" everywhere trains technicians to tap through. Attach a checklist to each **service type** instead, so the right one opens by itself when the technician starts the stop. Start from a trade template (most software, ours included, ships them) and cut it down to what *your* company actually does; the best checklists are shorter than the template.

![The checklist builder: sections, each field's type and range, required flags, and the version history on the right.](/screens/web-checklist-builder.jpg)

## Let the office change it without a deploy

The checklist will change: you'll add cyanuric acid when the summer sun eats your chlorine, drop a field nobody uses, make the water photo required after a dispute. That has to be a five-minute edit in Settings, not a request to whoever set the software up — and it should be **versioned**, so a visit done in August is reported against the August checklist, and you can see what changed and roll back.

In practice that means: sections you can reorder, a field type you pick from a list, ranges and options you type in, and a "Save as new version" button. If your current tool can't do that, the checklist will quietly stop matching the job, and then it will quietly stop being filled in.

## What it looks like on the phone

The technician taps the stop, the checklist for that service opens, readings are steppers and sliders, toggles for the tasks, a photo button, and a Complete button at the bottom. Out-of-range readings are highlighted. Under two minutes. When the job is marked done the customer gets the job-done text, and the readings, photos and notes sit on the visit in their record.

![The same checklist on the technician's phone: readings, toggles, photos, and Mark Job Complete.](/screens/mobile-checklist.png)

## Starting points by trade

- **Pool:** free & total chlorine, pH, alkalinity (ranges); clarity (stoplight); chemicals added (steppers); baskets/filter (toggles); filter psi (number, flag above your threshold); water photo (required).
- **HVAC tune-up:** supply/return temps and delta (numbers); refrigerant pressures (ranges); capacitor reading (number); filter changed, drain flushed, contacts tightened (toggles); condenser photo before/after; recommendation (selector: none / watch / quote).
- **Pest control:** target pests (chips); product, amount, areas treated (selector + steppers); bait stations checked/replaced (stepper); activity level (stoplight); exterior photos; customer notes.
- **Lawn:** mowed/edged/blown (toggles); height setting (chips); issues seen — fungus, grubs, irrigation (chips); photo of any issue; recommendation.
- **Cleaning:** room-by-room toggles grouped by section; supplies low (chips); damage noticed (photo + text); key returned (toggle).
- **Mobile grooming / salon:** services done (chips); products used (chips); condition notes (textarea, optional); after photo with client's okay (photo); rebooked (toggle).

Each of those is a starting template. The one that works is the one your best technician trims to the eight things they actually check.

Servienza's [checklists](/features#field) work this way — eleven field types, ideal ranges, required flags, per-service-type, versioned, edited in Settings, filled in on the phone — but the design rules are the same whatever you use: short, typed fields, the right things required, one checklist per service, and changeable by the office in five minutes.

*Related: [How to set up recurring pool service routes](/blog/recurring-pool-service-routes) · [The follow-up is where the money is](/blog/why-follow-ups-make-you-money)*
