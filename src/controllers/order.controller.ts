import { Request, Response } from 'express';
import orderService from '../services/order.service';
import mapStatusHTTP from '../utils/mapStatusHTTP';

async function getAll(_req: Request, res: Response): Promise<void> {
  const getAllOrders = await orderService.getAll();

  res.status(200).json(getAllOrders);
}

const create = async (req: Request, res: Response): Promise<Response> => {
  const { userId, productIds } = req.body;

  const order = await orderService.create(userId, productIds);
  
  if (order.status !== 'SUCCESSFUL') {
    return res.status(mapStatusHTTP(order.status)).json(order.data);  
  }
  
  return res.status(201).json(order.data);
};

export default {
  getAll,
  create,
};