const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const post = (path, body) =>
  fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  }).then(async (r) => {
    const json = await r.json();
    if (!r.ok) throw new Error(json.error || json.message || 'Request failed');
    return json;
  });

export const apiRegister  = (name, email, password)         => post('/register',   { name, email, password });
export const apiSaveFace  = (user_id, face_descriptor)      => post('/save-face',  { user_id, face_descriptor });
export const apiLoginFace = (email, face_descriptor)        => post('/login-face', { email, face_descriptor });
