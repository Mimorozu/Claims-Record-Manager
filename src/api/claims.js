const API_BASE = 'https://claims-record-manager-api-production.up.railway.app/api'; // stores our Express API in a variable to use later


// Helper to get the auth token from localStorage
const getToken = () => localStorage.getItem('token')

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
})

export const fetchClaims = async () => {
  const res = await fetch(`${API_BASE}/claims`, {
    headers: authHeaders()
  })
  return res.json()
}

export const fetchClaim = async (id) => {
  const res = await fetch(`${API_BASE}/claims/${id}`, {
    headers: authHeaders()
  })
  return res.json()
}

export const createClaim = async (claimData) => {
  const res = await fetch(`${API_BASE}/claims`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(claimData)
  })
  return res.json()
}

export const updateClaim = async (claimData) => {
  const res = await fetch(`${API_BASE}/claims/${claimData.id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(claimData)
  })
  return res.json()
}

export const login = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  const data = await res.json()
  if (data.token) localStorage.setItem('token', data.token)
  return data
}

export const register = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return res.json()
}