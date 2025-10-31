import React, { useMemo } from 'react';
import StatCard from '../components/dashboard/StatCard';
import SalesChart from '../components/dashboard/SalesChart';
import RecentSales from '../components/dashboard/RecentSales';
import TopProducts from '../components/dashboard/TopProducts';
import { DollarSign, Users, CreditCard, Package } from 'lucide-react';
import { generateSalesData, generateRecentSales, generateTopProducts } from '../lib/mockData';

const Dashboard: React.FC = () => {
  const salesData = useMemo(() => generateSalesData(), []);
  const recentSales = useMemo(() => generateRecentSales(5), []);
  const topProducts = useMemo(() => generateTopProducts(5), []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Tableau de Bord</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Ventes Totales"
          value="45,231.89 DZD"
          icon={<DollarSign className="h-5 w-5 text-muted-foreground" />}
          description="+20.1% depuis le mois dernier"
        />
        <StatCard
          title="Clients"
          value="+2350"
          icon={<Users className="h-5 w-5 text-muted-foreground" />}
          description="+180.1% depuis le mois dernier"
        />
        <StatCard
          title="Crédits Actifs"
          value="12,234 DZD"
          icon={<CreditCard className="h-5 w-5 text-muted-foreground" />}
          description="+19% depuis le mois dernier"
        />
        <StatCard
          title="Stock Actif"
          value="+573"
          icon={<Package className="h-5 w-5 text-muted-foreground" />}
          description="+201 depuis le mois dernier"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SalesChart data={salesData} />
        <RecentSales sales={recentSales} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2">
            <TopProducts products={topProducts} />
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
