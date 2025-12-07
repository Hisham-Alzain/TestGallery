import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { useGetBeneficiaries } from "@/modules/beneficiaries/beneficiaries-api";
import { LoadingButton } from "@mui/lab";
import { Autocomplete, Checkbox, FormControlLabel, MenuItem, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { MdCheckBox, MdCheckBoxOutlineBlank } from "react-icons/md";
import { toast } from "react-toastify";
import { SendPrivateNotificationRequest, useSendPrivateNotification } from "../notifications-api";

const checkboxIcon = <MdCheckBoxOutlineBlank fontSize='small' />;
const checkedCheckboxIcon = <MdCheckBox fontSize='small' />;

interface FormFields {
    title: string;
    body: string;
    type: number;
    target_users?: number;
    ids_list?: { value: number; label: string }[];
    choose_id_list: boolean;
}

export const PrivateNotificationsModal = NiceModal.create(() => {
    const modal = useModal();

    const { data: beneficiaries, isLoading: areBeneficiaresLoading } = useGetBeneficiaries({ limit: 99999 });
    const { mutate: sendNotification, isLoading } = useSendPrivateNotification();

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm<FormFields>({
        defaultValues: {
            title: "",
            body: "",
            choose_id_list: true,
            ids_list: [],
            type: 3
        }
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        // https://www.codemzy.com/blog/copying-object-without-property-javascript
        const { target_users, ids_list, choose_id_list, ...rest } = data;

        const dataToSend: SendPrivateNotificationRequest = rest;

        if (chooseIdList) dataToSend.ids_list = ids_list?.map((item) => item.value);
        else dataToSend.target_users = target_users;

        sendNotification(dataToSend, {
            onSuccess() {
                toast.success("تم إرسال الإشعار بنجاح!");
                modal.hide();
            }
        });
    };

    const chooseIdList = watch("choose_id_list");

    return (
        <Dialog
            sx={{ "& .MuiDialog-paper": { maxHeight: 700, pt: 2 } }}
            open={modal.visible}
            onClose={modal.hide}
            maxWidth='md'
            scroll='paper'
        >
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: 30, py: 2, mb: 10 }}>
                    إرسال إشعار خاص
                </DialogTitle>
                <DialogContent dividers>
                    <Controller
                        name='title'
                        control={control}
                        rules={{ required: "هذا الحقل مطلوب" }}
                        render={({ field }) => (
                            <TextField
                                sx={{ mb: 4 }}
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
                                sx={{ mb: 4 }}
                                error={!!errors.body}
                                helperText={errors.body?.message}
                                {...field}
                                label='الرسالة'
                            />
                        )}
                    />

                    <Controller
                        name='type'
                        control={control}
                        rules={{ required: "هذا الحقل مطلوب" }}
                        render={({ field }) => (
                            <TextField
                                fullWidth
                                sx={{ mb: 4 }}
                                select
                                error={!!errors.type}
                                helperText={errors.type?.message}
                                {...field}
                                label='نوع الإشعار'
                            >
                                <MenuItem value={3}>إعلان</MenuItem>
                                <MenuItem value={4}>معونة</MenuItem>
                            </TextField>
                        )}
                    />

                    <Controller
                        name='choose_id_list'
                        control={control}
                        render={({ field }) => (
                            <FormControlLabel
                                control={<Checkbox {...field} checked={field.value} />}
                                label='اختيار أشخاص محددين؟'
                                sx={{ mb: 2 }}
                            />
                        )}
                    />

                    {chooseIdList ? (
                        <Controller
                            control={control}
                            name='ids_list'
                            shouldUnregister
                            render={({ field }) => (
                                <Autocomplete
                                    value={field.value}
                                    onBlur={field.onBlur}
                                    onChange={(e, value) => {
                                        field.onChange(value);
                                    }}
                                    multiple
                                    disableCloseOnSelect
                                    renderInput={(params) => <TextField {...params} label='أسماء المستفيدين' />}
                                    options={
                                        beneficiaries?.items?.map((item) => ({
                                            value: item.id,
                                            label: item.name
                                        })) ?? []
                                    }
                                    renderOption={(props, option, { selected }) => {
                                        console.log(selected);
                                        return (
                                            <li {...props}>
                                                <Checkbox
                                                    icon={checkboxIcon}
                                                    checkedIcon={checkedCheckboxIcon}
                                                    style={{ marginRight: 8 }}
                                                    checked={selected}
                                                />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    isOptionEqualToValue={(option, value) => {
                                        return option.value == value.value;
                                    }}
                                />
                            )}
                        />
                    ) : (
                        <Controller
                            name='target_users'
                            control={control}
                            rules={{ required: "هذا الحقل مطلوب" }}
                            shouldUnregister
                            render={({ field }) => (
                                <TextField
                                    fullWidth
                                    select
                                    error={!!errors.type}
                                    helperText={errors.type?.message}
                                    {...field}
                                    label='من سيستلم الإشعار'
                                >
                                    <MenuItem value={1}>الموظفين فقط</MenuItem>
                                    <MenuItem value={2}>المستفيدين فقط</MenuItem>
                                    <MenuItem value={3}>المستفيدين مع الحسابات فقط</MenuItem>
                                    <MenuItem value={4}>المستفيدين بدون الحسابات فقط</MenuItem>
                                </TextField>
                            )}
                        />
                    )}
                </DialogContent>

                <DialogActions>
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
