# KADIJ Ledger: putting it live

KADIJ's stock, sales, expenses and profit tracker. It is one page (`index.html`) plus a few setup files.
Data is saved in **Google Firebase** (the free plan is enough), and everyone signs in with an email and password.

| File | What it is |
| --- | --- |
| `index.html` | The app |
| `config.js` | Your Firebase settings (you fill this in) |
| `firestore.rules` | Who may read and change the data |
| `firebase.json` | Settings for Firebase (rules, optional hosting) |
| `vercel.json` | Settings for Vercel hosting |
| `favicon.svg` | Browser tab icon |

Until `config.js` is filled in, the app runs in **preview mode**: everything works, but nothing is saved.

---

## 1. Create the Firebase project (about 10 minutes)

1. Go to <https://console.firebase.google.com> and sign in with the company Google account.
2. **Add project** → name it `kadij-ledger` → you can turn Google Analytics off → **Create**.
3. **Build → Firestore Database → Create database** → location **asia-south1 (Mumbai)** → start in **production mode**.
4. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save**.
5. In Authentication, open **Settings → User actions** and **untick "Enable create (sign-up)"**, so only people you add can have accounts.
6. **Project settings (gear icon) → General → Your apps → Web (`</>`)** → nickname `kadij-ledger` → **Register app**.
   Copy the values in `firebaseConfig` into **`config.js`** and commit the change.

## 2. Add the team's logins

1. **Authentication → Users → Add user**: add Rashid and the working partner, each with a starting password.
2. Open **`firestore.rules`** and make sure both emails are in the list, in lower case.
3. **Firestore Database → Rules** → paste the whole contents of `firestore.rules` → **Publish**.

Anyone not on that list can sign in but sees no data. To remove someone, delete them in Authentication and take their email out of the rules.

## 3. Hosting (Vercel)

The repo is connected to the **Beezy Solutions** team on Vercel, so every push to `main` redeploys automatically.

After the first deploy, add the site's domain in Firebase so sign-in works there:
**Authentication → Settings → Authorized domains → Add domain** → enter the Vercel address (for example `kadij-crm.vercel.app`) and any custom domain such as `ledger.kadij.in`.

## How the numbers work

- **Revenue** = product sales + delivery and add-on charges − discounts
- **Gross profit** = revenue − buying price of the pieces sold
- **Net profit** = gross profit − recurring and one-time expenses − stock written off
- **Stock** = opening stock + stock added − stock written off − pieces sold
- Stock purchases are not expenses. They become product cost when each piece is sold, which keeps monthly profit accurate.
- The partner's profit share (10% to start, set in **Setup**) is worked out on net profit. Add the ₹10,000 basic pay as a recurring expense.
