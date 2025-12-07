import { CustomTextField } from "@/@core/components/forms/CustomTextField";
import { FormErrorMessage } from "@/@core/components/forms/FormErrorMessage";
import { getDiffForEdit } from "@/utils/get-diff-for-edit";
import { LoadingButton } from "@mui/lab";
import { Box, Button, Card, CircularProgress, IconButton, MenuItem, TextField, Typography } from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import { useTheme } from "@mui/material/styles";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { Controller, SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { MdAdd, MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { useAddDonation, useEditDonation, useGetDonationDetails, useGetDonationPreStoreData } from "../donations-api";

interface FormFields {
    benefactor_id: number; // 0 == unknown person
    name: string;
    type_id: number;
    deliver_name: string;
    notes?: string;
    recived_at: string; //2022-05-05
    recived_by: number;
    items: { id?: number; name: string; amount: number; unit: string }[];
}

type DonationFormProps = {
    id?: any;
};

const redirectURL = "/donations";

export const DonationForm = ({ id }: DonationFormProps) => {
    const router = useRouter();

    const { data: details, isFetching: isDetailsFetching } = useGetDonationDetails({
        id
    });

    const { data: preStoreData, isLoading: isPrestoreLoading } = useGetDonationPreStoreData();

    const { mutate: addItem, isLoading: isAddLoading } = useAddDonation();
    const { mutate: editItem, isLoading: isEditLoading } = useEditDonation();

    const isLoading = isAddLoading || isEditLoading || isPrestoreLoading;

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors }
    } = useForm<FormFields>({
        defaultValues: {
            items: [
                {
                    amount: 0,
                    unit: "",
                    name: ""
                }
            ],
            benefactor_id: 0,
            name: "",
            type_id: 0,
            deliver_name: "",
            recived_at: "",
        }
    });

    const {
        append,
        remove,
        fields: donationFields
    } = useFieldArray({
        control,
        name: "items",
        rules: {
            validate: (values) => {
                return values.length > 0 || "هذا الحقل مطلوب!";
            }
        }
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        const { newItems, editedItems, deletedIds } = getDiffForEdit(data?.items, details?.items);

        if (id) {
            editItem(
                {
                    ...data,
                    edited_items: editedItems,
                    deleted_items: deletedIds,
                    items: newItems,
                    id
                },
                {
                    onSuccess() {
                        toast.success("تم تعديل معلومات بنجاح!");
                        router.push(redirectURL);
                    }
                }
            );
        } else {
            addItem(data, {
                onSuccess() {
                    toast.success("تم إضافة التبرع بنجاح!");
                    router.push(redirectURL);
                }
            });
        }
    };

    useEffect(() => {
        if (details) {
            setValue("benefactor_id", details.benefactor_id);

            setValue("type_id", details.type_id);
            setValue("notes", details.notes);

            setValue("items", details.items);
            setValue("name", details.name);

            setValue("deliver_name", details.deliver_name);
            setValue("recived_by", details.recived_by);

            setValue("recived_at", new Date(details.recived_at).toLocaleDateString("en-ca"));
        }
    }, [details, setValue]);

    const theme = useTheme();

    return (
        <Card sx={{ minHeight: "500px", display: "flex", flexFlow: "column", py: 4, px: 6 }}>
            {isDetailsFetching ? (
                <CircularProgress size={50} sx={{ mx: "auto" }} />
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} style={{ flexGrow: 1, display: "flex", flexFlow: "column" }}>
                    <Grid container spacing={10}>
                        <Grid xs={4}>
                            <Controller
                                name='name'
                                rules={{ required: "هذا الحقل مطلوب" }}
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        error={!!errors.name}
                                        helperText={errors.name?.message}
                                        fullWidth
                                        label='اسم التبرع'
                                    />
                                )}
                            />
                        </Grid>

                        <Grid xs={4}>
                            <Controller
                                name='benefactor_id'
                                rules={{ required: "هذا الحقل مطلوب" }}
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        value={field.value}
                                        isLoading={isPrestoreLoading}
                                        select
                                        fullWidth
                                        label='المتبرع'
                                        error={!!errors.benefactor_id}
                                        helperText={errors.benefactor_id?.message}
                                    >
                                        <MenuItem value={0}>مجهول</MenuItem>
                                        {preStoreData?.benefactors?.map((item) => (
                                            <MenuItem key={item.id} value={item.id}>
                                                {item.name}
                                            </MenuItem>
                                        ))}
                                    </CustomTextField>
                                )}
                            />
                        </Grid>

                        <Grid xs={4}>
                            <Controller
                                name='type_id'
                                control={control}
                                rules={{ required: "هذا الحقل مطلوب" }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        isLoading={isPrestoreLoading}
                                        select
                                        fullWidth
                                        error={!!errors.type_id}
                                        helperText={errors.type_id?.message}
                                        label='نوع التبرع'
                                    >
                                        {preStoreData?.types?.map((item) => (
                                            <MenuItem key={item.id} value={item.id}>
                                                {item.name}
                                            </MenuItem>
                                        ))}
                                    </CustomTextField>
                                )}
                            />
                        </Grid>

                        <Grid xs={3}>
                            <Controller
                                control={control}
                                rules={{ required: "تاريخ الاستلام مطلوب" }}
                                name='recived_at'
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        sx={{ mb: 3 }}
                                        helperText={errors?.recived_at?.message}
                                        error={!!errors?.recived_at}
                                        fullWidth
                                        label={`تاريخ الاستلام`}
                                        type='date'
                                        InputLabelProps={{
                                            shrink: true
                                        }}
                                    />
                                )}
                            />
                        </Grid>

                        <Grid xs={4}>
                            <Controller
                                name='deliver_name'
                                rules={{ required: "هذا الحقل مطلوب" }}
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        fullWidth
                                        error={!!errors.deliver_name}
                                        helperText={errors.deliver_name?.message}
                                        {...field}
                                        label='اسم الموظف الذي وصله'
                                    />
                                )}
                            />
                        </Grid>

                        <Grid xs={4}>
                            <Controller
                                name='recived_by'
                                control={control}
                                rules={{ required: "هذا الحقل مطلوب" }}
                                render={({ field }) => (
                                    <CustomTextField
                                        isLoading={isPrestoreLoading}
                                        select
                                        fullWidth
                                        defaultValue=""
                                        error={!!errors.recived_by}
                                        helperText={errors.recived_by?.message}
                                        {...field}
                                        label='الموظف الذي استلم'
                                    >
                                        {preStoreData?.employees?.map((item) => {
                                            return (
                                                <MenuItem key={item.id} value={item.id}>
                                                    {item.name}
                                                </MenuItem>
                                            );
                                        })}
                                    </CustomTextField>
                                )}
                            />
                        </Grid>
                    </Grid>

                    <Typography sx={{ fontSize: 24, fontWeight: 600, my: 7 }}>مواد التبرع</Typography>
                    <FormErrorMessage error={errors.items?.root} />

                    {donationFields.map((item, index) => (
                        <Grid container spacing={10} mb={3} alignItems='center' key={item.id}>
                            <Grid xs={3}>
                                <Controller
                                    control={control}
                                    name={`items.${index}.name` as const}
                                    rules={{ required: "هذا الحقل مطلوب" }}
                                    render={({ field }) => (
                                        <TextField
                                            error={!!errors.items?.[index]?.name}
                                            helperText={errors.items?.[index]?.name?.message}
                                            {...field}
                                            fullWidth
                                            label='الاسم'
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid xs={3}>
                                <Controller
                                    control={control}
                                    name={`items.${index}.amount` as const}
                                    rules={{ required: "هذا الحقل مطلوب" }}
                                    render={({ field }) => (
                                        <TextField
                                            error={!!errors.items?.[index]?.amount}
                                            helperText={errors.items?.[index]?.amount?.message}
                                            {...field}
                                            fullWidth
                                            label='الكمية'
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid xs={3}>
                                <Controller
                                    control={control}
                                    name={`items.${index}.unit` as const}
                                    rules={{ required: "هذا الحقل مطلوب" }}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            error={!!errors.items?.[index]?.unit}
                                            helperText={errors.items?.[index]?.unit?.message}
                                            select
                                            fullWidth
                                            label='الوحدة'
                                        >
                                            {preStoreData?.donationUnits?.map((item) => (
                                                <MenuItem key={item} value={item}>
                                                    {item}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    )}
                                />
                            </Grid>

                            <Grid xs={3}>
                                <IconButton onClick={() => remove(index)}>
                                    <MdDelete color={theme.palette.error.main} />
                                </IconButton>
                            </Grid>
                        </Grid>
                    ))}

                    <Box display='flex'>
                        <Button
                            onClick={() =>
                                append({
                                    name: "",
                                    amount: 0,
                                    unit: ""
                                })
                            }
                            sx={{ mr: "auto", mb: 10, display: "flex", gap: 2 }}
                            variant='outlined'
                        >
                            <MdAdd fontSize={20} /> إضافة مادة أخرى
                        </Button>
                    </Box>

                    <LoadingButton
                        type='submit'
                        variant='contained'
                        sx={{ mt: "auto", width: "max-content" }}
                        loading={isLoading}
                    >
                        {id ? "تعديل معلومات التبرع" : "إضافة تبرع"}
                    </LoadingButton>
                </form>
            )}
        </Card>
    );
};
