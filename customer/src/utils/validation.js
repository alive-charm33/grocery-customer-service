const Joi = require('joi');

const ValidateSignup = (data) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        phone: Joi.string().required()
    });
    return schema.validate(data);
};

const ValidateLogin = (data) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    });
    return schema.validate(data);
};

const ValidateAddress = (data) => {
    const schema = Joi.object({
        street: Joi.string().required(),
        postalCode: Joi.string().required(),
        city: Joi.string().required(),
        country: Joi.string().required()
    });
    return schema.validate(data);
};

module.exports = {
    ValidateSignup,
    ValidateLogin,
    ValidateAddress
};
