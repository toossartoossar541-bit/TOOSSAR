import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingCart, Package, Users, Truck, DollarSign, BarChart2, Settings, LifeBuoy } from 'lucide-react';

const navItems = [
  { to: '/', icon: Home, label: 'Tableau de bord' },
  { to: '/ventes', icon: ShoppingCart, label: 'Ventes' },
  { to: '/achats', icon: Package, label: 'Achats' },
  { to: '/stock', icon: Truck, label: 'Stock' },
  { to: '/clients', icon: Users, label: 'Clients' },
  { to: '/finance', icon: DollarSign, label: 'Finance' },
  { to: '/rapports', icon: BarChart2, label: 'Rapports' },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-card border-r fixed h-full">
      <div className="flex items-center justify-center h-16 border-b">
        <DollarSign className="h-8 w-8 text-primary" />
        <span className="ml-2 text-xl font-bold text-foreground">DZ-Cashier</span>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t">
        <NavLink
            to="/parametres"
            className={({ isActive }) =>
              `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`
            }
          >
            <Settings className="w-5 h-5 mr-3" />
            Paramètres
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
