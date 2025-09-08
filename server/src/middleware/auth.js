import jwt from 'jsonwebtoken';


export const auth = (req, _res, next) => {
const authHeader = req.headers.authorization || '';
const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
if (!token) return next({ status: 401, message: 'No token provided' });
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = { id: decoded.id };
next();
} catch (err) {
next({ status: 401, message: 'Invalid/expired token' });
}
};