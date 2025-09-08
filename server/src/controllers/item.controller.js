import Item from '../models/Item.js';


export const createItem = async (req, res, next) => {
try {
const item = await Item.create(req.body);
res.status(201).json({ success: true, data: item });
} catch (err) { next(err); }
};


export const getItems = async (req, res, next) => {
try {
const { category, minPrice, maxPrice, q } = req.query;
const filter = {};
if (category) filter.category = category;
if (minPrice || maxPrice) filter.price = { ...(minPrice && { $gte: Number(minPrice) }), ...(maxPrice && { $lte: Number(maxPrice) }) };
if (q) filter.name = { $regex: q, $options: 'i' };


const items = await Item.find(filter).sort({ createdAt: -1 });
res.json({ success: true, data: items });
} catch (err) { next(err); }
};


export const getItem = async (req, res, next) => {
try {
const item = await Item.findById(req.params.id);
if (!item) return next({ status: 404, message: 'Item not found' });
res.json({ success: true, data: item });
} catch (err) { next(err); }
};


export const updateItem = async (req, res, next) => {
try {
const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
if (!item) return next({ status: 404, message: 'Item not found' });
res.json({ success: true, data: item });
} catch (err) { next(err); }
};


export const deleteItem = async (req, res, next) => {
try {
const item = await Item.findByIdAndDelete(req.params.id);
if (!item) return next({ status: 404, message: 'Item not found' });
res.json({ success: true, message: 'Item deleted' });
} catch (err) { next(err); }
};