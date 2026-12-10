import { useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import { getList, imageUrl, loggedInUser, nextId, saveList } from './data'
import StatusBadge from './StatusBadge'

export default function Details() {
  const { id } = useParams();               // id from the link /details/3
  const navigate = useNavigate();
  const user = loggedInUser();
  const [pets, setPets] = useState(getList('pets'));
  const [requests, setRequests] = useState(getList('requests'));
  const [message, setMessage] = useState('');
  const [error, setError] = useState(null);

  const pet = pets.find(a => a.id === +id);
  if (!pet) {
    return <div className="container mt-5 text-center"><h4>Pet not found</h4>
      <NavLink to="/pets">Back to pets</NavLink></div>
  }

  // Has this user already asked for this pet?
  const myRequest = user && requests.find(r => r.userId === user.id && r.petId === pet.id);

  function sendRequest(event) {
    event.preventDefault();
    if (message.trim().length < 10) {
      setError('Please write at least 10 characters about why you want to adopt.');
      return;
    }
    const newRequest = {
      id: nextId(requests),
      userId: user.id,
      petId: pet.id,
      date: new Date().toISOString().slice(0, 10),
      status: 'PENDING',
      message: message.trim(),
    };
    const newRequests = [...requests, newRequest];
    const newPets = pets.map(a => a.id === pet.id ? { ...a, status: 'PENDING' } : a);
    saveList('requests', newRequests);
    saveList('pets', newPets);
    setRequests(newRequests);
    setPets(newPets);
    alert('Adoption request sent for ' + pet.name + '!');
  }

  function deletePet() {
    if (window.confirm(`Do you really want to delete '${pet.name}'?`)) {
      saveList('pets', pets.filter(a => a.id !== pet.id));
      saveList('requests', requests.filter(r => r.petId !== pet.id));
      alert('Pet deleted successfully!');
      navigate('/pets');
    }
  }

  return (
    <div className="container mt-4">
      <NavLink to="/pets" className="text-decoration-none">&larr; Back to pets</NavLink>
      <div className="row g-4 mt-1">
        <div className="col-md-6">
          <img src={imageUrl(pet.image)} alt={pet.name} className="img-fluid rounded-4 pf-detail-img" />
        </div>
        <div className="col-md-6">
          <div className="d-flex align-items-center gap-3 mb-2">
            <h2 className="mb-0">{pet.name}</h2>
            <StatusBadge status={pet.status} />
          </div>
          <p className="text-muted">{pet.breed}</p>
          <table className="table table-sm w-auto">
            <tbody>
              <tr><th className="pe-4">Category</th><td>{pet.category}</td></tr>
              <tr><th className="pe-4">Age</th><td>{pet.age}</td></tr>
              <tr><th className="pe-4">Gender</th><td>{pet.gender}</td></tr>
            </tbody>
          </table>
          <p>{pet.description}</p>

          {/* What you see below depends on who is logged in */}
          {!user &&
            <NavLink to="/login" state={{ from: `/details/${pet.id}` }} className="btn btn-warning btn-lg fw-semibold">Login to Adopt {pet.name}</NavLink>
          }

          {user?.role === 'ROLE_ADMIN' &&
            <div className="d-flex gap-2">
              <NavLink to={`/update-pet/${pet.id}`} className="btn pf-btn">Update</NavLink>
              <button className="btn btn-outline-danger" onClick={deletePet}>Delete</button>
            </div>
          }

          {user?.role === 'ROLE_USER' && myRequest &&
            <div className="alert alert-info">
              You requested {pet.name} on {myRequest.date}. Status: <StatusBadge status={myRequest.status} />
            </div>
          }

          {user?.role === 'ROLE_USER' && !myRequest && pet.status !== 'AVAILABLE' &&
            <div className="alert alert-secondary">
              {pet.name} is {pet.status === 'ADOPTED' ? 'already adopted' : 'requested by someone else'}.
            </div>
          }

          {user?.role === 'ROLE_USER' && !myRequest && pet.status === 'AVAILABLE' &&
            <form onSubmit={sendRequest} className="pf-adopt-form">
              <h5 className="fw-bold">Why do you want to adopt {pet.name}?</h5>
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <textarea className="form-control mb-2" rows="3" value={message}
                placeholder="Tell us about your home and why you want to adopt"
                onChange={(e) => { setMessage(e.target.value); setError(null); }}></textarea>
              <button type="submit" className="btn btn-warning fw-semibold">Send Adoption Request</button>
            </form>
          }
        </div>
      </div>
    </div>
  )
}
