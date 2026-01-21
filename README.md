# Rock Paper Scissors — Browser Game

A small Rock Paper Scissors game built with HTML/CSS/JavaScript. Features:

- Clean responsive UI with animations
- Keyboard support (R/P/S, Enter/Space)
- Supabase integration (auth + leaderboard)

Files in this repo:
- `index.html` — main page
- `style.css` — styles
- `app.js` — game logic and Supabase wiring
- `supabase-init.js` — placeholder for your Supabase URL / anon key (fill this before using Supabase features)
- `images/` — images used for rock/paper/scissors

How to run locally
1. (Optional) Run a simple server from the project folder:

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

2. Open `index.html` in your browser for a quick preview.

Using Supabase
- Edit `supabase-init.js` and add your `SUPABASE_URL` and `SUPABASE_ANON_KEY` from the Supabase dashboard.
- Create a `leaderboard` table (see the SQL in the project notes or the app instructions).

License
- MIT
