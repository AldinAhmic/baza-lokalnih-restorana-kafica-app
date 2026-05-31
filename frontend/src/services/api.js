const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const request = async (path, options = {}) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    credentials: 'include',
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
  return res.json();
};

// Auth
export const loginUser = async (email, password) => {
  const users = await request(`/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
  return users[0] || null;
};

export const registerUser = async (userData) => {
  const existing = await request(`/users?email=${encodeURIComponent(userData.email)}`);
  if (existing.length > 0) throw new Error('Email već postoji');
  const allUsers = await request('/users');
  const newId = allUsers.length > 0 ? Math.max(...allUsers.map(u => u.id)) + 1 : 1;
  return request('/users', {
    method: 'POST',
    body: JSON.stringify({ ...userData, id: newId, role: 'guest', createdAt: new Date().toISOString() }),
  });
};

// Restaurants
export const getRestaurants = () => request('/restaurants');
export const getRestaurant = (id) => request(`/restaurants/${id}`);
export const createRestaurant = (data) => request('/restaurants', { method: 'POST', body: JSON.stringify(data) });
export const updateRestaurant = (id, data) => request(`/restaurants/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteRestaurant = (id) => request(`/restaurants/${id}`, { method: 'DELETE' });

// Cafes
export const getCafes = () => request('/cafes');
export const getCafe = (id) => request(`/cafes/${id}`);
export const createCafe = (data) => request('/cafes', { method: 'POST', body: JSON.stringify(data) });
export const updateCafe = (id, data) => request(`/cafes/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteCafe = (id) => request(`/cafes/${id}`, { method: 'DELETE' });


// Reservations
export const getReservations = () => request('/reservations');
export const getUserReservations = (userId) => request(`/reservations?userId=${userId}`);
export const createReservation = (data) => request('/reservations', { method: 'POST', body: JSON.stringify(data) });
export const updateReservation = (id, data) => request(`/reservations/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteReservation = (id) => request(`/reservations/${id}`, { method: 'DELETE' });

// Users
export const getUsers = () => request('/users');
export const deleteUser = (id) => request(`/users/${id}`, { method: 'DELETE' });

//  Messages
export const getMessages = () => request('/messages');
 export const createMessage = (data) => request('/messages', { method: 'POST', body: JSON.stringify(data) });
export const deleteMessage = (id) => request(`/messages/${id}`, { method: 'DELETE' });

