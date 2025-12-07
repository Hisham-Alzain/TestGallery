import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { LoadingButton } from "@mui/lab";
import { TextField } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useSendPublicNotification } from "../notifications-api";

interface FormFields {
    title: string;
    body: string;
}

export const PublicNotificationsModal = NiceModal.create(() => {
    const modal = useModal();
    const { mutate: sendNotification, isLoading } = useSendPublicNotification();

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<FormFields>({
        defaultValues: {
            title: "",
            body: ""
        }
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        sendNotification(data, {
            onSuccess() {
                toast.success("تم إرسال الإشعار بنجاح!");
                modal.hide();
            }
        });
    };

    return (
        <Dialog
            sx={{ "& .MuiDialog-paper": { width: "80%", maxHeight: 435, pt: 2 } }}
            open={modal.visible}
            onClose={modal.hide}
            maxWidth='sm'
            scroll="paper"
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: 30, py: 2, mb: 10 }}>
                    إرسال إشعار عام
                </DialogTitle>
                <DialogContent dividers>
                    <Controller
                        name='title'
                        control={control}
                        rules={{ required: "هذا الحقل مطلوب" }}
                        render={({ field }) => (
                            <TextField
                                sx={{mb: 3}}
                                fullWidth
                                error={!!errors.title}
                                helperText={errors.title?.message}
                                {...field}
                                label='العنوان'
                            />
                        )}
                    />

                    <Controller
                        name='body'
                        control={control}
                        rules={{ required: "هذا الحقل مطلوب" }}
                        render={({ field }) => (
                            <TextField
                                fullWidth
                                error={!!errors.body}
                                helperText={errors.body?.message}
                                {...field}
                                label='الرسالة'
                            />
                        )}
                    />
                </DialogContent>

                <DialogActions sx={{ mt: "auto" }}>
                    <Button onClick={modal.hide} disabled={isLoading}>
                        الرجوع
                    </Button>
                    <LoadingButton type='submit' variant='contained' loading={isLoading} autoFocus>
                        إرسال
                    </LoadingButton>
                </DialogActions>
            </form>
        </Dialog>
    );
});
