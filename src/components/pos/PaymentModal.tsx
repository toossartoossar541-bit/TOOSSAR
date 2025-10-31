import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Banknote, CreditCard, Landmark, Smartphone } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (paymentMethod: string, amountReceived: number) => void;
  totalAmount: number;
}

const paymentMethods = [
  { name: 'Espèces', icon: Banknote },
  { name: 'Edahabia', icon: CreditCard },
  { name: 'CCP', icon: Landmark },
  { name: 'Virement', icon: Smartphone },
];

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onConfirm, totalAmount }) => {
  const [selectedMethod, setSelectedMethod] = useState('Espèces');
  const [amountReceived, setAmountReceived] = useState('');
  const [change, setChange] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      setAmountReceived(totalAmount.toFixed(2));
      setSelectedMethod('Espèces');
    }
  }, [isOpen, totalAmount]);

  useEffect(() => {
    const received = parseFloat(amountReceived);
    if (!isNaN(received) && received >= totalAmount) {
      setChange(received - totalAmount);
    } else {
      setChange(0);
    }
  }, [amountReceived, totalAmount]);

  const handleConfirm = () => {
    onConfirm(selectedMethod, parseFloat(amountReceived) || 0);
  };

  const isCashPaymentInvalid = selectedMethod === 'Espèces' && (parseFloat(amountReceived) < totalAmount || isNaN(parseFloat(amountReceived)));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Finaliser le Paiement" className="max-w-lg">
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Total à Payer</p>
          <p className="text-4xl font-bold tracking-tight">{totalAmount.toFixed(2)} DZD</p>
        </div>
        
        <div>
          <p className="text-sm font-medium mb-2">Méthode de paiement</p>
          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map(method => (
              <Button
                key={method.name}
                variant={selectedMethod === method.name ? 'primary' : 'outline'}
                onClick={() => setSelectedMethod(method.name)}
                className="flex items-center justify-start gap-3 p-3 h-auto text-base"
              >
                <method.icon className="h-5 w-5 text-muted-foreground" />
                <span>{method.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {selectedMethod === 'Espèces' && (
          <div>
            <label htmlFor="amount-received" className="block text-sm font-medium text-muted-foreground mb-1">Montant Reçu</label>
            <input
              id="amount-received"
              type="number"
              value={amountReceived}
              onChange={(e) => setAmountReceived(e.target.value)}
              placeholder={totalAmount.toFixed(2)}
              className="w-full bg-input border rounded-md px-3 py-2 text-lg text-right focus:ring-primary focus:border-primary"
            />
            {change > 0 && (
                <div className="mt-2 text-right text-muted-foreground">
                    <p>Monnaie à rendre: <span className="font-semibold text-foreground text-lg">{change.toFixed(2)} DZD</span></p>
                </div>
            )}
          </div>
        )}
      </div>
      <div className="mt-8 flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>Annuler</Button>
        <Button
          onClick={handleConfirm}
          disabled={isCashPaymentInvalid}
        >
          Valider le Paiement
        </Button>
      </div>
    </Modal>
  );
};

export default PaymentModal;
