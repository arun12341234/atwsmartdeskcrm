import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Loader2 } from 'lucide-react';

interface ConfirmDialogProps {
  /**
   * Controls whether the dialog is open.
   */
  isOpen: boolean;
  /**
   * Function to call when the dialog is closed (e.g., clicking 'Cancel' or the 'x' button).
   */
  onClose: () => void;
  /**
   * Function to call when the user confirms the action.
   */
  onConfirm: () => void;
  /**
   * The main title of the dialog (e.g., "Delete Customer?").
   */
  title: string;
  /**
   * The descriptive text inside the dialog (e.g., "This action cannot be undone.").
   */
  description: string;
  /**
   * Optional text for the confirm button (defaults to "Confirm").
   */
  confirmText?: string;
  /**
   * The variant for the confirmation button.
   * @default 'destructive'
   */
  confirmVariant?: 'default' | 'destructive' | 'outline' | 'secondary';
  /**
   * Optional loading state for the confirm button.
   */
  isConfirming?: boolean;
}

/**
 * A reusable modal component for confirming destructive actions.
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  confirmVariant = 'destructive',
  isConfirming = false,
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
            {title}
          </DialogTitle>
          <DialogDescription className="pt-2">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isConfirming}
          >
            Cancel
          </Button>
          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            disabled={isConfirming}
          >
            {isConfirming ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

