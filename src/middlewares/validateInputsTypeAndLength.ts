import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';

const schema = Joi.object({
  name: Joi.string().min(3)
    .messages({
      'string.base': '"name" must be a string',
      'string.min': '"name" length must be at least 3 characters long',
    }),
  price: Joi.string().min(3).messages({
    'string.base': '"price" must be a string',
    'string.min': '"price" length must be at least 3 characters long',
  }),
});

const validateInputs = (req: Request, res: Response, next: NextFunction) => {
  const { name, price } = req.body;
  const { error } = schema.validate({ name, price });

  if (error) return res.status(422).json({ message: error.message });

  return next();
};

export default validateInputs;