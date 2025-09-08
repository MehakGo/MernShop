import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';



const CartItemSchema = new mongoose.Schema({
item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
quantity: { type: Number, default: 1, min: 1 }
});


const UserSchema = new mongoose.Schema(
{
name: { type: String, required: true, trim: true },
email: { type: String, required: true, unique: true, lowercase: true },
password: { type: String, required: true },
cart: [CartItemSchema]
},
{ timestamps: true }
);


UserSchema.pre('save', async function (next) {
if (!this.isModified('password')) return next();
this.password = await bcrypt.hash(this.password, 12);
next();
});


export default mongoose.model('User', UserSchema);
