const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const CustomerSchema = new Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    salt: { type: String, required: true },
    phone: { type: String },
    address: [{ type: Schema.Types.ObjectId, ref: 'address' }],
    cart: [
        {
            product: {
                _id: { type: String, required: true },
                name: { type: String },
                banner: { type: String },
                type: { type: String },
                price: { type: Number }
            },
            unit: { type: Number, required: true }
        }
    ],
    wishlist: [
        {
            _id: { type: String, required: true },
            name: { type: String },
            banner: { type: String },
            price: { type: Number }
        }
    ],
    orders: [
        {
            _id: { type: String, required: true },
            amount: { type: Number },
            date: { type: Date, default: Date.now }
        }
    ]
}, {
    toJSON: {
        transform(doc, ret) {
            delete ret.password;
            delete ret.salt;
            delete ret.__v;
        }
    },
    timestamps: true
});

module.exports = mongoose.model('customer', CustomerSchema);
