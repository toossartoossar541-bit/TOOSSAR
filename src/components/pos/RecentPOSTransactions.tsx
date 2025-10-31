import React from 'react';
import { POSSale } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { Calendar, Hash, User, ShoppingBag, MoreVertical } from 'lucide-react';
import Button from '../ui/Button';

interface RecentPOSTransactionsProps {
  sales: POSSale[];
}

const RecentPOSTransactions: React.FC<RecentPOSTransactionsProps> = ({ sales }) => {
  return (
    <div className="space-y-4">
      {sales.map(sale => (
        <Card key={sale.id}>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-muted p-3 rounded-md hidden sm:block">
                <ShoppingBag className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="grid gap-1 text-sm">
                <p className="font-semibold text-primary">{sale.id}</p>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-3 w-3" />
                  <span>{sale.customerName}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(sale.date).toLocaleString('fr-FR')}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="font-bold text-lg">{sale.total.toFixed(2)} DZD</p>
                    <p className="text-xs text-muted-foreground">{sale.itemCount} articles</p>
                </div>
                <Button variant="ghost" size="sm" className="p-2 h-auto">
                    <MoreVertical className="h-5 w-5" />
                </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default RecentPOSTransactions;
