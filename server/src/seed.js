import 'dotenv/config';
import mongoose from 'mongoose';
import Item from './models/Item.js';
import User from './models/User.js';

import { connectDB } from './config/db.js';


const items = [
{
name: 'Wireless Headphones',
description: 'Noise cancelling over‑ear',
price: 4999,
category: 'Electronics',
imageUrl: 'https://picsum.photos/seed/headphones/600/400'
},
{
name: 'Running Shoes',
description: 'Lightweight & comfy',
price: 2999,
category: 'Footwear',
imageUrl: 'https://picsum.photos/seed/shoes/600/400'
},
{
name: 'Smart Watch',
description: 'Track health & fitness',
price: 7999,
category: 'Electronics',
imageUrl: 'https://picsum.photos/seed/watch/600/400'
},
{
name: 'Casual T‑Shirt',
description: '100% cotton',
price: 999,
category: 'Clothing',
imageUrl: 'https://picsum.photos/seed/tshirt/600/400'
}
];


(async () => {
try {
await connectDB();
await Item.deleteMany({});
await User.deleteMany({});
await Item.insertMany(items);

console.log('Seeded items:', items.length);
} catch (e) {
console.error(e);
} finally {
await mongoose.connection.close();
process.exit(0);
}
})();
