const API_BASE = 'http://localhost/worktop-claims-api'; // stores out PHP API in a variable to use later

// get all claims
export async function fetchClaims() {
  const response = await fetch(`${API_BASE}/getClaims.php`);
  if (!response.ok) throw new Error('Failed to fetch claims');
  return response.json();
}

// get one claim by id
export async function fetchClaim(id) {
  const response = await fetch(`${API_BASE}/getClaim.php?id=${id}`);
  if (!response.ok) throw new Error('Failed to fetch claim');
  return response.json();
}

// create a new claim
export async function createClaim(claimData) {
  const response = await fetch(`${API_BASE}/createClaim.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(claimData)
  });
  if (!response.ok) throw new Error('Failed to create claim');
  return response.json();
}

// update an existing claim
export async function updateClaim(claimData) {
  const response = await fetch(`${API_BASE}/updateClaim.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(claimData)
  });
  if (!response.ok) throw new Error('Failed to update claim');
  return response.json();
}

// add a note to a claim
export async function addNote(claimId, text, author) {
  const response = await fetch(`${API_BASE}/addNote.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ claimId, text, author })
  });
  if (!response.ok) throw new Error('Failed to add note');
  return response.json();
}