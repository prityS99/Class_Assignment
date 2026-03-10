const Joi = require("joi");

const UserValidation = Joi.object({
  name: Joi.string().min(3).max(50).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(6).max(20).required(),
});

const ProductValidation = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  price: Joi.string().min(1).required(),

  color: Joi.number().min(0).required(),

  size: Joi.number().min(0).required(),
  
  brand: Joi.number().min(0).required(),
});

module.exports = { UserValidation, ProductValidation };
