import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, User, LayoutGrid } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 bg-card border-b h-16 flex items-center justify-between px-6 z-10">
      <div className="flex items-center gap-4">
        {/* Mobile Sidebar Toggle - can be implemented later */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-background border rounded-md pl-10 pr-4 py-2 w-full sm:w-64 text-sm focus:ring-primary focus:border-primary"
          />
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <Link
          to="/pos"
          className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors"
        >
          <LayoutGrid className="h-5 w-5" />
          <span className="hidden sm:inline">POS</span>
        </Link>
        <button className="p-2 rounded-full hover:bg-accent text-muted-foreground hover:text-accent-foreground">
          <Bell className="h-5 w-5" />
        </button>
        <button className="flex items-center space-x-2 p-1 rounded-full hover:bg-accent">
          <User className="h-8 w-8 rounded-full bg-muted text-muted-foreground p-1" />
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-medium text-foreground">Admin</span>
            <span className="text-xs text-muted-foreground">Gérant</span>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
