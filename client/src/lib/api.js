import auth from '../auth/auth-helper.js'

// One fetch wrapper for every backend call. Adds the JWT automatically when signed in.
async function request(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  const jwt = auth.isAuthenticated()
  if (jwt && jwt.token) headers.Authorization = 'Bearer ' + jwt.token

  const res = await fetch(path, {
    method,
    headers,
    credentials: 'include',
    body: body !== undefined ? JSON.stringify(body) : undefined
  })
  let data = null
  try { data = await res.json() } catch (e) { /* empty body */ }
  if (!res.ok) throw new Error((data && data.error) || `Request failed (${res.status})`)
  return data
}

// Auth
export const signin  = (user) => request('/auth/signin', { method: 'POST', body: user })
export const signout = () => request('/auth/signout')

// Users
export const signup = (user) => request('/api/users', { method: 'POST', body: user })

// Generic CRUD helpers for each object (contacts, projects, qualifications)
const crud = (base) => ({
  list:      ()         => request(base),
  read:      (id)       => request(`${base}/${id}`),
  create:    (item)     => request(base, { method: 'POST', body: item }),
  update:    (id, item) => request(`${base}/${id}`, { method: 'PUT', body: item }),
  remove:    (id)       => request(`${base}/${id}`, { method: 'DELETE' }),
  removeAll: ()         => request(base, { method: 'DELETE' })
})

export const contactsApi       = crud('/api/contacts')
export const projectsApi       = crud('/api/projects')
export const qualificationsApi = crud('/api/qualifications')
