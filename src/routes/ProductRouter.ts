import { Router } from 'express';
import inputsRequired from '../middlewares/inputsRequired';
import validateInputs from '../middlewares/validateInputsTypeAndLength';
import ProductController from '../controllers/product.controller';

const productsRouter = Router();

productsRouter.post('/products', validateInputs, inputsRequired, ProductController.create);
productsRouter.get('/products', ProductController.getAll);

export default productsRouter;