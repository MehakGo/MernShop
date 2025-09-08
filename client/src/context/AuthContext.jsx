import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';


const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);


export default function AuthProvider({ children }) {
const [user, setUser] = useState(() => {
    try {
        const u = localStorage.getItem('user');
        return u ? JSON.parse(u) : null;
    } catch (error) {
        return null;
    }
});
const [cart, setCart] = useState(() => {
    try {
        const c = localStorage.getItem('cart');
        return c ? JSON.parse(c) : [];
    } catch (error) {
        return [];
    }
});


// Sync user & cart to localStorage for fast reloads
useEffect(() => {
    if (user) {
        localStorage.setItem('user', JSON.stringify(user));
    } else {
        localStorage.removeItem('user');
    }
}, [user]);

useEffect(() => {
    if (user) {
        localStorage.setItem('cart', JSON.stringify(cart));
    } else {
        localStorage.removeItem('cart');
    }
}, [cart, user]);




const login = async (email, password) => {
const { data } = await api.post('/auth/login', { email, password });
localStorage.setItem('token', data.token);
const { cart, ...userInfo } = data.user;
setUser(userInfo);
setCart(cart || []);
};



const signup = async (name, email, password) => {
const { data } = await api.post('/auth/signup', { name, email, password });
localStorage.setItem('token', data.token);
const { cart, ...userInfo } = data.user;
setUser(userInfo);
setCart(cart || []);
};



const logout = () => {
localStorage.removeItem('token');
setUser(null);
setCart([]);
// cart persists in DB for user; local UI can keep last view but won’t be saved until login again
};



const addToCart = async (itemId, qty = 1) => {
const { data } = await api.post('/cart', { itemId, quantity: qty });
setCart(data.data);
};


const updateCartQty = async (itemId, quantity) => {
const { data } = await api.patch('/cart', { itemId, quantity });
setCart(data.data);
};


const removeFromCart = async (itemId) => {
const { data } = await api.delete(`/cart/${itemId}`);
setCart(data.data);
};


const value = { user, cart, login, signup, logout, addToCart, updateCartQty, removeFromCart };
return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
