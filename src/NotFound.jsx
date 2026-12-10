import { NavLink } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4">404</h1>
      <p>This page does not exist.</p>
      <NavLink to="/" className="btn pf-btn">Go Home</NavLink>
    </div>
  )
}
