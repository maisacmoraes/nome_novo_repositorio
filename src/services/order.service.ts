import ProductModel from '../database/models/product.model';
import { NewOrder } from '../types/Order';
import OrderModel from '../database/models/order.model';

async function getAll(): Promise<NewOrder[]> {
  const getAllOrders = await OrderModel.findAll({
    include: {
      model: ProductModel, as: 'productIds',
    },
  });

  const result: NewOrder[] = getAllOrders.map((order) => ({
    id: order.dataValues.id,
    userId: order.dataValues.userId,
    productIds: order.dataValues.productIds?.map((p) => p.id),
  }));

  return result;
}

export default {
  getAll,
};
