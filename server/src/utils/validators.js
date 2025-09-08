export const validateSignup = ({ name, email, password }) => {
const errors = {};
if (!name || name.trim().length < 2) errors.name = 'Name must be at least 2 chars';
if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = 'Valid email required';
if (!password || password.length < 6) errors.password = 'Password min 6 chars';
return { valid: Object.keys(errors).length === 0, errors };
};


export const validateLogin = ({ email, password }) => {
const errors = {};
if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = 'Valid email required';
if (!password) errors.password = 'Password required';
return { valid: Object.keys(errors).length === 0, errors };
};