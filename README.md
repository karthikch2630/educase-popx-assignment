# PopX Authentication UI (React + Tailwind CSS)

A clean, modern, mobile-first authentication flow inspired by sleek and minimalist UI designs (similar to popular styles seen in apps like POPxo).  
Built with **React**, **Tailwind CSS** (latest version, no custom config needed), and a simple component-based architecture.

---

## ✨ Features

- ✅ Welcome → Login → Register → Account flow
- ✅ Tailwind CSS utilities (no `tailwind.config.js` required)
- ✅ Floating label inputs with smooth transitions
- ✅ Client-side form validation
- ✅ Shared user state (email & name persistence)
- ✅ Fully responsive (mobile-first design)
- ✅ Clean, organized folder structure
- ✅ No external form libraries (pure React)

---

## 📂 Folder Structure
    src/
    ├── components/
    │   ├── layout/
    │   │   └── ScreenWrapper.jsx
    │   └── ui/
    │       ├── Button.jsx
    │       └── Input.jsx
    │
    ├── components/pages/
    │   ├── Welcome.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   └── Account.jsx
    │
    ├── App.jsx
    ├── main.jsx
    └── index.css

---

## 🧠 App Flow

1. **Welcome Screen**  
   - Buttons for "Create Account" and "Sign In"

2. **Register**  
   - Collect name, email, and password  
   - Real-time validation  
   - Store user data in app state upon success

3. **Login**  
   - Email + password validation  
   - Simulate login (checks against registered data)  
   - Redirect to Account on success

4. **Account**  
   - Displays the registered/logged-in user's name and email

---

## 🧩 State Management

User data is managed centrally in `App.jsx` using React's `useState`:

```js
const [user, setUser] = useState({
  name: "",
  email: "",
});
```
This state is passed as props to relevant pages (Register, Login, Account) for consistency without needing Context or Redux.

## Validation Rules
 Login

    Email: Required + valid format
    Password: Minimum 6 characters

Register

    Name: Required
    Email: Required + valid format
    Password: Minimum 6 characters


## Styling Highlights

    Pure Tailwind CSS utility classes
    Floating labels for a premium feel
    Accent color: Purple (#6C2BD9)
    Smooth transitions and focus states
    Mobile-first responsive layout (stacks perfectly on small screens)