# 🐾 Paw Friends: Pet Adoption Website (React)

A pet adoption website made with **React**. Visitors browse 20 pets (dogs, cats, birds, a rabbit and cows),
search them, and after logging in send an adoption request. The shelter admin adds pets and approves or rejects requests.

### 🌐 [Open it live](https://vineetsing9019.github.io/pet-adoption-website/)

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-ca4245?logo=reactrouter&logoColor=white)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5-7952b3?logo=bootstrap&logoColor=white)

![Home](screenshots/home.png)

> First version was plain HTML + CSS + Bootstrap (5 pages). It is now rebuilt in React with the same pages,
> pets and design, and every button works. The HTML version is still in the git history.

This is the **front end only**. There is no backend: the data starts from `src/data.js` and is saved
in the browser with `localStorage`.

## Demo logins

| Role | Email | Password |
|---|---|---|
| Admin | vineet@gmail.com | vineet@123 |
| User | amit@gmail.com | amit@123 |

All 10 users follow the same pattern: `name@gmail.com` / `name@123`
(amit, priya, sneha, rohit, pooja, karan, neha, suresh, anjali). You can also register a new account.

## Pages

| Page | What it does |
|---|---|
| Home | "Find Your Best Friend" hero, numbers, Why Adopt? (each box opens that type of pet), pets waiting for a home |
| Adopt Pets | 20 pet cards, search by name or breed, filter by type and status |
| Pet details | Photo and info. Visitor: Login to Adopt. User: write why you want to adopt and send the request. Admin: Update / Delete |
| Register / Login | Form checks (React Hook Form), duplicate email blocked, wrong password message |
| My Adoptions | The user's requests with status: Pending / Approved / Rejected |
| Add Pet / Update Pet | Admin form with validation |
| Adoption Requests | Admin: tabs Pending / Approved / Rejected / All, Approve or Reject, reset demo data |
| Contact | Message form with thank-you screen, shelter details, Google Map |
| About Us | What the site does and who can do what |

## React topics used

| Topic | Where |
|---|---|
| Components and props | `Pet.jsx` (card gets `obj` prop), `StatusBadge.jsx`, `PetForm.jsx` (used by Add and Update) |
| useState | every page (search, filters, forms, lists) |
| useEffect with dependency list | `Pets.jsx` filters again when search, type or status changes; `App.jsx` closes the phone menu on page change |
| React Router | `main.jsx` (createBrowserRouter, child routes), `App.jsx` (NavLink, Outlet) |
| URL params and state | `useParams` in `Details.jsx`, `useSearchParams` in `Pets.jsx`, `useLocation` in `Login.jsx` (go back to the pet after login) |
| useNavigate / Navigate | after login, add, update, delete; protecting user and admin pages |
| Forms | `Login.jsx`, `ContactUs.jsx` (useState), `Register.jsx` and `PetForm.jsx` (React Hook Form) |
| Conditional rendering | navbar and pet page change for visitor, user and admin |
| Lists with map() and key | pet cards, requests, categories |
| localStorage | `data.js` (getList, saveList), login details |

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Screenshots

| Adopt Pets | Pet details | Admin | Phone |
|---|---|---|---|
| ![](screenshots/pets.png) | ![](screenshots/details.png) | ![](screenshots/admin.png) | ![](screenshots/phone.png) |

Pet photos: Wikimedia Commons and the Dog API (dog.ceo), free to use.

---
Vineetsing Girase · [GitHub](https://github.com/Vineetsing9019)
