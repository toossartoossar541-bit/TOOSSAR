import React, { useState, useMemo } from 'react';
import { Search, X, UserPlus } from 'lucide-react';
import Button from '../ui/Button';
import { Customer } from '../../types';

interface CustomerSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  customers: Customer[];
  onSelectCustomer: (customer: Customer | null) => void;
}

const CustomerSelectionModal: React.FC<CustomerSelectionModalProps> = ({
  isOpen,
  onClose,
  customers,
  onSelectCustomer,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = useMemo(() => {
    return customers.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm)
    );
  }, [customers, searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-lg flex flex-col h-full max-h-[80vh]">
        <header className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Sélectionner un client</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-1 h-auto">
            <X className="h-5 w-5" />
          </Button>
        </header>
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher par nom ou téléphone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-background border rounded-md pl-10 pr-4 py-2 text-sm"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
            <ul className="divide-y divide-border">
                <li
                    className="p-4 hover:bg-accent cursor-pointer"
                    onClick={() => {
                        onSelectCustomer(null);
                        onClose();
                    }}
                >
                    <p className="font-semibold">Client au comptant</p>
                    <p className="text-sm text-muted-foreground">Vente rapide sans client spécifique</p>
                </li>
                {filteredCustomers.map(customer => (
                    <li
                        key={customer.id}
                        className="p-4 hover:bg-accent cursor-pointer"
                        onClick={() => {
                            onSelectCustomer(customer);
                            onClose();
                        }}
                    >
                        <div className="flex justify-between">
                            <p className="font-semibold">{customer.name}</p>
                            {customer.credit > 0 && (
                                <p className="text-sm text-red-500">Crédit: {customer.credit.toFixed(2)} DZD</p>
                            )}
                        </div>
                        <p className="text-sm text-muted-foreground">{customer.phone}</p>
                    </li>
                ))}
            </ul>
        </div>
        <footer className="p-4 border-t">
            <Button className="w-full">
                <UserPlus className="h-4 w-4 mr-2" />
                Nouveau Client
            </Button>
        </footer>
      </div>
    </div>
  );
};

export default CustomerSelectionModal;
