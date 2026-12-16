const BASE_URL = 'https://jsonplaceholder.typicode.com'

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal })

  if (!response.ok) {
    const error = new Error(`Request failed: ${response.status} ${response.statusText}`)
    error.status = response.status
    throw error
  }

  return response.json()
}

export function getUsers(signal) {
  return request('/users', signal)
}

export function getUserById(id, signal) {
  return request(`/users/${encodeURIComponent(id)}`, signal)
}
