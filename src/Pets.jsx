import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, getList } from './data'
import Pet from './Pet'

export default function Pets() {
  const [searchParams] = useSearchParams();      // reads ?category=Dog from the link
  const [allPets] = useState(getList('pets'));
  const [shownPets, setShownPets] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [status, setStatus] = useState('');

  // Runs again every time name, category or status changes (dependency list)
  useEffect(() => {
    const text = name.toLowerCase();
    const result = allPets.filter(a =>
      (a.name.toLowerCase().includes(text) || a.breed.toLowerCase().includes(text)) &&
      (category === '' || a.category === category) &&
      (status === '' || a.status === status)
    );
    setShownPets(result);
  }, [name, category, status, allPets]);

  function clearFilters() {
    setName('');
    setCategory('');
    setStatus('');
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Available Pets For Adoption</h2>

      <div className="pf-filters row g-2 mb-4">
        <div className="col-12 col-md-5">
          <input type="text" className="form-control" placeholder="Search by name or breed"
            value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-6 col-md-2">
          <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Any status</option>
            <option value="AVAILABLE">Available</option>
            <option value="PENDING">Pending</option>
            <option value="ADOPTED">Adopted</option>
          </select>
        </div>
        <div className="col-12 col-md-2 d-grid">
          <button className="btn btn-outline-secondary" onClick={clearFilters}>Clear</button>
        </div>
      </div>

      <p className="text-muted small">{shownPets.length} pet(s) found</p>
      <div className="row">
        {shownPets.length === 0
          ? <p className="text-center text-muted py-5">No pets match your search.</p>
          : shownPets.map(a => <Pet key={a.id} obj={a} />)
        }
      </div>
    </div>
  )
}
