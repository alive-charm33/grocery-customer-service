const CustomerService = require('../services/customerService');
const UserAuth = require('../middlewares/auth');
const { ValidateSignup, ValidateLogin, ValidateAddress } = require('../utils/validation');

module.exports = (app) => {
    const service = new CustomerService();

    app.post('/signup', async (req, res, next) => {
        try {
            const { error } = ValidateSignup(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            const { email, password, phone } = req.body;
            const data = await service.SignUp({ email, password, phone });
            return res.status(201).json(data);
        } catch (err) {
            next(err);
        }
    });

    app.post('/login', async (req, res, next) => {
        try {
            const { error } = ValidateLogin(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            const { email, password } = req.body;
            const data = await service.SignIn({ email, password });
            return res.status(200).json(data);
        } catch (err) {
            next(err);
        }
    });

    app.post('/address', UserAuth, async (req, res, next) => {
        try {
            const { error } = ValidateAddress(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            const { _id } = req.user;
            const { street, postalCode, city, country } = req.body;
            const data = await service.AddNewAddress(_id, { street, postalCode, city, country });
            return res.status(201).json(data);
        } catch (err) {
            next(err);
        }
    });

    app.get('/profile', UserAuth, async (req, res, next) => {
        try {
            const { _id } = req.user;
            const data = await service.GetProfile(_id);
            return res.status(200).json(data);
        } catch (err) {
            next(err);
        }
    });
};
