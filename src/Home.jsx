import { NavLink } from 'react-router-dom'
import { getList } from './data'
import Pet from './Pet'

export default function Home() {
  const pets = getList('pets');
  const available = pets.filter(p => p.status === 'AVAILABLE');
  const adopted = pets.filter(p => p.status === 'ADOPTED');

  // "Why Adopt?" boxes. Each one opens Adopt Pets with that category.
  const reasons = [
    { icon: '🐶', title: 'Dogs', text: 'Loyal and loving companions.', category: 'Dog' },
    { icon: '🐱', title: 'Cats', text: 'Friendly and playful pets.', category: 'Cat' },
    { icon: '🐰', title: 'Rabbits', text: 'Cute and adorable pets.', category: 'Rabbit' },
    { icon: '🦜', title: 'Birds', text: 'Colourful and cheerful friends.', category: 'Bird' },
    { icon: '🐄', title: 'Cows', text: 'Gentle animals that need a farm home.', category: 'Cow' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="pf-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url(${import.meta.env.BASE_URL}images/hero.jpg)` }}>
        <div className="text-center px-3">
          <h1>Find Your Best Friend</h1>
          <p className="pf-tagline">GIVE HOME - MAKE HOME</p>
          <NavLink to="/pets" className="btn btn-warning btn-lg px-5 fw-semibold">Adopt Now</NavLink>
        </div>
      </section>

      <div className="container">
        {/* Numbers */}
        <div className="row text-center g-3 pf-stats">
          <div className="col-4"><div className="pf-stat"><h3>{pets.length}</h3><span>Pets</span></div></div>
          <div className="col-4"><div className="pf-stat"><h3>{available.length}</h3><span>Available</span></div></div>
          <div className="col-4"><div className="pf-stat"><h3>{adopted.length}</h3><span>Adopted</span></div></div>
        </div>

        {/* Why Adopt? */}
        <h2 className="text-center mt-5 mb-4">Why Adopt?</h2>
        <div className="row g-3 justify-content-center">
          {reasons.map(r =>
            <div key={r.title} className="col-6 col-md-4 col-lg">
              <NavLink to={`/pets?category=${r.category}`} className="pf-reason">
                <span className="fs-1">{r.icon}</span>
                <h5 className="mt-2 mb-1">{r.title}</h5>
                <p className="small text-muted mb-0">{r.text}</p>
              </NavLink>
            </div>
          )}
        </div>

        {/* Some available pets */}
        <div className="d-flex justify-content-between align-items-center mt-5 mb-3">
          <h3 className="mb-0">Waiting for a home</h3>
          <NavLink to="/pets">See all pets</NavLink>
        </div>
        <div className="row">
          {available.slice(0, 4).map(p => <Pet key={p.id} obj={p} />)}
        </div>

        {/* How it works */}
        <h3 className="mt-4 mb-3">How adoption works</h3>
        <div className="row g-3">
          <div className="col-md-4"><div className="pf-step"><b>1. Find</b><p>Search pets by name, breed or type.</p></div></div>
          <div className="col-md-4"><div className="pf-step"><b>2. Request</b><p>Login and tell us why you want to adopt.</p></div></div>
          <div className="col-md-4"><div className="pf-step"><b>3. Take home</b><p>The shelter approves it and your new friend goes home with you.</p></div></div>
        </div>
      </div>
    </>
  )
}
