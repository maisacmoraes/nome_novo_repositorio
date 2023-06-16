import { ServiceResponse } from '../types/ServiceResponse';
import UserModel from '../database/models/user.model';
import ProductModel from '../database/models/product.model';
import { NewOrder } from '../types/Order';
import OrderModel from '../database/models/order.model';
import sequelize from '../database/models';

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

const validateParams = async (userId: number, productIds: number[]): Promise<string | null> => {
  if (typeof userId !== 'number') return '"userId" must be a number';
  if (productIds.length === 0) return '"productIds" must include only numbers';
  // if (typeof productIds !== 'object') return '"productIds" must be an array';
  
  return null;
};

async function create(userId: number, productIds: number[]): Promise<ServiceResponse<object>> {
  const error = await validateParams(userId, productIds);

  if (error) {
    return { status: 'INVALID_BODY', data: { message: error } };
  }

  const user = await UserModel.findOne({ where: { id: userId } });
  if (!user) return { status: 'NOT_FOUND', data: { message: '"userId" not found' } };

  await sequelize.transaction(async (t) => {
    const order = await OrderModel.create({ userId }, { transaction: t });
    await Promise.all(productIds.map(async (productId) =>
      ProductModel.update({ orderId: order.dataValues.id }, {
        where: { id: productId },
        transaction: t,
      })));
  });

  return { status: 'SUCCESSFUL', data: { userId, productIds } };
}

export default {
  getAll,
  create,
};