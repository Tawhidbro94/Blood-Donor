# Blood Donor

A React single page app where people register as blood donors and search for donors by blood group and city.
Pages: Home, Register as Donor (login required), Find Donor, Login / Signup (email and password).

## Run it (2 steps)

Needs Node.js 20 or newer. Open a terminal inside this folder.

1. `npm install`
2. `npm run dev`, then open http://localhost:5173

It works right away in **demo mode**: sign up and login are saved in your browser.
To use real Firebase Authentication, follow the next section. The app switches to Firebase automatically.

## Optional: use real Firebase (free, about 3 minutes)

1. Go to https://console.firebase.google.com > Add project.
2. Build > Authentication > Get started > Sign-in method > enable **Email/Password**.
3. Project settings (gear icon) > Your apps > Web (`</>`) > register the app.
4. Copy `apiKey`, `authDomain`, `projectId`, `appId` into the `.env` file. Restart `npm run dev`.
5. When deploying (e.g. Vercel), add the same four `VITE_FIREBASE_*` variables there, and add your site's domain under Authentication > Settings > Authorized domains.

## Where each requirement is

| Requirement | File (inside `src`) |
|---|---|
| Vite project | ../vite.config.js |
| Controlled inputs | pages/RegisterDonor.jsx, pages/FindDonor.jsx, pages/Auth.jsx |
| Form validation | lib/validate.js |
| Props and children | components/PageSection.jsx, DonorCard.jsx, FormField.jsx |
| useState | App.jsx, pages/RegisterDonor.jsx, pages/FindDonor.jsx |
| useEffect | App.jsx (saving donors), AuthContext.jsx, PageSection.jsx |
| Routing, protected route | App.jsx, components/ProtectedRoute.jsx, Layout.jsx |
| Tailwind and shadcn/ui | index.css, components/ui |
| Firebase Authentication | lib/firebase.js, context/AuthContext.jsx, pages/Auth.jsx |

## Debugging practice

1. **Mutating state.** In `addDonor`, use `donors.push(donor)` instead of a new array: the list does not update.
2. **Missing prop.** In `App.jsx`, remove `onAdd` from `RegisterDonor`: submitting throws "onAdd is not a function".
3. **Missing key.** In `FindDonor.jsx`, remove `key={d.id}` and read the console warning.
4. **Controlled input.** Remove `onChange` from a field in `RegisterDonor.jsx`: you can no longer type.
