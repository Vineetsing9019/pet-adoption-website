import { useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { loggedInUser } from './data'

export default function App() {
  const location = useLocation(); // re-draw the navbar every time the page changes (after login / logout)

  // On a phone: close the menu after a link is tapped
  useEffect(() => {
    document.getElementById('menu')?.classList.remove('show');
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const navigate = useNavigate();
  const user = loggedInUser();          // null when nobody is logged in
  const isAdmin = user?.role === 'ROLE_ADMIN';
  const isUser = user?.role === 'ROLE_USER';

  function doLogout() {
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    navigate('/login');
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark pf-navbar sticky-top">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            🐾
            Paw Friends
          </NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
            aria-controls="menu" aria-expanded="false" aria-label="Open menu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/pets">Adopt Pets</NavLink></li>
              {isUser &&
                <li className="nav-item"><NavLink className="nav-link" to="/my-adoptions">My Adoptions</NavLink></li>
              }
              {isAdmin &&
                <>
                  <li className="nav-item"><NavLink className="nav-link" to="/add-pet">Add Pet</NavLink></li>
                  <li className="nav-item"><NavLink className="nav-link" to="/admin-requests">Adoption Requests</NavLink></li>
                </>
              }
              <li className="nav-item"><NavLink className="nav-link" to="/aboutus">About Us</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/contactus">Contact</NavLink></li>
            </ul>
            <div className="d-flex align-items-center gap-2">
              {user ?
                <>
                  <span className="text-white small">
                    Hi, <strong>{user.name}</strong> {isAdmin && <span className="badge bg-light text-dark ms-1">Admin</span>}
                  </span>
                  <button className="btn btn-outline-light btn-sm" onClick={doLogout}>Logout</button>
                </>
                :
                <>
                  <NavLink className="btn btn-outline-light btn-sm" to="/login">Login</NavLink>
                  <NavLink className="btn btn-light btn-sm" to="/register">Register</NavLink>
                </>
              }
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="pf-footer text-center py-3 mt-5">
        &copy; 2026 Paw Friends | Free Animal Adoption Website<br />🐾 Adopt • Love • Care 🐾
      </footer>
    </div>
  )
}
