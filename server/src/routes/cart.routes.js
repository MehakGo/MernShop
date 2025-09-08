import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { addToCart, getCart, removeFromCart, updateCartItem } from '../controllers/cart.controller.js';


const router = Router();
router.use(auth);
router.get('/', getCart);
router.post('/', addToCart);
router.patch('/', updateCartItem);
router.delete('/:itemId', removeFromCart);
export default router;