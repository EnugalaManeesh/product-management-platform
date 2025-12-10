import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:4000' });

export async function loginRequest(email, password) {
  const res = await API.get(`/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
  if (res.data && res.data.length) return res.data[0];
  throw new Error('Invalid credentials');
}

export const getProducts = () => API.get('/products');
export const addProduct  = (p) => API.post('/products', p);
export const updateProduct = (id, p) => API.put(`/products/${id}`, p);
