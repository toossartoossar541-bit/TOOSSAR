import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Sale } from '../../types';

interface RecentSalesProps {
  sales: Sale[];
}

const RecentSales: React.FC<RecentSalesProps> = ({ sales }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ventes Récentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sales.map((sale) => (
            <div key={sale.id} className="flex items-center">
              <img src={sale.customer.avatar} alt={sale.customer.name} className="h-10 w-10 rounded-full" />
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium leading-none">{sale.customer.name}</p>
                <p className="text-sm text-muted-foreground">{sale.customer.email}</p>
              </div>
              <div className="font-medium text-right">+{sale.amount.toFixed(2)} DZD</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentSales;
