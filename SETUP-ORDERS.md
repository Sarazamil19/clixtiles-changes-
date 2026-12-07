# Connect orders to your dashboard (one-time, about 10 minutes)

Orders are saved in **Supabase**, a free online database. You create the account; everything else is already built.

## 1. Create your free Supabase project
1. Go to **supabase.com** → **Start your project** → sign up (Google sign-in is fine).
2. Click **New project**. Name: `clix-tiles`. Choose a database password (save it somewhere safe). Region: **Frankfurt (eu-central)** or the closest to Jordan.
3. Wait about 2 minutes while it sets up.

## 2. Create the orders table
1. In the left menu open **SQL Editor** → **New query**.
2. Open `supabase/setup.sql` from this repo and copy everything.
3. Paste it into the editor. Near the bottom, replace `YOUR-EMAIL@example.com` with **your email**.
4. Press **Run**. You should see "Success. No rows returned".

## 3. Create your dashboard login
1. Left menu → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter the **same email** as in step 2, choose a password, and tick **Auto Confirm User**.
3. Left menu → **Authentication** → **Sign In / Providers** → turn **off** “Allow new users to sign up”. (Only you should be able to log in.)

## 4. Connect the website
1. Left menu → **Project Settings** → **API** (or **Data API**).
2. Copy the **Project URL** and the **anon public** key.
3. Send both to Claude, or paste them yourself into `src/app/data/config.ts`:
   ```ts
   export const SUPABASE_URL = 'https://xxxx.supabase.co'
   export const SUPABASE_ANON_KEY = 'eyJhbGciOi...'
   export const ORDER_EMAIL = 'you@example.com'
   ```
   The anon key is safe on the website — the database rules only let visitors *add* orders.
   Never share the **service_role** key.

## 5. Try it
1. Place a test order on the site → you land on the confirmation page.
2. Open your site link with **#admin** at the end (e.g. `https://your-site.com/#admin`), sign in → the order is there.
3. **Email alerts:** the first order sends you an email from FormSubmit asking you to **activate**. Click it once; every order after that is emailed to you.

## Using the dashboard
- **Orders**: newest first. Filter by status, search by name, phone or order number. Tap an order to see the customer, address, items, and Call / WhatsApp buttons. Change the status from the coloured dropdown — the customer sees it on their order page.
- **Customers**: everyone who ordered, with how many orders and how much they spent.
- The list refreshes every minute; press ↻ to refresh now.
