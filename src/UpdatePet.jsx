import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { getList, loggedInUser, saveList } from './data'
import PetForm from './PetForm'

export default function UpdatePet() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = loggedInUser();
  if (user?.role !== 'ROLE_ADMIN') return <Navigate to="/login" />;   // only admin

  const pets = getList('pets');
  const pet = pets.find(a => a.id === +id);
  if (!pet) return <Navigate to="/pets" />;

  function updatePet(formData) {
    saveList('pets', pets.map(a => a.id === pet.id ? { ...formData, id: pet.id } : a));
    alert(formData.name + ' updated successfully!');
    navigate(`/details/${pet.id}`);
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">Update {pet.name}</h2>
      <PetForm start={pet} onSave={updatePet} buttonText="Save Changes" />
    </div>
  )
}
