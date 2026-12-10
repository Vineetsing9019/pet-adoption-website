// Paw Friends has NO backend.
// All data starts from the lists below and is then saved in the browser (localStorage),
// so new pets, adoption requests and users stay there even after a page refresh.

export const categories = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Cow'];

// Login pattern: name -> name@gmail.com -> name@123
const startUsers = [
  { id: 1, name: 'Vineet', email: 'vineet@gmail.com', password: 'vineet@123', phone: '9876543200', role: 'ROLE_ADMIN' },
  { id: 2, name: 'Amit', email: 'amit@gmail.com', password: 'amit@123', phone: '9876543201', role: 'ROLE_USER' },
  { id: 3, name: 'Priya', email: 'priya@gmail.com', password: 'priya@123', phone: '9876543202', role: 'ROLE_USER' },
  { id: 4, name: 'Sneha', email: 'sneha@gmail.com', password: 'sneha@123', phone: '9876543203', role: 'ROLE_USER' },
  { id: 5, name: 'Rohit', email: 'rohit@gmail.com', password: 'rohit@123', phone: '9876543204', role: 'ROLE_USER' },
  { id: 6, name: 'Pooja', email: 'pooja@gmail.com', password: 'pooja@123', phone: '9876543205', role: 'ROLE_USER' },
  { id: 7, name: 'Karan', email: 'karan@gmail.com', password: 'karan@123', phone: '9876543206', role: 'ROLE_USER' },
  { id: 8, name: 'Neha', email: 'neha@gmail.com', password: 'neha@123', phone: '9876543207', role: 'ROLE_USER' },
  { id: 9, name: 'Suresh', email: 'suresh@gmail.com', password: 'suresh@123', phone: '9876543208', role: 'ROLE_USER' },
  { id: 10, name: 'Anjali', email: 'anjali@gmail.com', password: 'anjali@123', phone: '9876543209', role: 'ROLE_USER' },
];

// status: AVAILABLE / PENDING / ADOPTED
const startPets = [
  { id: 1, name: 'Bella', breed: 'Indian Dog (Indie)', age: '2 years', gender: 'Female', category: 'Dog', status: 'AVAILABLE', image: 'bella.jpg', description: 'Friendly rescued dog, vaccinated and ready for a loving family.' },
  { id: 2, name: 'Tyson', breed: 'Beagle', age: '5 years', gender: 'Male', category: 'Dog', status: 'PENDING', image: 'tyson.jpg', description: 'Healthy and curious, loves to sniff around on long walks.' },
  { id: 3, name: 'Misty', breed: 'Persian Cat', age: '3 years', gender: 'Female', category: 'Cat', status: 'AVAILABLE', image: 'misty.jpg', description: 'Calm indoor cat with a soft long coat. Loves a warm lap.' },
  { id: 4, name: 'Mithu', breed: 'Indian Parrot', age: '5 months', gender: 'Male', category: 'Bird', status: 'AVAILABLE', image: 'mithu.jpg', description: 'Young green parrot, already learning to say a few words.' },
  { id: 5, name: 'Masakalli', breed: 'Pigeon', age: '3 years', gender: 'Female', category: 'Bird', status: 'AVAILABLE', image: 'masakalli.jpg', description: 'Gentle rescued pigeon, wing fully healed.' },
  { id: 6, name: 'Mavric', breed: 'Golden Retriever', age: '4 years', gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'mavric.jpg', description: 'Very gentle and great with children.' },
  { id: 7, name: 'Dora', breed: 'Siberian Husky', age: '3 years', gender: 'Female', category: 'Dog', status: 'AVAILABLE', image: 'dora.jpg', description: 'Energetic and playful, needs daily exercise.' },
  { id: 8, name: 'Henry', breed: 'German Shepherd', age: '4 years', gender: 'Male', category: 'Dog', status: 'ADOPTED', image: 'henry.jpg', description: 'Smart and obedient, trained to sit, stay and come.' },
  { id: 9, name: 'Bunny', breed: 'Rabbit', age: '1 year', gender: 'Female', category: 'Rabbit', status: 'AVAILABLE', image: 'bunny.jpg', description: 'Soft and friendly, loves carrots and green leaves.' },
  { id: 10, name: 'Rocky', breed: 'Labrador', age: '2 years', gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'rocky.jpg', description: 'Happy Labrador who loves to play fetch.' },
  { id: 11, name: 'Simba', breed: 'Rajapalayam', age: '3 years', gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'simba.jpg', description: 'Loyal Indian breed, a great guard dog.' },
  { id: 12, name: 'Pillu', breed: 'Chippiparai', age: '1 year', gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'pillu.jpg', description: 'Fast and slim Indian breed, very active.' },
  { id: 13, name: 'Rani', breed: 'Mudhol Hound', age: '2 years', gender: 'Female', category: 'Dog', status: 'PENDING', image: 'rani.jpg', description: 'Graceful Indian hound, calm at home.' },
  { id: 14, name: 'Tommy', breed: 'Kombai', age: '3 years', gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'tommy.jpg', description: 'Brave and protective, good for a house with a yard.' },
  { id: 15, name: 'Golu', breed: 'Budgie', age: '1 year', gender: 'Male', category: 'Bird', status: 'AVAILABLE', image: 'golu.jpg', description: 'Colourful little bird that sings every morning.' },
  { id: 16, name: 'Boxer', breed: 'Indian Cat (Tabby)', age: '2 years', gender: 'Male', category: 'Cat', status: 'AVAILABLE', image: 'boxer.jpg', description: 'Playful striped cat, litter trained.' },
  { id: 17, name: 'Sweety', breed: 'Black Labrador', age: '3 years', gender: 'Female', category: 'Dog', status: 'AVAILABLE', image: 'sweety.jpg', description: 'Sweet and calm, loves people.' },
  { id: 18, name: 'Lakshmi', breed: 'Gir Cow', age: '4 years', gender: 'Female', category: 'Cow', status: 'AVAILABLE', image: 'lakshmi.jpg', description: 'Healthy and gentle Gir cow, needs a farm with space.' },
  { id: 19, name: 'Dhenu', breed: 'Sahiwal Cow', age: '10 years', gender: 'Female', category: 'Cow', status: 'AVAILABLE', image: 'dhenu.jpg', description: 'Old and peaceful, looking for a calm home to retire.' },
  { id: 20, name: 'Gauri', breed: 'Tharparkar Cow', age: '7 years', gender: 'Female', category: 'Cow', status: 'AVAILABLE', image: 'gauri.jpg', description: 'Strong and friendly, used to village life.' },
];

