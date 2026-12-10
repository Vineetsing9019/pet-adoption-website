import { Navigate, useNavigate } from 'react-router-dom'
import { getList, loggedInUser, nextId, saveList } from './data'
import PetForm from './PetForm'

export default function AddPet() {
  const navigate = useNavigate();
  const user = loggedInUser();
  if (user?.role !== 'ROLE_ADMIN') return <Navigate to="/login" />;   // only admin

  function addPet(formData) {
    const pets = getList('pets');
    const newPet = { ...formData, id: nextId(pets) };
    saveList('pets', [...pets, newPet]);
    alert(newPet.name + ' added successfully!');
    navigate(`/details/${newPet.id}`);
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">Add Pet</h2>
      <PetForm start={{ status: 'AVAILABLE', image: '' }} onSave={addPet} buttonText="Add Pet" />
    </div>
  )
}
