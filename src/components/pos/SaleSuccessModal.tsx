import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { CheckCircle, Printer } from 'lucide-react';

interface SaleSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  saleInfo: {
    total: number;
    change: number;
  };
  isCreditSale: boolean;
}

const SaleSuccessModal: React.FC<SaleSuccessModalProps> = ({ isOpen, onClose, saleInfo, isCreditSale }) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isCreditSale ? "Crédit Ajouté" : "Vente Réussie"}>
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold">{isCreditSale ? "Ajouté au crédit avec succès !" : "Vente complétée !"}</h3>
        
        <div className="bg-muted p-4 rounded-lg text-left space-y-2">
            <div className="flex justify-between text-lg">
                <span>Total de la transaction:</span>
                <span className="font-semibold">{saleInfo.total.toFixed(2)} DZD</span>
            </div>
            {!isCreditSale && saleInfo.change > 0 && (
                <div className="flex justify-between text-lg">
                    <span>Monnaie rendue:</span>
                    <span className="font-semibold">{saleInfo.change.toFixed(2)} DZD</span>
                </div>
            )}
        </div>

      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button variant="outline" onClick={onClose}>
          <Printer className="h-4 w-4 mr-2" />
          Imprimer le reçu
        </Button>
        <Button onClick={onClose}>
          Nouvelle Vente
        </Button>
      </div>
    </Modal>
  );
};

export default SaleSuccessModal;
