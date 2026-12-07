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

## 6. Email customers when you confirm their order (EmailJS — free, 200 emails a month)
1. Go to **emailjs.com** → **Sign up free**.
2. **Email Services** → **Add New Service** → **Gmail** → **Connect account** → pick the Gmail the emails should come from → **Create service**. Copy the **Service ID**.
3. **Email Templates** → **Create New Template**, then set:
   - **To Email:** `{{to_email}}`
   - **From Name:** `Clix-Tiles`
   - **Reply To:** your email
   - **Subject:** `Your Clix-Tiles order {{order_number}} is confirmed 🎉`
   - **Content** (paste as is):
     ```
     Hi {{to_name}},

     Great news — your Clix-Tiles order {{order_number}} is confirmed!

     {{{items_html}}}

     Subtotal: {{subtotal}}
     Delivery: {{delivery}}
     Total: {{total}}
     Payment: {{payment}}
     {{cliq_note}}

     Delivering to: {{address}}
     We'll contact you shortly with your delivery time.

     Track your order: {{order_link}}

     Thank you for building with us!
     Clix-Tiles
     ```
   **Save**, and copy the **Template ID**.
4. Create a **second template** for your new-order alerts (**Email Templates** → **Create New Template**):
   - **To Email:** `{{to_email}}`
   - **From Name:** `Clix-Tiles Website`
   - **Subject:** `🛒 New order {{order_number}} — {{total}}`
   - **Content:**
     ```
     New order {{order_number}}

     Customer: {{customer_name}}
     Phone: {{phone}}
     Email: {{customer_email}}
     Address: {{address}}
     Notes: {{notes}}
     Payment: {{payment}}

     {{{items_html}}}

     Subtotal: {{subtotal}}
     Delivery: {{delivery}}
     Total: {{total}}
     ```
   **Save**, and copy this **Template ID** too.
5. **Account** → **General** → copy your **Public Key**.
6. Send Claude the 4 values (Service ID, customer Template ID, new-order Template ID, Public Key), or paste them into `src/app/data/config.ts`.

Customers type their email at checkout (it's optional). When you change an order to **Confirmed**, the email goes out automatically. You'll see “Confirmation emailed …” on the order, and a **Resend** button if needed. Orders without an email don't get one — call or WhatsApp them instead.

## Using the dashboard
- **Orders**: newest first. Filter by status, search by name, phone or order number. Tap an order to see the customer, address, items, and Call / WhatsApp buttons. Change the status from the coloured dropdown — the customer sees it on their order page.
- **Customers**: everyone who ordered, with how many orders and how much they spent.
- The list refreshes every minute; press ↻ to refresh now.
