export const validateEmail = (email) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
export const validatePassword = (pwd) => typeof pwd === 'string' && pwd.length >= 6
export const validateName = (name) => typeof name === 'string' && name.trim().length >= 2