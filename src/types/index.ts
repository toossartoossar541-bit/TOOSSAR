export interface Sale {
  id: string;
  customer: {
    name: string;
    email: string;
    avatar: string;
  };
  amount: number;
}

export interface Product {
  id: string;
  name: string;
  sales: number;
}

export interface SalesData {
  month: string;
  ventes: number;
}

export interface POSProduct {
  id: string;
  name:string;
  price: number;
  stock: number;
  image: string;
  category: string;
}

export interface CartItem extends POSProduct {
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  credit: number;
}

export interface POSSale {
  id: string;
  customerName: string;
  total: number;
  date: Date;
  itemCount: number;
}
