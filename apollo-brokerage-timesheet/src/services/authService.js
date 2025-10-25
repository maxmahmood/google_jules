// A mock user database
const users = [
  {
    id: 1,
    email: 'test@apollo.com',
    password: 'password',
  },
];

export const login = (email, password) => {
  return new Promise((resolve, reject) => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      // In a real app, you would return a JWT token here
      const token = 'mock-jwt-token';
      resolve({ token });
    } else {
      reject('Invalid email or password');
    }
  });
};
