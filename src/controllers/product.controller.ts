import { Request, Response } from 'express';
import ProductService from '../services/product.service';
import mapStatusHTTP from '../utils/mapStatusHTTP';

async function create(req: Request, res: Response) {
  const { name, price, orderId } = req.body;
  const product = await ProductService.create({ name, price, orderId });

  if (product.status !== 'SUCCESSFUL') {
    return res.status(mapStatusHTTP(product.status)).json(product.data);  
  }
  res.status(201).json(product.data);
}

async function getAll(_req: Request, res: Response) {
  const getAllProdutcs = await ProductService.getAll();

  res.status(200).json(getAllProdutcs);
}

export default {
  create,
  getAll,
};