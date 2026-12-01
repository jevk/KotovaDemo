# Kotova cleaning shift demo

Kotova helps a cleaning supervisor fill open shifts without double-booking cleaners. The demo covers daytime shifts for fictional sites and staff. Finnish is the default language. The language picker also offers English and Swedish. The theme follows your system by default, with Light and Dark options in the header.

## Try it

Open [the demo](dist/index.html) in a browser. The checked-in build runs directly from the file. The starting week is **7–13 December 2026**, shown as **Viikko 50 (07.12.2026)** in Finnish. The date in the week label is the Monday of that ISO week.

1. Select the open **Jokirannan klinikka** shift on Monday, 7 December.
2. Select **Matti Meikäläinen**. Kotova shows his overlapping **Vaahterapiha** shift from 10:00 to 12:00 and blocks confirmation.
3. Clear Matti's selection. Use the search box above the assignment checklist to find **Liisa Mallinen** and **Teppo Testaaja**, select both, then confirm. Their names are saved together and the Monday coverage counts update immediately.
4. Open **Management** and add a fictional cleaner and site. Return to the planner, choose **New shift**, and type in the site and cleaner pickers to find both records. You can also leave the cleaner blank to create an open shift.

New shifts must start from the current time onward. Completed shifts stay visible with their assignments locked. The planner uses Helsinki time.

Use **Reset demo** in **Management** to restore the seed data. It preserves your language and theme choices.

## Implementation

The demo is a static browser app using TypeScript, HTML, and CSS. The TypeScript model has `Worker`, `Site`, `Shift`, and `Timetable` classes. Each shift references a site and a worker array. The timetable checks every assigned worker before saving a shift or a crew change.

Browser storage keeps the fictional records and preferences on the current browser and origin. The application has no backend, sends no application data over the network, and uses no business system integrations. Enter fictional details when trying the management forms.

To change the TypeScript source and rebuild, run:

```sh
npm ci
npm run build
npm run check
```

## Testing and scope

Verified the TypeScript build and exercised the demo in Chromium at desktop and mobile widths. Browser checks covered searchable pickers, crew selection and overlap rejection, saved single-worker assignments, Helsinki time limits, all three locales, theme preferences, ISO week rollover, reset, and direct file launch.

Management supports adding, editing, and deleting cleaners and sites. Deleting a record removes it from Management and new shift pickers. Shifts that already reference the record keep those details. Overnight shifts, travel time between sites, and a shared multi-user schedule are outside this demo’s scope.
