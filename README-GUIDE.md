# Ivory Bloom — Wedding Website Bundle

Thank you for your purchase! This bundle includes everything you need for your wedding online:

| File | What it is |
|---|---|
| `index.html` | Your full one-page wedding website |
| `save-the-date.html` | Save-the-date card page (with "Add to calendar") |
| `invitation.html` | Digital invitation page |
| `rsvp.html` | Stand-alone RSVP page |
| `styles.css` | All colors, fonts and layout |
| `script.js` | Countdown, RSVP form, calendar, theme switcher |
| `favicon.svg` | Browser tab icon |

Keep all files in the **same folder**.

---

## 1. Open it
Double-click `index.html`. It opens in your browser. No installation needed.

## 2. Change the names, date and text
Open any `.html` file in a text editor (Notepad, VS Code, TextEdit in plain-text mode). Use Find & Replace to swap:
- `Amelia` → your name
- `Noah` → your partner's name
- `June 12, 2027` → your wedding date
- `The Willow Garden Estate` and `24 Lakeview Road` → your venue

Then open `script.js` and edit the **CONFIG** block at the top:
- `weddingDate` — powers the countdown and the calendar download
- `eventTitle` and `eventLocation` — used in the calendar file

## 3. Choose your colors
Three themes are included: **ivory** (sage and gold), **blush**, and **midnight**.
- In `script.js`, change `defaultTheme` to `"ivory"`, `"blush"` or `"midnight"`.
- To hide the little color dots from guests, set `showThemeSwitcher: false`.
- To create your own colors, edit the color variables at the top of `styles.css`.

## 4. Add your photos
In `index.html`, find the two places that say "Your photo here". Add your photo to the folder (for example `photo1.jpg`), and add this to that element:

`style="background-image:url('photo1.jpg')"`

Compress photos first so the site loads fast (aim for under 300 KB each).

## 5. Make the RSVP form work
The form starts in **demo mode**: it shows a thank-you message but does not send anything.

To receive real replies:
1. Create a free form at **formspree.io** (or a similar service).
2. Copy your form link.
3. Paste it into `formEndpoint` in `script.js`.

Replies will arrive in your email inbox.

## 6. Add your map and registry links
- Venue map: in Google Maps, choose Share → Embed a map, and paste the `<iframe>` code in place of "Paste your Google Maps embed here".
- Registry: replace each `href="#"` in the Registry section with your real links.
- Directions button: replace `href="#"` with your Google Maps link.

## 7. Put it online (free)
Upload the folder to **Netlify**, **Vercel** or **GitHub Pages**. You'll get a link you can share with your guests. Share `save-the-date.html` first, `invitation.html` later, and your main website link on the invitation.

## 8. Print or save as PDF
Open `save-the-date.html` or `invitation.html`, press **Ctrl/Cmd + P**, and choose "Save as PDF".

---

## Fonts
Cormorant Garamond and Jost are free Google Fonts (Open Font License) and are loaded online.

## License
For personal use for one wedding. Please don't resell or redistribute the files.

## Need help?
Message me through Etsy and I'll be happy to help!
