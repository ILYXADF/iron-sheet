# Iron Sheet

Minimalistic Weightlifting & Powerlifting 1RM program sheet application for iOS, Android, and Web.

- **Guest-first:** No account required to browse programs, enter a 1RM, and view an adapted training sheet.
- **Optional Account:** Sync 1RM history and completed sessions across devices.
- **Disciplines:** Weightlifting & Powerlifting programs organized by movement.

## Default Folder Structure

- `app/(auth)` — Guest / login entry flow
- `app/programs` — Discipline & movement program library
- `app/sheet` — Interactive 1RM-adapted program spreadsheet view
- `components/ui` — Base UI components (shadcn/ui `base-maia` style)
- `components/program` — Program cards, 1RM input bar, and spreadsheet grid
- `hooks` — Custom React hooks (local storage, unit conversion, sync)
- `lib/programs` — Program templates and 1RM percentage/rounding math
- `public/icons` — PWA icons and static assets
