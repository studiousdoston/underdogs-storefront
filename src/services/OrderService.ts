import type { ItemSize, OrderStatus } from "@/lib/enums/order.enum";
import type { ProductColor } from "@/lib/enums/product.enum";
import type { AddressLines } from "@/lib/types/address";
import { toStatusParam, type OrderFilter } from "@/lib/utils/orderFilter";
import axios from "axios";

const serverApi = import.meta.env.VITE_SERVER_API as string;

export type OrderItemDto = {
  _id: string;
  productId: string;
  itemName: string;
  itemColor?: ProductColor; // missing on old orders
  itemSize: ItemSize;
  itemPriceAtPurchase: number; // price paid per item, after discount
  itemOriginalPrice?: number; // missing on old orders
  itemDiscount?: number; // missing on old orders
  itemQuantity: number;
  itemImage?: string; // first product image path; missing if it had none
};

// Copy of the delivery address saved on the order when it was paid
export type OrderAddressDto = AddressLines;

export type OrderDto = {
  _id: string;
  orderStatus: OrderStatus;
  orderTotal: number; // products after discounts, without shipping
  orderDelivery: number; // shipping fee; 0 until paid, which means "not decided yet"
  items: OrderItemDto[];
  orderPaidAt?: string; // ISO date the order was paid; missing on old orders
  createdAt: string; // ISO date the order was created
  orderAddress?: OrderAddressDto; // missing on unpaid and old orders
};

class OrderService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  //! ------- getMyOrders -------
  // The latest 50 orders, unpaid ones too
  public async getMyOrders(
    orderStatus?: string,
  ): Promise<{ data: OrderDto[]; total: number }> {
    try {
      const url = `${this.path}/member/mine`;
      const result = await axios.get(url, {
        params: orderStatus ? { orderStatus, limit: 50 } : { limit: 50 },
        withCredentials: true,
      });
      return result.data;
    } catch (err) {
      console.log("ERROR, getMyOrders:", err);
      throw err;
    }
  }

  //! ------- getOrderHistory -------
  // One page (10) of the paid orders, newest first
  public async getOrderHistory(
    page: number,
    filter: OrderFilter,
  ): Promise<{ data: OrderDto[]; total: number }> {
    try {
      const url = `${this.path}/member/orders`;
      const result = await axios.get(url, {
        params: { page, status: toStatusParam(filter) },
        withCredentials: true,
      });
      return result.data;
    } catch (err) {
      console.log("ERROR, getOrderHistory:", err);
      throw err;
    }
  }

  //! ------- getOrderById -------
  public async getOrderById(orderId: string): Promise<OrderDto> {
    try {
      const url = `${this.path}/member/${orderId}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.data;
    } catch (err) {
      console.log("ERROR, getOrderById:", err);
      throw err;
    }
  }

  //! ------- payOrder -------
  // shippingFee: the fee the customer saw; the backend refuses a different one
  public async payOrder(
    orderId: string,
    addressId: string,
    shippingFee: number,
  ): Promise<OrderDto> {
    try {
      const url = `${this.path}/member/${orderId}/pay`;
      const result = await axios.patch(
        url,
        { addressId, shippingFee },
        { withCredentials: true },
      );
      return result.data.data;
    } catch (err) {
      console.log("ERROR, payOrder:", err);
      throw err;
    }
  }

  //! ------- deleteOrder -------
  public async deleteOrder(orderId: string): Promise<void> {
    try {
      const url = `${this.path}/member/${orderId}`;
      await axios.delete(url, { withCredentials: true });
    } catch (err) {
      console.log("ERROR, deleteOrder:", err);
      throw err;
    }
  }
}

export default OrderService;