// status: PENDING / APPROVED / REJECTED
const startRequests = [
  { id: 1, userId: 2, petId: 2, date: '2026-12-01', status: 'PENDING', message: 'I have a big house with a garden and would love to adopt Tyson.' },
  { id: 2, userId: 3, petId: 8, date: '2026-11-25', status: 'APPROVED', message: 'My family has kept German Shepherds before. Henry will be safe with us.' },
  { id: 3, userId: 4, petId: 4, date: '2026-11-28', status: 'REJECTED', message: 'I want Mithu for my grandparents.' },
  { id: 4, userId: 5, petId: 13, date: '2026-12-05', status: 'PENDING', message: 'We live near a park and Rani will get daily walks.' },
];

const startData = { users: startUsers, pets: startPets, requests: startRequests };

// Read a list ("users", "pets" or "requests").
// First time: the start list is copied into localStorage.
export function getList(key) {
  const saved = localStorage.getItem(key);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(key, JSON.stringify(startData[key]));
  return startData[key];
}

// Save a whole list back to localStorage
export function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

// Next id = biggest id + 1 (like AUTO_INCREMENT in MySQL)
export function nextId(list) {
  return list.length === 0 ? 1 : Math.max(...list.map(item => item.id)) + 1;
}

// Put the data back to how it started
export function resetData() {
  saveList('users', startUsers);
  saveList('pets', startPets);
  saveList('requests', startRequests);
}

// Full path of a pet photo. A new pet can also have a full https:// link.
export function imageUrl(image) {
  if (!image) return import.meta.env.BASE_URL + 'images/no-photo.svg';
  if (image.startsWith('http')) return image;
  return import.meta.env.BASE_URL + 'images/' + image;
}

// Who is logged in (saved by Login.jsx)
export function loggedInUser() {
  const userId = localStorage.getItem('userId');
  if (!userId) return null;
  return {
    id: +userId,
    name: localStorage.getItem('username'),
    role: localStorage.getItem('role'),
  };
}
