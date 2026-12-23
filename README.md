# Alka Singh: profile website

A free, static website. There is no build step, database or paid service.

| File | What it is |
| --- | --- |
| `content.js` | **All the text on the site. This is normally the only file to edit.** |
| `assets/` | The portrait and the "AS" browser icon |
| `index.html` | Page shell, plus the title and description shown by search engines and link previews |
| `styles.css`, `script.js` | Design and page building |
| `CNAME` | Connects the site to alkasingh.in. Do not delete or rename it. |

## Update the site

1. Open `content.js` and change the text between the quotation marks. Keep the quotation marks and commas. An empty value (`""`) or empty list (`[]`) hides that item or section.
2. Check it by opening `index.html` in a browser. If the page is blank, a quotation mark or comma is probably missing.
3. Publish it: on GitHub, open `content.js`, click the pencil icon, make the change and choose **Commit changes**. The live site updates within a few minutes. From a computer with Git, run `git add -A && git commit -m "Update content" && git push`.

If the role or school changes, also update the title and descriptions at the top of `index.html`.

## Photos

- **Portrait:** add the new photo to `assets/` (about 1000 × 1250 pixels, under 300 KB), then update `portrait` in `content.js`. With `src: ""`, the site shows an "AS" monogram instead.
- **Gallery:** add photos to `assets/`, then list them under `gallery` in `content.js`. The section and photo viewer appear on their own. Get consent before publishing photos of children, and remove location data from the files.

## Contact details

`email`, `phone` and `officeHours` under `contact` in `content.js` appear only when filled in. Everything in this repository is public, including its history, so never add a home address, private phone number, date of birth or ID number.

## Other settings

- **Main facts:** the short profile and the structured data in `index.html` are what search engines read first. Update them when the role, school or main achievements change.
- **Long lists:** `show` in `content.js` sets how many items appear before "Show all".
- **Visitor counts (optional, free):** create an account at goatcounter.com, then put the site code in `analytics.goatcounter` in `content.js`.
