import mongoose from 'mongoose';


const ItemSchema = new mongoose.Schema(
{
name: { type: String, required: true, trim: true },
description: { type: String, default: '' },
price: { type: Number, required: true, min: 0 },
category: { type: String, required: true, index: true },
imageUrl: { type: String, default: '' },
stock: { type: Number, default: 100 }
},
{ timestamps: true }
);


export default mongoose.model('Item', ItemSchema);