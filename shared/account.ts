// Customer accounts: the shapes the API returns and the rules both sides check.

import type { CustomerDetails, OrderItemPayload, OrderStatus, PaymentMethod, PaymentStatus } from './types.ts';

/** The saved delivery address on a profile. */
export type Address = Pick<CustomerDetails, 'address1' | 'address2' | 'city' | 'state' | 'postalCode' | 'country'>;

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: Address | null;
  /** False for accounts that have only ever used Google. */
  hasPassword: boolean;
  hasGoogle: boolean;
}

/** An order as its owner sees it: no staff notes, tags or internal reasons. */
export interface CustomerOrder {
  id: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  items: (OrderItemPayload & { unitPrice: number })[];
  totals: ReturnType<typeof import('./pricing.ts').cartTotals>;
  delivery: CustomerDetails;
  carrier: string | null;
  trackingNumber: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
}

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 200;
