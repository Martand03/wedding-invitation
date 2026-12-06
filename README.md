# Aarav & Ananya – Wedding Invitation (React + Vite)

## Run it
```bash
npm install
npm run dev        # open the URL it prints (use your phone on the same Wi-Fi: npm run dev -- --host)
npm run build      # production build in /dist
```

## What to edit
Almost everything lives in **`src/config.js`**:
- names, parents, date, countdown time, calendar button
- every festival card (name, time, venue, colours, dress code)
- reception and venue / map link
- **`whatsappNumber`**: country code + number, digits only (e.g. `'919876543210'`). RSVPs open WhatsApp with the guest's reply typed out.
- **`musicFile`**: leave `''` for the built-in soft melody, or drop an MP3 in `public/music/` and set `'/music/your-song.mp3'`.

### Photos ("Our Story")
1. Put your images in `public/photos/` (portrait, about 800×1000, JPG under 300 KB each is ideal).
2. In `config.js`, set `photo: '/photos/1.jpg'` for each story card. Add or remove cards freely.

### Look and feel
Colours and sizes are CSS variables at the top of `src/styles.css` (`--ink`, `--wine`, `--gold`, `--bg1`, `--bg2`).
Petals/confetti: `src/components/Petals.jsx`. Event icons and card art: `src/art.js`.

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New → Project**, import the repo. Vercel detects Vite automatically
   (build command `npm run build`, output directory `dist`). Click **Deploy**.
3. Or from the terminal: `npx vercel` then `npx vercel --prod`.

Share the Vercel link with your guests. You can add a custom domain in the project settings.
