# PopX — Responsive Account & Onboarding UI

<p align="left">
  <a href="https://popx-assignment-pink.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-Vercel-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/Frontend-React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Bundler-Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" /></a>
  <a href="https://reactrouter.com/"><img src="https://img.shields.io/badge/Routing-React_Router_7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 7" /></a>
</p>

A responsive onboarding and account management interface implementation based on PopX UI specifications. Built with React 19, Vite 7, and React Router 7, featuring client-side route handling, form validations, dynamic profile loading, and a mobile-first layout.

---

## ⚡ Key Highlights

* **Client-Side Page Navigation:** Multi-route switching (`/`, `/login`, `/register`, `/account`) using React Router 7 without page reloads.
* **Form Validation Engine:** Custom input validation rules for real-time password length ($\ge 8$ chars) and special character verification.
* **Dynamic Mock Profiles:** Loads randomized user avatars using the Lorem Picsum API alongside local profile state.
* **Dedicated CSS Modularization:** View-specific style sheets separating registration, login, card layouts, and account settings.

---

## 🛠️ Tech Stack & Dependencies

* **Core Framework:** React 19 (`^19.2.0`), React DOM
* **Routing:** React Router DOM 7 (`^7.13.0`)
* **Build System & Dev Server:** Vite 7 (`^7.2.4`)
* **Compiler / Transpilation:** `@vitejs/plugin-react` (Babel / Fast Refresh)
* **Code Quality:** ESLint 9 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## 📁 Repository Structure

```text
popx-assignment/
├── public/
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   └── landing.jsx           # Reusable onboarding card container
│   ├── pages/
│   │   ├── account.jsx           # User profile & account dashboard
│   │   ├── login.jsx             # Existing user sign-in screen
│   │   ├── register.jsx          # Registration form with password checks
│   │   └── welcome.jsx           # Welcome entry point
│   ├── styles/
│   │   ├── account.css           # Profile dashboard layout & styles
│   │   ├── landing.css           # Landing container & base card rules
│   │   ├── login.css             # Signin form layout styles
│   │   ├── mobile.css            # Mobile-first viewport definitions
│   │   ├── register.css          # Form elements & radio button rules
│   │   └── welcome.css           # Intro screen styling
│   ├── App.css
│   ├── App.jsx                   # Route definition & layout wrapper
│   ├── index.css                 # CSS variables & typography reset
│   └── main.jsx                  # React DOM root entry
├── .gitignore
├── eslint.config.js              # ESLint configuration
├── index.html                    # Root HTML document
├── package.json
└── vite.config.js                # Vite build configuration
```

---

## 🧭 Page Routes

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | `Welcome` | Landing view with login and account creation entry points |
| `/login` | `Login` | Sign-in form with local storage persistence check |
| `/register` | `Register` | Full onboarding form with real-time password policy checks |
| `/account` | `Account` | User profile dashboard showing account details and dynamic avatar |

---

## ⚙️ Local Development Setup

### 1. Clone & Install
```bash
git clone [https://github.com/kamranNabil/popx-assignment.git](https://github.com/kamranNabil/popx-assignment.git)
cd popx-assignment
npm install
```

### 2. Start Dev Server
```bash
npm run dev
```
> The local development server will start at **`http://localhost:5173`**.

### 3. Build for Production
```bash
npm run build
```
> Outputs optimized, minified production assets into the `dist/` directory.

---