import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';

const schema = Joi.object({
  name: Joi.string().required()
    .messages({
      'any.required': '"name" is required',
    }),
  price: Joi.string().required().messages({
    'any.required': '"price" is required',
  }),
  orderId: Joi.number().required().messages({
    'any.required': '"orderId" is required',
  }),
});

const inputsRequired = (req: Request, res: Response, next: NextFunction) => {
  const { error } = schema.validate(req.body);

  if (error) return res.status(400).json({ message: error.message });

  return next();
};

export default inputsRequired;