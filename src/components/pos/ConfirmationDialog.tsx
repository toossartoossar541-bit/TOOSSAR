import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: React.ReactNode;
  confirmButtonText?: string;
  confirmButtonVariant?: 'primary' | 'destructive';
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmButtonText = "Confirmer",
  confirmButtonVariant = 'primary'
}) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="text-muted-foreground">
        {message}
      </div>
      <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Annuler</Button>
          <Button variant={confirmButtonVariant} onClick={onConfirm}>{confirmButtonText}</Button>
      </div>
    </Modal>
  );
};

export default ConfirmationDialog;
