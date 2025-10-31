import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus, Trash2, User, X, Clock, Package, ShoppingBag } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { generatePOSProducts, generateCustomers, generatePOSSales } from '../lib/mockData';
import { POSProduct, CartItem, Customer, POSSale } from '../types';
import CustomerSelectionModal from '../components/pos/CustomerSelectionModal';
import RecentPOSTransactions from '../components/pos/RecentPOSTransactions';
import PaymentModal from '../components/pos/PaymentModal';
import ConfirmationDialog from '../components/pos/ConfirmationDialog';
import SaleSuccessModal from '../components/pos/SaleSuccessModal';

const ProductGrid: React.FC<{products: POSProduct[], onProductClick: (product: POSProduct) => void}> = ({ products, onProductClick }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
    {products.map(product => (
      <Card key={product.id} className="overflow-hidden cursor-pointer hover:border-primary transition-colors group" onClick={() => onProductClick(product)}>
        <div className="relative">
          <img src={product.image} alt={product.name} className="h-32 w-full object-cover" />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Plus className="h-8 w-8 text-white"/>
          </div>
        </div>
        <CardContent className="p-3">
          <h3 className="text-sm font-medium truncate">{product.name}</h3>
          <p className="text-lg font-semibold">{product.price.toFixed(2)} DZD</p>
          <p className={`text-xs ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {product.stock > 0 ? `${product.stock} en stock` : 'Rupture de stock'}
          </p>
        </CardContent>
      </Card>
    ))}
  </div>
);


const POS: React.FC = () => {
  const [products] = useState<POSProduct[]>(() => generatePOSProducts(40));
  const [customers] = useState<Customer[]>(() => generateCustomers(20));
  const [recentSales] = useState<POSSale[]>(() => generatePOSSales(15));
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('products');

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCreditConfirmOpen, setIsCreditConfirmOpen] = useState(false);
  const [isSaleSuccessOpen, setIsSaleSuccessOpen] = useState(false);
  const [lastSaleInfo, setLastSaleInfo] = useState({ total: 0, change: 0 });
  const [wasCreditSale, setWasCreditSale] = useState(false);

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);
  const recentProducts = useMemo(() => products.slice(0, 10), [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      (p.name.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (activeCategory === 'All' || p.category === activeCategory)
    );
  }, [products, searchTerm, activeCategory]);

  const handleAddToCart = (product: POSProduct) => {
    if (product.stock === 0) return;
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, amount: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + amount;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const cartSubtotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.quantity, 0), [cart]);
  const cartTVA = useMemo(() => cartSubtotal * 0.19, [cartSubtotal]); // Assuming 19% TVA
  const cartTotal = useMemo(() => cartSubtotal + cartTVA, [cartSubtotal, cartTVA]);
  const customerBalance = useMemo(() => selectedCustomer?.credit || 0, [selectedCustomer]);
  const totalToPay = useMemo(() => cartTotal + customerBalance, [cartTotal, customerBalance]);

  const resetSale = () => {
    setCart([]);
    setSelectedCustomer(null);
    setSearchTerm('');
    setActiveCategory('All');
    setActiveTab('products');
  };

  const handleConfirmPayment = (paymentMethod: string, amountReceived: number) => {
    setIsPaymentModalOpen(false);
    
    const change = (paymentMethod === 'Espèces' && amountReceived > totalToPay) ? amountReceived - totalToPay : 0;
    setLastSaleInfo({ total: totalToPay, change });
    setWasCreditSale(false);
    setIsSaleSuccessOpen(true);
    
    resetSale();
  };

  const handleConfirmCredit = () => {
    setIsCreditConfirmOpen(false);
    
    setLastSaleInfo({ total: cartTotal, change: 0 });
    setWasCreditSale(true);
    setIsSaleSuccessOpen(true);
    
    resetSale();
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'products':
        return <ProductGrid products={filteredProducts} onProductClick={handleAddToCart} />;
      case 'recentSales':
        return <RecentPOSTransactions sales={recentSales} />;
      case 'recentProducts':
        return <ProductGrid products={recentProducts} onProductClick={handleAddToCart} />;
      default:
        return null;
    }
  }

  return (
    <>
      <CustomerSelectionModal 
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        customers={customers}
        onSelectCustomer={setSelectedCustomer}
      />
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        totalAmount={totalToPay}
        onConfirm={handleConfirmPayment}
      />
      <ConfirmationDialog
        isOpen={isCreditConfirmOpen}
        onClose={() => setIsCreditConfirmOpen(false)}
        onConfirm={handleConfirmCredit}
        title="Confirmer la Vente à Crédit"
        message={
          <span>
            Êtes-vous sûr de vouloir ajouter <strong className="text-foreground">{cartTotal.toFixed(2)} DZD</strong> au crédit de <strong className="text-foreground">{selectedCustomer?.name}</strong> ?
          </span>
        }
        confirmButtonText="Oui, Ajouter au Crédit"
      />
      <SaleSuccessModal
        isOpen={isSaleSuccessOpen}
        onClose={() => setIsSaleSuccessOpen(false)}
        saleInfo={lastSaleInfo}
        isCreditSale={wasCreditSale}
      />
      <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)] bg-muted/40">
        {/* Main Content */}
        <div className="flex-1 p-4 lg:p-6 flex flex-col">
          <header className="mb-4">
            <h1 className="text-2xl font-bold mb-4">Point de Vente</h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-background border rounded-md pl-10 pr-4 py-2 text-sm focus:ring-primary focus:border-primary"
                />
              </div>
            </div>
            <div className="border-b mt-4">
              <div className="flex flex-wrap -mb-px gap-4 text-sm font-medium text-center">
                  <button onClick={() => setActiveTab('products')} className={`inline-flex items-center gap-2 p-3 border-b-2 ${activeTab === 'products' ? 'border-primary text-primary' : 'border-transparent hover:text-gray-600 hover:border-gray-300'}`}>
                    <Package className="h-4 w-4" /> Tous les produits
                  </button>
                  <button onClick={() => setActiveTab('recentSales')} className={`inline-flex items-center gap-2 p-3 border-b-2 ${activeTab === 'recentSales' ? 'border-primary text-primary' : 'border-transparent hover:text-gray-600 hover:border-gray-300'}`}>
                    <ShoppingBag className="h-4 w-4" /> Ventes Récentes
                  </button>
                  <button onClick={() => setActiveTab('recentProducts')} className={`inline-flex items-center gap-2 p-3 border-b-2 ${activeTab === 'recentProducts' ? 'border-primary text-primary' : 'border-transparent hover:text-gray-600 hover:border-gray-300'}`}>
                    <Clock className="h-4 w-4" /> Produits Récents
                  </button>
              </div>
            </div>
            {activeTab === 'products' && (
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={activeCategory === category ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            )}
          </header>
          <div className="flex-1 overflow-y-auto pr-2">
            {renderContent()}
          </div>
        </div>

        {/* Right Sidebar - Cart */}
        <aside className="w-full lg:w-96 bg-card border-l flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Commande Actuelle</h2>
            <div className="mt-2 flex items-center gap-2 p-2 rounded-md bg-muted">
              <User className="h-5 w-5 text-muted-foreground"/>
              <span className="text-sm font-medium flex-1 truncate">{selectedCustomer?.name || 'Client au comptant'}</span>
              <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setIsCustomerModalOpen(true)}>Changer</Button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground mt-8">Le panier est vide</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="h-12 w-12 rounded-md object-cover"/>
                  <div className="flex-1">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.price.toFixed(2)} DZD</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => handleUpdateQuantity(item.id, -1)}><Minus className="h-3 w-3"/></Button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => handleUpdateQuantity(item.id, 1)}><Plus className="h-3 w-3"/></Button>
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive" onClick={() => setCart(cart.filter(c => c.id !== item.id))}><Trash2 className="h-4 w-4"/></Button>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t bg-muted/50 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span>{cartSubtotal.toFixed(2)} DZD</span>
              </div>
              <div className="flex justify-between">
                <span>TVA (19%)</span>
                <span>{cartTVA.toFixed(2)} DZD</span>
              </div>
              <div className="flex justify-between text-red-500">
                <span>Solde Précédent</span>
                <span>{customerBalance.toFixed(2)} DZD</span>
              </div>
              <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                <span>Total à Payer</span>
                <span>{totalToPay.toFixed(2)} DZD</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div title={!selectedCustomer && cart.length > 0 ? "Veuillez sélectionner un client pour une vente à crédit" : undefined}>
                <Button
                  size="lg"
                  variant="outline"
                  disabled={!selectedCustomer || cart.length === 0}
                  onClick={() => setIsCreditConfirmOpen(true)}
                  className="w-full"
                >
                  Crédit
                </Button>
              </div>
              <Button size="lg" disabled={cart.length === 0} onClick={() => setIsPaymentModalOpen(true)}>Payer</Button>
            </div>
            <Button size="md" variant="destructive" className="w-full" onClick={() => setCart([])} disabled={cart.length === 0}>
              <X className="h-4 w-4 mr-2" /> Annuler la commande
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
};

export default POS;
