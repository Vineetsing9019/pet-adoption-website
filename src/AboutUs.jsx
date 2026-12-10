export default function AboutUs() {
  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">About Paw Friends</h2>
      <p>
        Paw Friends is a free pet adoption website for the MITU Shelter in Badlapur.
        Dogs, cats, birds, rabbits and even cows wait here for a new family.
        Visitors can browse the pets, and after logging in they can send an adoption request.
        The shelter admin checks every request and approves or rejects it.
      </p>
      <h5 className="mt-4">Who can do what</h5>
      <table className="table">
        <thead><tr><th>Role</th><th>Can do</th></tr></thead>
        <tbody>
          <tr><td>Visitor</td><td>View and search pets, register, contact the shelter</td></tr>
          <tr><td>User</td><td>Send adoption requests, see My Adoptions</td></tr>
          <tr><td>Admin</td><td>Add, update and delete pets, approve or reject requests</td></tr>
        </tbody>
      </table>
      <h5 className="mt-4">Built with</h5>
      <p>React 19, Vite, React Router, React Hook Form and Bootstrap 5. Data is saved in the browser (localStorage).</p>
    </div>
  )
}
