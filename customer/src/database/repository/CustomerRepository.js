const CustomerModel = require('../models/Customer');
const AddressModel = require('../models/Address');

class CustomerRepository {
    async CreateCustomer({ email, password, phone, salt }) {
        try {
            const customer = new CustomerModel({
                email,
                password,
                phone,
                salt,
                address: []
            });
            const customerResult = await customer.save();
            return customerResult;
        } catch (err) {
            throw new Error(`Unable to Create Customer: ${err.message}`);
        }
    }

    async CreateAddress({ userId, street, postalCode, city, country }) {
        try {
            const profile = await CustomerModel.findById(userId);

            if (profile) {
                const newAddress = new AddressModel({
                    street,
                    postalCode,
                    city,
                    country
                });

                await newAddress.save();

                profile.address.push(newAddress._id);
                await profile.save();

                return newAddress;
            }
            throw new Error('Customer not found');
        } catch (err) {
            throw new Error(`Unable to Create Address: ${err.message}`);
        }
    }

    async FindCustomer({ email }) {
        try {
            const existingCustomer = await CustomerModel.findOne({ email }).populate('address');
            return existingCustomer;
        } catch (err) {
            throw new Error(`Unable to Find Customer: ${err.message}`);
        }
    }

    async FindCustomerById({ id }) {
        try {
            const existingCustomer = await CustomerModel.findById(id).populate('address');
            return existingCustomer;
        } catch (err) {
            throw new Error(`Unable to Find Customer by ID: ${err.message}`);
        }
    }
}

module.exports = CustomerRepository;
