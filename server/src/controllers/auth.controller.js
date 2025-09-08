import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { validateLogin, validateSignup } from '../utils/validators.js';


const signToken = (id) =>
jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });


export const signup = async (req, res, next) => {
try {
const { valid, errors } = validateSignup(req.body);
if (!valid) return next({ status: 400, message: Object.values(errors).join(', ') });



const { name, email, password } = req.body;
const exists = await User.findOne({ email });
if (exists) return next({ status: 400, message: 'Email already in use' });


const user = await User.create({ name, email, password, cart: [] });



const token = signToken(user._id);
res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email } });
} catch (err) {
next(err);
}
};


export const login = async (req, res, next) => {
try {
const { valid, errors } = validateLogin(req.body);
if (!valid) return next({ status: 400, message: Object.values(errors).join(', ') });



const { email, password } = req.body;
const user = await User.findOne({ email }).populate('cart.item');
if (!user) return next({ status: 400, message: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return next({ status: 400, message: 'Invalid credentials' });


const token = signToken(user._id);
res.json({
success: true,
token,
user: {
id: user._id,
name: user.name,
email: user.email,
cart: user.cart.map((c) => ({
item: {
id: c.item._id,
name: c.item.name,
price: c.item.price,
imageUrl: c.item.imageUrl
},
quantity: c.quantity
}))
}
});
} catch (err) {
next(err);
}
};
