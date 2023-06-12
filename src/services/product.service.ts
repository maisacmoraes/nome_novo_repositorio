import { Model } from 'sequelize';
import { ServiceResponse } from '../types/ServiceResponse';
import ProductModel, { ProductInputtableTypes } from '../database/models/product.model';
import { Product } from '../types/Product';

// function validateParams({ name, price, orderId } : ProductInputtableTypes): string | null {
//   if (!name) return 'Name is required';
//   if (!price) return 'Price is required';
//   if (!orderId) return 'orderId is required';
    
//   return null;
// }

async function create(product: ProductInputtableTypes): Promise<ServiceResponse<Product>> {
  const newProduct = await ProductModel.create(product);

  // const error = validateParams(product);

  // if (error) {
  //   responseService = { status: 'INVALID_DATA', data: { message: error } };
  //   return responseService;
  // }

  const responseService: ServiceResponse<Product> = {
    status: 'SUCCESSFUL', data: newProduct.dataValues };

  return responseService;
}

async function getAll(): Promise<Model<Product, ProductInputtableTypes>[]> {
  const getAllProdutcs = ProductModel.findAll();

  return getAllProdutcs;
}
export default {
  create,
  getAll,
};