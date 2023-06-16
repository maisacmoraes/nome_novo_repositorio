import { NextFunction, Request, Response } from 'express';
import jwt from '../utils/jwt.util';

const validateJWT = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) { 
      return res.status(401).json({ message: 'Token not found' });
    }

    const data = jwt.verify(authorization);
    if (data) return next();
  } catch (error) {
    res
      .status(401)
      .json({ message: 'Invalid token' });
  }
};

export default validateJWT;