const CustomerRepository = require('../database/repository/CustomerRepository');
const { GenerateSalt, GeneratePassword, ValidatePassword, GenerateSignature } = require('../utils');

class CustomerService {
    constructor() {
        this.repository = new CustomerRepository();
    }

    async SignIn(userInputs) {
        const { email, password } = userInputs;

        try {
            const existingCustomer = await this.repository.FindCustomer({ email });

            if (existingCustomer) {
                const validPassword = await ValidatePassword(password, existingCustomer.password, existingCustomer.salt);

                if (validPassword) {
                    const token = await GenerateSignature({ email: existingCustomer.email, _id: existingCustomer._id });
                    return { id: existingCustomer._id, token };
                }
            }

            throw new Error('Invalid email or password');
        } catch (err) {
            throw new Error(err.message || 'Error signing in');
        }
    }

    async SignUp(userInputs) {
        const { email, password, phone } = userInputs;

        try {
            // Check if user already exists
            const existingCustomer = await this.repository.FindCustomer({ email });
            if (existingCustomer) {
                throw new Error('A customer with this email already exists');
            }

            // Generate salt & hashed password
            const salt = await GenerateSalt();
            const hashedPassword = await GeneratePassword(password, salt);

            // Create customer
            const newCustomer = await this.repository.CreateCustomer({
                email,
                password: hashedPassword,
                phone,
                salt
            });

            // Generate token
            const token = await GenerateSignature({ email: newCustomer.email, _id: newCustomer._id });

            return { id: newCustomer._id, token };
        } catch (err) {
            throw new Error(err.message || 'Error signing up');
        }
    }

    async AddNewAddress(userId, addressInputs) {
        const { street, postalCode, city, country } = addressInputs;

        try {
            const addressResult = await this.repository.CreateAddress({
                userId,
                street,
                postalCode,
                city,
                country
            });
            return addressResult;
        } catch (err) {
            throw new Error(err.message || 'Error adding address');
        }
    }

    async GetProfile(id) {
        try {
            const existingCustomer = await this.repository.FindCustomerById({ id });
            if (!existingCustomer) {
                throw new Error('Customer not found');
            }
            return existingCustomer;
        } catch (err) {
            throw new Error(err.message || 'Error retrieving profile');
        }
    }
}

module.exports = CustomerService;
