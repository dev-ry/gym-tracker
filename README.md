# Gym Plan app

A workout planner: Pull / Push / Legs workouts grouped by muscle and part of the muscle, a saved routine,
logging with "last time" and current weight, and a separate saved profile for each person.

## How the project is laid out

```
gym-plan-app/
  www/                  the app itself. Everything in here is what Capacitor will later package for the phone
    index.html          the page structure
    style.css           how it looks
    app.js              all the logic: exercises, workouts, routine, saving, accounts, syncing
    config.js           YOUR Supabase address and public key go here
    vendor/supabase.js  the Supabase library (a copy, so the app doesn't need to download it)
  supabase/schema.sql   the database table and the rules that keep each person's data private
  package.json          lets you start a local web server with "npm start"
```

## Step 1: run it on your laptop

1. Install Node.js (the LTS version) from https://nodejs.org if you don't have it. To check, open PowerShell and run `node -v`.
2. In PowerShell:
   ```
   cd $HOME\Documents\gym-plan-app
   npm start
   ```
3. Open http://localhost:5173 in your browser.

It works right away without an account ("guest" mode, saved in the browser). The line at the top will say
"Accounts are off" until you finish step 2.

## Step 2: create your Supabase project

1. Create a free account at https://supabase.com and make a **New project**. Pick any name and region, and save
   the database password somewhere (the app never needs it).
2. Open **SQL Editor**, paste in everything from `supabase/schema.sql`, and press **Run**.
   This creates the table and the rules that stop people from seeing each other's data.
3. Find your project's **URL** and its public key. They are on the project's API settings (or behind the **Connect**
   button). The public key is called the **anon** or **publishable** key. Copy both into `www/config.js`.
   **Never use the `service_role` or `secret` key in the app.** Anyone who gets that key bypasses all the privacy rules.
4. Optional, while you are testing: under **Authentication**, in the email provider settings, you can turn off
   "Confirm email" so new accounts work immediately. Leave it on if you want people to verify their address.
5. Reload http://localhost:5173. The top of the page should now offer **Sign in**.

## Step 3: try it

1. Create an account, log an exercise, and watch the status line at the bottom change to "Saved to your account."
2. In Supabase, open **Table Editor** and click `user_data`. You should see one row with your data.
3. Sign out and create a second account. It should start empty, and the first account's data should stay untouched.

## How profiles work

- Each person has their own account (email and password) and their own row in `user_data`.
- The database rule `auth.uid() = user_id` means a signed-in person can only read and write their own row.
- The phone also keeps a copy per person, so the app still works with no signal. When you sign out, that copy
  is removed from the phone (it is safe in the account), so people sharing a phone don't see each other's data.
- Without an account the app saves only on that device ("guest"). When a guest signs in for the first time it
  asks whether to move that guest data into the new profile.

## What comes next

1. Install the app on a phone with Capacitor (Android can be built right on Windows; iPhone needs a cloud Mac build and Apple's developer membership).
2. Password reset and sign in with Google or Apple.
3. Split the saved data into proper tables (exercises, workout logs) instead of one JSON row.
