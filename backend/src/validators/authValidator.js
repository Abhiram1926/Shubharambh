export const loginSchema = {
  email: { type: 'email', required: true, label: 'Email' },
  password: { type: 'string', required: true, minLength: 1, maxLength: 200, label: 'Password' },
};
