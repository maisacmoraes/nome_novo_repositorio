import { Router } from 'express';
import orderController from '../controllers/order.controller';
import validateJWT from '../middlewares/validateJWT';
import inputsOrderRequired from '../middlewares/inputsOrderRequired';
import validateInputs from '../middlewares/validateProductIds';

const ordersRouter = Router();

ordersRouter.get('/orders', orderController.getAll);
ordersRouter.post(
  '/orders', 
  validateJWT, 
  validateInputs,
  inputsOrderRequired, 
  orderController.create,
);

export default ordersRouter;
