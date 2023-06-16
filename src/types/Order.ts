import { Product } from './Product';

export type Order = {
  id?: number;
  userId: number;
  productIds?: Product[];
};

export type NewOrder = {
  id?: number;
  userId: number;
  productIds?: number[];
};
