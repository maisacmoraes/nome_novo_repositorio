import { Router } from 'express';
import ProductController from '../controllers/product.controller';

const productsRouter = Router();

productsRouter.post('/products', ProductController.create);
productsRouter.get('/products', ProductController.getAll);

export default productsRouter;