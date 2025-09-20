// validations/clientValidation.js
import Joi from "joi";

export const createClientValidation = Joi.object({
  firstName: Joi.string().optional(),
  lastName: Joi.string().optional(),
  username: Joi.string().min(3).max(30).required(),
  phone: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .required()
    .messages({
      "string.pattern.base": "Phone must be 10-15 digits only",
    }),
  city: Joi.string().optional(),
  CNIC: Joi.string()
    .optional(),
  email: Joi.string().email().optional(),
});


export const createEmployeeValidation = Joi.object({
  firstName: Joi.string().optional(),
  lastName: Joi.string().optional(),
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long",
  }),
  phone: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .required()
    .messages({
      "string.pattern.base": "Phone must be 10-15 digits only",
    }),
  city: Joi.string().optional(),
  CNIC: Joi.string()
    .optional(),
  email: Joi.string().email().optional(),
});

export const updateUserValidation = Joi.object({
  firstName: Joi.string().optional(),
  lastName: Joi.string().optional(),
  username: Joi.string().min(3).max(30).optional(),
  phone: Joi.string()
    .pattern(/^[0-9]{10,15}$/)
    .optional()
    .messages({
      "string.pattern.base": "Phone must be 10-15 digits only",
    }),
  city: Joi.string().optional(),
  CNIC: Joi.string()
    .optional(),
  email: Joi.string().email().optional(),
});

