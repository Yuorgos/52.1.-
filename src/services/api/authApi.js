// Mock API for authentication

export const mockUsers = [
  { id: 1, username: 'test', password: '12345', token: 'fake-jwt-token' }
];

export function login(username, password) {
  const user = mockUsers.find(u => u.username === username && u.password === password);
  if (user) {
    return { token: user.token, username: user.username };
  } else {
    throw new Error('Invalid credentials');
  }
}

export function register(username, password) {
  const exists = mockUsers.some(u => u.username === username);
  if (exists) {
    throw new Error('User already exists');
  }
  const newUser = { id: Date.now(), username, password, token: 'fake-jwt-token-' + Date.now() };
  mockUsers.push(newUser);
  return { token: newUser.token, username: newUser.username };
}
