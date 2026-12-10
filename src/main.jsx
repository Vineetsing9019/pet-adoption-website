import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './PawFriends.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './Home.jsx'
import Pets from './Pets.jsx'
import Details from './Details.jsx'
import Login from './Login.jsx'
import Register from './Register.jsx'
import MyRequests from './MyRequests.jsx'
import AddPet from './AddPet.jsx'
import UpdatePet from './UpdatePet.jsx'
import AdminRequests from './AdminRequests.jsx'
import AboutUs from './AboutUs.jsx'
import ContactUs from './ContactUs.jsx'
import NotFound from './NotFound.jsx'

// All the pages (routes) of the app
const routerArray = createBrowserRouter([
  {
    path: '',
    element: <App />,          // navbar + footer, the page shows in <Outlet />
    children: [
      { path: '', element: <Home /> },
      { path: 'pets', element: <Pets /> },
      { path: 'details/:id', element: <Details /> },   // e.g. /details/3
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'my-adoptions', element: <MyRequests /> },
      { path: 'add-pet', element: <AddPet /> },
      { path: 'update-pet/:id', element: <UpdatePet /> },
      { path: 'admin-requests', element: <AdminRequests /> },
      { path: 'aboutus', element: <AboutUs /> },
      { path: 'contactus', element: <ContactUs /> },
      { path: '*', element: <NotFound /> },
    ],
  },
], { basename: import.meta.env.BASE_URL })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routerArray} />
  </StrictMode>
)
