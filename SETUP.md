# Home Supplies: setup guide

This takes about 30 to 40 minutes the first time. You do not need to write or understand any code, and it costs nothing. The services used (Firebase and GitHub) both have free plans that are far larger than a household will ever use. Firebase's free plan ("Spark") has no credit card and cannot bill you.

You will need: a Google account each (you and your partner), and a free GitHub account for one of you.

**What each file is**

| File | What it does |
|---|---|
| `index.html` | The app itself |
| `config.js` | Your settings: store names and the Firebase details you paste in |
| `firestore.rules` | The lock that lets only the two of you see the list |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Make it install like a normal app and work offline |

---

## Step 0: Try it first (optional, 2 minutes)

Open `index.html` on a computer (double-click it). The app starts in **demo mode**: it works fully, but the list is saved on that device only. Add a few items, mark one as out, go to the "To buy" tab and tick it. That is the whole loop.

## Step 1: Create the shared database (Firebase)

1. Go to <https://console.firebase.google.com> and sign in with your Google account.
2. Click **Create a project**. Name it something like `our-home`. When asked about Google Analytics, switch it **off**. Click **Create project**.
3. In the left menu choose **Build > Firestore Database > Create database**.
   - Pick a location near you (any is fine; if unsure choose the default).
   - Choose **Start in production mode**, then **Create**.
4. In the left menu choose **Build > Authentication > Get started**. Under **Sign-in method** choose **Google**, switch it **Enable**, pick your email as the support email, and **Save**.
5. Click the gear icon next to "Project Overview" > **Project settings**. Scroll to **Your apps** and click the web icon `</>`. Give it any nickname, leave "Firebase Hosting" unticked, and click **Register app**.
6. You will see a block of code containing `apiKey`, `authDomain`, `projectId` and so on. Keep this page open for the next step.

## Step 2: Put your Firebase details in the app

1. Open `config.js` in any text editor (Notepad is fine).
2. Copy each value from the Firebase page into the matching line, between the quotes. For example `apiKey: "AIza...."`. Keep the commas and quotes exactly as they are.
3. Edit the `stores` line if you shop at other places. You can also add stores later inside the app.
4. Save the file.

The `apiKey` is not a password. It only tells the app which project to talk to. The lock in the next step is what keeps your data private.

## Step 3: Lock the database to the two of you

1. In Firebase go to **Firestore Database > Rules**.
2. Delete everything in the box and paste in the contents of `firestore.rules`.
3. Replace `FIRST.PERSON@gmail.com` and `SECOND.PERSON@gmail.com` with the two Google email addresses you will sign in with. Keep the quotes.
4. Click **Publish**.

Do not put real email addresses in the files you upload to GitHub; the rules live only in Firebase.

## Step 4: Put the app online (GitHub Pages, free)

1. Sign in at <https://github.com>. Click **+ > New repository**. Name it, for example, `home-supplies`. Choose **Public** and click **Create repository**. (The page is public; your data is not, because of Step 3.)
2. On the new repository page click **uploading an existing file**. Drag in **all the files from this folder except `SETUP.md` and `firestore.rules`**, then click **Commit changes**.
3. Go to **Settings > Pages**. Under "Branch" choose `main` and `/ (root)`, then **Save**.
4. After a minute the page shows your address, like `https://yourname.github.io/home-supplies/`. Open it to check it loads.

## Step 5: Allow your address to sign in

1. Back in Firebase go to **Authentication > Settings > Authorized domains > Add domain**.
2. Enter only the domain part, for example `yourname.github.io` (no `https://`, no path), and add it.

## Step 6: Install on both phones

1. On each Android phone open your address in **Chrome**.
2. Tap the three-dot menu and choose **Install app** (or **Add to Home screen**).
3. Open it from the home screen and tap **Sign in with Google**. Each of you signs in with the account you put in the rules.

From now on, anything either of you changes appears on the other phone within a moment. If a phone has no signal in the shop, your ticks are kept and sent when it reconnects.

---

## Everyday use

- **Pantry tab**: your list of regular items. Tap an item to mark it *Running low* or *Out*, and to say which store usually has it (PriceSmart, La Montana, Exito or any you add).
- **To buy tab**: everything marked low or out, grouped by store (or switch to *By aisle*). Tap a store at the top to see only what to buy there; items with no store set are shown under every store.
- **Tick the circle** when it is in your trolley. It leaves the list and goes back to *Stocked*. Tapped by mistake? Tap **Undo** at the bottom.
- **Type in the box at the top** of To buy for something that is not in the pantry yet.
- **Share** sends the list as a text message.

## Updating the app later

Replace the files in your GitHub repository (open the file, pencil icon, paste, commit). Phones pick up the new version the next time the app is opened, sometimes after closing and opening it twice.

## If something goes wrong

| What you see | What to do |
|---|---|
| "Sign-in failed (auth/unauthorized-domain)" | Step 5 was missed or the domain is typed wrong |
| "This account is not on the list" | The email is not in the rules (Step 3), or you signed in with a different Google account |
| The app stays in "Demo mode" | `config.js` on GitHub still has empty values (Step 2). Upload the edited file |
| The page is blank or an old version | Close the app fully and reopen it; if it persists, clear Chrome's site data for the address |

## Staying inside the free plan

A household will use well under 1% of Firebase's free daily allowance. Check the current limits at <https://firebase.google.com/pricing> if you ever add many more features. The plan stops service rather than charging you, because no billing account is attached. Do not upgrade the project to a paid plan.
