import { faker } from '@faker-js/faker';
import { Sale, Product, SalesData, POSProduct, Customer, POSSale } from '../types';

export const generateSalesData = (): SalesData[] => {
  const data: SalesData[] = [];
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
  for (let i = 0; i < months.length; i++) {
    data.push({
      month: months[i],
      ventes: faker.number.int({ min: 1000, max: 5000 }),
    });
  }
  return data;
};

export const generateRecentSales = (count: number): Sale[] => {
  const sales: Sale[] = [];
  for (let i = 0; i < count; i++) {
    sales.push({
      id: faker.string.uuid(),
      customer: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        avatar: faker.image.avatar(),
      },
      amount: parseFloat(faker.finance.amount(5, 200, 2)),
    });
  }
  return sales;
};

export const generateTopProducts = (count: number): Product[] => {
    const products: Product[] = [];
    for (let i = 0; i < count; i++) {
        products.push({
            id: faker.string.uuid(),
            name: faker.commerce.productName(),
            sales: faker.number.int({ min: 50, max: 500 }),
        });
    }
    return products.sort((a, b) => b.sales - a.sales);
};

export const generatePOSProducts = (count: number): POSProduct[] => {
  const products: POSProduct[] = [];
  const categories = ['Boissons', 'Snacks', 'Électronique', 'Vêtements', 'Maison'];
  for (let i = 0; i < count; i++) {
    products.push({
      id: faker.string.uuid(),
      name: faker.commerce.productName(),
      price: parseFloat(faker.commerce.price({ min: 1, max: 200 })),
      stock: faker.number.int({ min: 0, max: 100 }),
      image: `https://picsum.photos/400/400?random=${i}`, // Using picsum for varied images
      category: faker.helpers.arrayElement(categories),
    });
  }
  return products;
};

export const generateCustomers = (count: number): Customer[] => {
  const customers: Customer[] = [];
  for (let i = 0; i < count; i++) {
    customers.push({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      credit: faker.helpers.arrayElement([0, 0, 0, parseFloat(faker.finance.amount(10, 500, 2))]), // More likely to have 0 credit
    });
  }
  return customers;
};

export const generatePOSSales = (count: number): POSSale[] => {
  const sales: POSSale[] = [];
  for (let i = 0; i < count; i++) {
    sales.push({
      id: `VENTE-${faker.string.alphanumeric(6).toUpperCase()}`,
      customerName: faker.person.fullName(),
      total: parseFloat(faker.finance.amount(20, 1000, 2)),
      date: faker.date.recent({ days: 30 }),
      itemCount: faker.number.int({ min: 1, max: 10 }),
    });
  }
  return sales.sort((a, b) => b.date.getTime() - a.date.getTime());
};
