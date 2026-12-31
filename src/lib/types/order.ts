import type { ProductColor } from "../enums/product.enum";
import { ItemSize, ItemType, OrderStatus } from "../enums/order.enum.js";


export type OrderItem = {
  _id: string;
  orderId: string;
  productId: string;
  itemType: ItemType;
  itemColor?: ProductColor; // missing on old orders
  itemSize: ItemSize;
  itemQuantity: number;
  itemPriceAtPurchase: number;
  itemName: string;
};

export interface Order {
  _id: string;
  memberId: string;
  orderStatus: OrderStatus;
  orderTotal: number;
  orderDelivery: number;
  orderLocation?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderInquiry {
  page: number;
  limit: number;
  orderStatus: OrderStatus;
}

export interface AddToCartInput {
  productId: string;
  itemType: ItemType;
  itemColor?: ProductColor; // may be left out if the product has one color
  itemSize: ItemSize;
  itemQuantity: number;
}
