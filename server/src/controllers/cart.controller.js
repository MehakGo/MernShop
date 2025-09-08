import User from '../models/User.js';
import Item from '../models/Item.js';


export const getCart = async (req, res, next) => {
try {
const user = await User.findById(req.user.id).populate('cart.item');
res.json({ success: true, data: user.cart });
} catch (err) { next(err); }
};


export const addToCart = async (req, res, next) => {
try {
const { itemId, quantity = 1 } = req.body;
const user = await User.findById(req.user.id).populate('cart.item');
const item = await Item.findById(itemId);
if (!item) return next({ status: 404, message: 'Item not found' });


const idx = user.cart.findIndex((c) => c.item._id.toString() === itemId);
if (idx > -1) user.cart[idx].quantity += quantity;
else user.cart.push({ item: item._id, quantity });


await user.save();
await user.populate('cart.item');
res.status(201).json({ success: true, data: user.cart });
} catch (err) { next(err); }
};


export const updateCartItem = async (req, res, next) => {
try {
const { itemId, quantity } = req.body; // quantity can be new number
const user = await User.findById(req.user.id).populate('cart.item');


const idx = user.cart.findIndex((c) => c.item._id.toString() === itemId);
if (idx === -1) return next({ status: 404, message: 'Item not in cart' });
if (quantity <= 0) user.cart.splice(idx, 1); else user.cart[idx].quantity = quantity;


await user.save();
await user.populate('cart.item');
res.json({ success: true, data: user.cart });
} catch (err) { next(err); }
};


export const removeFromCart = async (req, res, next) => {
try {
const { itemId } = req.params;
const user = await User.findById(req.user.id).populate('cart.item');
user.cart = user.cart.filter((c) => c.item._id.toString() !== itemId);
await user.save();
await user.populate('cart.item');
res.json({ success: true, data: user.cart });
} catch (err) { next(err); }
};