import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Product } from '../../types';

interface TopProductsProps {
  products: Product[];
}

const TopProducts: React.FC<TopProductsProps> = ({ products }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Produits Populaires</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id} className="flex items-center justify-between">
              <p className="text-sm font-medium">{product.name}</p>
              <p className="text-sm text-muted-foreground">{product.sales} ventes</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TopProducts;
