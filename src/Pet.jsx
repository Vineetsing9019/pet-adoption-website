import { NavLink } from 'react-router-dom'
import { imageUrl } from './data'
import StatusBadge from './StatusBadge'

// One pet card. The parent sends the pet as a prop: <Pet obj={pet} />
export default function Pet(props) {
  const pet = props.obj;

  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4">
      <div className="card h-100 pf-card">
        <img src={imageUrl(pet.image)} className="card-img-top pf-card-img" alt={pet.name} />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-1">
            <h5 className="card-title mb-0">{pet.name}</h5>
            <StatusBadge status={pet.status} />
          </div>
          <p className="text-muted small mb-2">{pet.breed} · {pet.category}</p>
          <p className="small mb-3">{pet.gender} · {pet.age}</p>
          <p className="pf-tag mb-2">FREE ADOPTION · #PAWSITIVITY</p>
          <NavLink to={`/details/${pet.id}`} className={"btn mt-auto " + (pet.status === "AVAILABLE" ? "btn-warning fw-semibold" : "btn-outline-primary")}>
            {pet.status === "AVAILABLE" ? "Adopt Now" : "View Details"}
          </NavLink>
        </div>
      </div>
    </div>
  )
}
