import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { getList } from './data'

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();   // if we came from a pet's page, go back there after login

  function doLogin(event) {
    event.preventDefault();
    const users = getList('users');
    // No backend: check the email and password in the users list
    const user = users.find(u => u.email === email.trim().toLowerCase() && u.password === password.trim());
    if (user) {
      localStorage.setItem('userId', user.id);
      localStorage.setItem('username', user.name);
      localStorage.setItem('role', user.role);
      navigate(location.state?.from || (user.role === 'ROLE_ADMIN' ? '/admin-requests' : '/pets'));
    } else {
      setLoginError('Please provide valid email and password');
    }
  }

  return (
    <div className="container">
      <div className="pf-form-box mx-auto mt-5">
        <form onSubmit={doLogin}>
          <h3 className="mb-3">Login</h3>
          {loginError &&
            <div className="alert alert-danger py-2" role="alert">{loginError}</div>
          }
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input type="email" className="form-control" value={email} required
              onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} required
              onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn pf-btn w-100">Login</button>
          <p className="text-center small mt-3 mb-0">
            New here? <NavLink to="/register">Create an account</NavLink>
          </p>
        </form>
        <div className="pf-hint mt-3">
          <b>Demo logins</b><br />
          Admin: vineet@gmail.com / vineet@123<br />
          User: amit@gmail.com / amit@123
        </div>
      </div>
    </div>
  )
}
