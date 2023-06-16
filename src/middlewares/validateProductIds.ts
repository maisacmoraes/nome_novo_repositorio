import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';

const schema = Joi.object({
  productIds: Joi.array()
    .messages({
      'string.base': '"productIds" must be an array',
    //   'string.min': '"productIds" must include only numbers',
    }),
});

const validateInputs = (req: Request, res: Response, next: NextFunction) => {
  const { productIds } = req.body;
  const { error } = schema.validate({ productIds });

  if (error) return res.status(422).json({ message: error.message });

  return next();
};

export default validateInputs;