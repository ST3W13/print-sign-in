# Print Sign-In

Make a blank attendance sheet for a workshop, meeting, or community event. No account, upload, or spreadsheet required.

## Use it

1. Set the title, date, and location.
2. Choose A4 or US Letter and 5–24 blank rows. Add organization and arrival time columns if useful.
3. Choose **Print / Save PDF**. Disable browser headers and footers and use 100% scale for best results. Print another copy if you need more rows.

The browser generates the sheet. No entries are stored or transmitted. After printing, handle completed sheets according to your organization's privacy practices.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1`, then open `http://localhost:8000`. Any static host also works. No runtime dependencies.

Run unit tests with `node --test`. Licensed under MIT.
