import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';

const schema = Joi.object({
  productIds: Joi.array().required().messages({
    'any.required': '"productIds" is required',
  }),
  userId: Joi.number().required().messages({
    'any.required': '"userId" is required',
  }),
});

const inputsOrderRequired = (req: Request, res: Response, next: NextFunction) => {
  const { error } = schema.validate(req.body);

  if (error) return res.status(400).json({ message: error.message });

  return next();
};

export default inputsOrderRequired;