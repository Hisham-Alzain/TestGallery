import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { CustomTextField } from "@/@core/components/forms/CustomTextField";
import { canChooseRoleInSelect } from "@/modules/settings/roles/role-utils";
import { useGetRoles } from "@/modules/settings/roles/roles-api";
import { LoadingButton } from "@mui/lab";
import { MenuItem, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useGenerateUserAccount } from "../users-api";

interface FormFields {
    password: string;
    account_name: string;
    role: number;
}

export const GenerateUserAccountModal = NiceModal.create<{ userId: number }>(({ userId }) => {
    const { data: roles, isLoading: areRolesLoading } = useGetRoles();
    const { mutate: generateAccount, isLoading } = useGenerateUserAccount();
    const modal = useModal();

    const {
        control,
        formState: { errors },
        handleSubmit
    } = useForm<FormFields>({
        defaultValues: {
            password: "",
            account_name: "",
            role: 0
        }
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        generateAccount(
            { ...data, id: userId },
            {
                onSuccess() {
                    toast.success("تم توليد الحساب بنجاح!");
                    modal.resolve();
                    modal.hide();
                }
            }
        );
    };

    return (
        <Dialog
            sx={{ "& .MuiDialog-paper": { width: "80%", maxHeight: 435, pt: 2 } }}
            open={modal.visible}
            onClose={modal.hide}
            maxWidth='sm'
            scroll='paper'
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: 30, py: 2, mb: 10 }}>
                    توليد حساب
                </DialogTitle>
                <DialogContent dividers>
                    <Controller
                        name='account_name'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                label='اسم الحساب'
                                fullWidth
                                sx={{ mb: 3}}
                                {...field}

                                error={!!errors.account_name}
                                helperText={errors.account_name?.message}
                            />
                        )}
                    />

                    <Controller
                        name='password'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                label='كلمة السر'
                                fullWidth
                                sx={{ mb: 3}}
                                {...field}
                                error={!!errors.password}
                                helperText={errors.password?.message}
                            />
                        )}
                    />

                    <Controller
                        name='role'
                        control={control}
                        rules={{ required: "هذا الحقل مطلوب" }}
                        render={({ field }) => (
                            <CustomTextField
                                isLoading={areRolesLoading}
                                error={!!errors.role}
                                helperText={errors.role?.message}
                                sx={{ mb: 3 }}
                                fullWidth
                                label='الدور'
                                select
                                {...field}
                            >
                                {roles
                                    ?.filter((item) => canChooseRoleInSelect(item.id))
                                    .map((item) => {
                                        return (
                                            <MenuItem key={item.id} value={item.id}>
                                                {item.name}
                                            </MenuItem>
                                        );
                                    })}
                            </CustomTextField>
                        )}
                    />
                </DialogContent>
                <DialogActions sx={{ mt: "auto" }}>
                    <Button onClick={modal.hide}>تراجع</Button>
                    <LoadingButton type='submit' variant='contained' loading={isLoading} autoFocus>
                        تأكيد
                    </LoadingButton>
                </DialogActions>
            </form>
        </Dialog>
    );
});
