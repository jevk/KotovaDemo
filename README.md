# Kotova cleaning shift demo

Kotova helps a cleaning supervisor fill open shifts without double-booking cleaners. The demo covers daytime shifts for fictional sites and staff. Finnish is the default language. The language picker also offers English and Swedish. The theme follows your system by default, with Light and Dark options in the header.

## Try it

Open [the demo](dist/index.html) in a browser. The checked-in build runs directly from the file. The starting week is **7–13 December 2026**, shown as **Viikko 50 (07.12.2026)** in Finnish. The date in the week label is the Monday of that ISO week.

1. Select the open **Jokirannan klinikka** shift on Monday, 7 December.
2. Select **Matti Meikäläinen**. Kotova shows his overlapping **Vaahterapiha** shift from 10:00 to 12:00 and blocks confirmation.
3. Select **Liisa Mallinen** and confirm the assignment. The Monday coverage counts update immediately. Liisa's earlier shift ends at 09:00, when this one starts.
4. Open **Management** and add a fictional cleaner and site. Return to the planner, choose **New shift**, and select both records. You can also leave the cleaner blank to create an open shift.

Use **Reset demo** in **Management** to restore the seed data. It preserves your language and theme choices.

## Implementation

The demo is a static browser app using TypeScript, HTML, and CSS. The TypeScript model has `Worker`, `Site`, `Shift`, and `Timetable` classes. Workers and sites are stored in separate arrays and shifts reference those objects. The timetable runs the same overlap check for new shifts and assignment changes.

Browser storage keeps the fictional records and preferences on the current browser and origin. The application has no backend, sends no application data over the network, and uses no business system integrations. Enter fictional details when trying the management forms.

To change the TypeScript source and rebuild, run:

```sh
npm ci
npm run build
npm run check
```

## Testing and scope

Verified the TypeScript build and exercised the demo in Chromium at desktop and mobile widths. Browser checks covered all three locales, system theme changes and overrides, ISO week rollover, record creation, overlap recovery, reload persistence, reset, and direct file launch.

The demo covers creating cleaners, sites, and shifts, and assigning, reassigning, or reopening shifts. Edit and delete actions for records, overnight shifts, travel time between sites, and a shared multi-user schedule are outside this demo’s scope.
