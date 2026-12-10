import { useState } from 'react'
import { Navigate, NavLink } from 'react-router-dom'
import { getList, imageUrl, loggedInUser, resetData, saveList } from './data'
import StatusBadge from './StatusBadge'

export default function AdminRequests() {
  const user = loggedInUser();
  const [requests, setRequests] = useState(getList('requests'));
  const [pets, setPets] = useState(getList('pets'));
  const [show, setShow] = useState('PENDING');      // which tab is open
  if (user?.role !== 'ROLE_ADMIN') return <Navigate to="/login" />;   // only admin

  const users = getList('users');
  const shown = requests
    .filter(r => show === 'ALL' || r.status === show)
    .sort((a, b) => b.date.localeCompare(a.date));

  // Save both lists and refresh the page
  function save(newRequests, newPets) {
    saveList('requests', newRequests);
    saveList('pets', newPets);
    setRequests(newRequests);
    setPets(newPets);
  }

  // Approve: request APPROVED, pet ADOPTED, other requests for the same pet REJECTED
  function approve(request) {
    const newRequests = requests.map(r => {
      if (r.id === request.id) return { ...r, status: 'APPROVED' };
      if (r.petId === request.petId && r.status === 'PENDING') return { ...r, status: 'REJECTED' };
      return r;
    });
    const newPets = pets.map(a => a.id === request.petId ? { ...a, status: 'ADOPTED' } : a);
    save(newRequests, newPets);
  }

  // Reject: request REJECTED, pet AVAILABLE again (if nobody else is waiting)
  function reject(request) {
    const newRequests = requests.map(r => r.id === request.id ? { ...r, status: 'REJECTED' } : r);
    const othersWaiting = newRequests.some(r => r.petId === request.petId && r.status === 'PENDING');
    const newPets = pets.map(a =>
      a.id === request.petId && a.status === 'PENDING' && !othersWaiting ? { ...a, status: 'AVAILABLE' } : a);
    save(newRequests, newPets);
  }

  function doReset() {
    if (window.confirm('Put all pets, users and requests back to the starting data?')) {
      resetData();
      setRequests(getList('requests'));
      setPets(getList('pets'));
    }
  }

  const tabs = ['PENDING', 'APPROVED', 'REJECTED', 'ALL'];

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Adoption Requests</h2>

      <ul className="nav nav-pills pf-pills mb-3">
        {tabs.map(t =>
          <li key={t} className="nav-item">
            <button className={'nav-link' + (show === t ? ' active' : '')} onClick={() => setShow(t)}>
              {t.charAt(0) + t.slice(1).toLowerCase()}
              {' '}({t === 'ALL' ? requests.length : requests.filter(r => r.status === t).length})
            </button>
          </li>
        )}
      </ul>

      {shown.length === 0 && <p className="text-muted py-4">No requests here.</p>}

      {shown.map(r => {
        const pet = pets.find(a => a.id === r.petId);
        const person = users.find(u => u.id === r.userId);
        return (
          <div key={r.id} className="pf-box d-flex flex-wrap gap-3 align-items-center mb-3">
            <img src={imageUrl(pet?.image)} alt="" className="pf-thumb" />
            <div className="flex-grow-1">
              <div className="d-flex gap-2 align-items-center flex-wrap">
                <h5 className="mb-0">
                  {pet ? <NavLink to={`/details/${pet.id}`}>{pet.name}</NavLink> : 'Deleted pet'}
                </h5>
                <StatusBadge status={r.status} />
              </div>
              <p className="small text-muted mb-1">
                By <b>{person?.name}</b> ({person?.email}, {person?.phone}) on {r.date}
              </p>
              <p className="small mb-0">"{r.message}"</p>
            </div>
            {r.status === 'PENDING' &&
              <div className="d-flex gap-2">
                <button className="btn pf-btn" onClick={() => approve(r)}>Approve</button>
                <button className="btn btn-outline-danger" onClick={() => reject(r)}>Reject</button>
              </div>
            }
          </div>
        )
      })}

      <button className="btn btn-link text-muted small mt-3 px-0" onClick={doReset}>Reset demo data</button>
    </div>
  )
}
