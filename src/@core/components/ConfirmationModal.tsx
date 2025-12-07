import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { ReactNode, useState } from "react";

import { LoadingButton } from "@mui/lab";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export type ConfirmationModalProps = {
    onConfirm: () => Promise<void>;
    onCancel?: () => void;

    title?: ReactNode;
    body?: ReactNode;
};

export const ConfirmationModal = NiceModal.create<ConfirmationModalProps>(({ onConfirm, onCancel, title, body }) => {
    const [isLoading, setIsLoading] = useState(false);

    const modal = useModal();

    return (
        <Dialog
            sx={{ "& .MuiDialog-paper": { width: "80%", maxHeight: 435, pt: 2 } }}
            open={modal.visible}
            onClose={modal.hide}
            maxWidth='sm'
        >
            <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: 30, py: 2, mb: 10 }}>
                {title ?? "هل أنت متأكد؟"}
            </DialogTitle>
            {body && (
                <DialogContent dividers>
                    <DialogContentText>{body}</DialogContentText>
                </DialogContent>
            )}
            <DialogActions sx={{ mt: "auto" }}>
                <Button
                    onClick={() => {
                        if (onCancel) onCancel();
                        else modal.hide();
                    }}
                >
                    لا
                </Button>
                <LoadingButton
                    variant='contained'
                    loading={isLoading}
                    onClick={async () => {
                        try {
                            setIsLoading(true);
                            await onConfirm();
                            setIsLoading(false);
                            modal.hide();
                        } catch {
                            setIsLoading(false);
                        }
                    }}
                    autoFocus
                >
                    نعم
                </LoadingButton>
            </DialogActions>
        </Dialog>
    );
});
