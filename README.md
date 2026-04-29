# CareOps

CareOps is a B2B healthcare SaaS frontend assignment built with Next.js, React, TypeScript, Tailwind CSS, Zustand, Firebase, React Hook Form, Zod, and Recharts. It simulates an internal healthcare operations platform used by care coordinators, clinic operations managers, and clinicians to monitor patients, alerts, analytics, and notifications.

The UI is intentionally minimal and business-focused: neutral surfaces, restrained accent color, clear hierarchy, responsive layouts, reusable components, and practical healthcare workflows.

## Live Assignment Scope

This project covers the requested assignment requirements:

- Firebase Authentication with login and signup
- Protected application routes
- Dashboard/home page
- Analytics page with healthcare operations charts
- Patient management page with grid/list toggle
- Patient details page
- Zustand-based global state management
- Service worker support
- Firebase Cloud Messaging scaffolding
- Working local browser notification fallback
- Typed mock healthcare data
- Responsive B2B SaaS UI
- Clean folder structure and reusable components

## Tech Stack

- **Framework:** Next.js App Router
- **Language:** TypeScript
- **UI:** React + Tailwind CSS
- **State Management:** Zustand
- **Forms:** React Hook Form
- **Validation:** Zod
- **Charts:** Recharts
- **Authentication:** Firebase Authentication
- **Notifications:** Firebase Cloud Messaging architecture + browser notifications
- **Data:** Local typed mock healthcare data

## Features

### Authentication

- Email/password login using Firebase Authentication
- Signup page for creating a Firebase email/password user
- Form validation with React Hook Form and Zod
- Loading, validation, and inline error states
- Session persistence through Firebase auth state
- Protected routes using a client-side auth guard
- Logout action in the app shell
- Developer-friendly fallback when Firebase env vars are missing

### Dashboard

Route: `/dashboard`

- Active patients KPI
- High-risk patients KPI
- Today's appointments KPI
- Open alerts KPI
- Patient and alert trend chart
- Recent activity feed
- Care task panel with priority badges
- Quick actions
- Working "Simulate Critical Alert" notification use case

### Analytics

Route: `/analytics`

- Patient trend over time
- Risk distribution
- Appointment completion vs no-show
- Medication adherence trend
- Alerts by category
- Clinician workload distribution
- Shared analytics filters managed with Zustand

### Patient Management

Route: `/patients`

- Search by patient name, ID, or MRN
- Filter by risk level, status, and assigned doctor
- Sort by recent activity, risk, or upcoming appointment
- Grid/list toggle managed with Zustand
- Responsive card and table-like layouts
- Empty state when filters produce no results

### Patient Details

Route: `/patients/[id]`

- Patient profile summary
- Risk badge
- Assigned clinician and care manager
- Conditions
- Medications
- Allergies
- Latest vitals
- Upcoming appointment
- Insurance and care program status
- Timeline/activity feed
- Patient-not-found state

### Notifications

- Service worker file at `public/firebase-messaging-sw.js`
- Safe client-side service worker registration
- Browser notification permission flow
- Firebase Cloud Messaging token scaffolding
- Foreground notification banner
- Background notification handler scaffold
- Local browser notification fallback
- Notification click routing to `/patients/p-1024`

## Project Structure

```txt
app/
  analytics/
  dashboard/
  login/
  patients/
  settings/
  signup/
  globals.css
  layout.tsx
components/
  charts/
  dashboard/
  forms/
  layout/
  notifications/
  patients/
  ui/
data/
  activities.ts
  alerts.ts
  analytics.ts
  appointments.ts
  patients.ts
lib/
  auth.ts
  firebase.ts
  utils.ts
store/
  analytics-store.ts
  auth-store.ts
  notification-store.ts
  patient-store.ts
  ui-store.ts
types/
  index.ts
public/
  firebase-messaging-sw.js
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment file

Copy the example file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Then fill in the Firebase values.

### 3. Run locally

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

The root route redirects to `/login`.

## Firebase Environment Variables

Required in `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=
```

To get these values:

1. Open the Firebase Console.
2. Create or select a Firebase project.
3. Add a Web App.
4. Copy the Firebase config values into `.env.local`.
5. Enable **Authentication > Sign-in method > Email/Password**.
6. For notifications, open **Project settings > Cloud Messaging > Web Push certificates** and generate a key pair.
7. Use the generated public key as `NEXT_PUBLIC_FIREBASE_VAPID_KEY`.

## Test Credentials

Suggested demo user:

```txt
Email: demo@careops.dev
Password: Demo@123
```

Create this user manually in Firebase Authentication, or use the signup page after Firebase is configured.

If Firebase is not configured, login and signup are disabled and protected pages redirect to `/login`.

## Notification Setup Notes

The app includes both real FCM scaffolding and a guaranteed local notification demo.

For real Firebase Cloud Messaging background notifications:

1. Configure all Firebase env vars in `.env.local`.
2. Add `NEXT_PUBLIC_FIREBASE_VAPID_KEY`.
3. Replace the placeholder values in `public/firebase-messaging-sw.js` with your Firebase web app config.
4. Run the app on `localhost` or HTTPS.
5. Enable browser notification permission from the app.

The local demo fallback works through the **Simulate Critical Alert** button on the dashboard or settings page. It displays an in-app banner and, when permission is granted, a browser notification.

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build locally.

```bash
npm run typecheck
```

Runs TypeScript type checking.

```bash
npm run lint
```

Runs Next.js linting.

## Deployment

Vercel is recommended.

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add all `NEXT_PUBLIC_FIREBASE_*` environment variables in Vercel project settings.
4. Deploy.
5. Create or verify the demo Firebase user.

Do not commit `.env` or `.env.local` with real Firebase credentials.

## Known Limitations

- This is a frontend-focused assignment using local mock healthcare data.
- There is no backend database or admin provisioning workflow.
- Firebase credentials are required for real login/signup.
- Real push notifications require Firebase Cloud Messaging setup, a VAPID key, and service worker Firebase config.
- Notification delivery behavior may vary depending on browser permissions and environment.
