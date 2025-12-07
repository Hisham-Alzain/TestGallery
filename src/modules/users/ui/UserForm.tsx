// TODO
import { CustomTextField } from "@/@core/components/forms/CustomTextField";
import { canChooseRoleInSelect } from "@/modules/settings/roles/role-utils";
import { useGetRoles } from "@/modules/settings/roles/roles-api";
import { getDiffForEdit } from "@/utils/get-diff-for-edit";
import { LoadingButton } from "@mui/lab";
import {
    Box,
    Button,
    Card,
    Checkbox,
    FormControlLabel,
    IconButton,
    MenuItem,
    TextField,
    Typography,
    useTheme
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { Controller, SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { MdAdd, MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { useAddUser, useEditUser, useGetUserDetails } from "../users-api";

interface FormFields {
    first_name: string;
    mid_name?: string;
    last_name: string;
    ID_number: string;
    password?: string;
    account_name?: string;
    has_account: boolean;
    is_male: 1 | 0;
    is_volunteer: 1 | 0;
    address: string;
    salary?: string;
    job_title: string;
    role: number;
    contacts: {
        id?: string | number;
        link: string;
    }[];
}

export const UserForm = ({ userId }) => {
    const {
        control,
        handleSubmit,
        setValue,
        getValues,
        watch,
        formState: { errors }
    } = useForm<FormFields>({
        defaultValues: {
            first_name: "",
            last_name: "",
            password: "",
            ID_number: "",
            account_name: "",
            is_male: 1,
            is_volunteer: 1,
            role: 1,
            has_account: true,

            address: "",
            salary: "",
            job_title: "",
            contacts: [
                {
                    link: ""
                }
            ]
        }
    });

    watch(["is_volunteer", "has_account"]);

    const { push } = useRouter();

    const { data: roles, isLoading: areRolesLoading } = useGetRoles();

    const { mutate: addUser, isLoading: isAddUserLoading } = useAddUser();
    const { mutate: editUser, isLoading: isEditUserLoading } = useEditUser();
    const { data: userDetails } = useGetUserDetails({ employeeId: userId });

    const isLoading = isAddUserLoading || isEditUserLoading;

    const theme = useTheme();

    const {
        append,
        remove,
        fields: contactFields
    } = useFieldArray({
        control,
        name: "contacts",
        rules: {
            validate(params) {
                return params.length >= 1 || "يجب أن يكون هناك طريقة تواصل واحدة على الأقل";
            }
        }
    });

    useEffect(() => {
        if (userDetails) {
            setValue("contacts", userDetails.contacts);
            setValue("account_name", userDetails.account_name);
            setValue("ID_number", userDetails.ID_number);
            setValue("address", userDetails.address);
            setValue("first_name", userDetails.first_name);
            setValue("last_name", userDetails.last_name);
            setValue("mid_name", userDetails.mid_name);
            setValue("job_title", userDetails.job_title);
            setValue("salary", userDetails.salary);
            setValue("role", userDetails.role);
            setValue("has_account", !!userDetails.account_name);

            setValue("is_volunteer", userDetails.is_volunteer ? 1 : 0);
            setValue("is_male", userDetails.is_male ? 1 : 0);
        }
    }, [userDetails, setValue]);

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        const { newItems, editedItems, deletedIds } = getDiffForEdit(data?.contacts, userDetails?.contacts);

        if (userId) {
            editUser(
                {
                    ...data,
                    is_male: !!data.is_male,
                    is_volunteer: !!data.is_volunteer,
                    salary: data.is_volunteer ? "0" : data.salary,
                    id: userId,
                    contacts: newItems,
                    edited_contacts: editedItems,
                    deleted_contacts: deletedIds
                },
                {
                    onSuccess() {
                        toast.success("تم تعديل المستخدم بنجاح!");
                        push("/users");
                    }
                }
            );
        } else {
            addUser(
                {
                    ...data,
                    is_male: !!data.is_male,
                    is_volunteer: !!data.is_volunteer,
                    has_account: data.has_account,
                    salary: data.is_volunteer ? "0" : data.salary
                },
                {
                    onSuccess() {
                        toast.success("تمت إضافة المستخدم بنجاح!");
                        push("/users");
                    }
                }
            );
        }
    };

    return (
        <Card sx={{ minHeight: "500px", display: "flex", flexFlow: "column", py: 4, px: 6 }}>
            <form onSubmit={handleSubmit(onSubmit)} style={{ flexGrow: 1, display: "flex", flexFlow: "column" }}>
                <Typography variant='h4' sx={{ fontWeight: 600, mb: 6, pb: 6 }}>
                    {userId ? `تعديل معلومات المستخدم: ${userDetails?.name}` : "إضافة مستخدم جديد"}
                </Typography>
                <Grid container spacing={10}>
                    <Grid xs={4}>
                        <Controller
                            name='first_name'
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.first_name}
                                    helperText={errors.first_name?.message}
                                    fullWidth
                                    {...field}
                                    label='اسم المستخدم'
                                />
                            )}
                        />
                    </Grid>

                    <Grid xs={4}>
                        <Controller
                            name='mid_name'
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.mid_name}
                                    helperText={errors.mid_name?.message}
                                    fullWidth
                                    {...field}
                                    label='اسم الأب'
                                />
                            )}
                        />
                    </Grid>

                    <Grid xs={4}>
                        <Controller
                            name='last_name'
                            control={control}
                            rules={{ required: "هذا الحقل مطلوب" }}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.last_name}
                                    helperText={errors.last_name?.message}
                                    fullWidth
                                    {...field}
                                    label='كنية المستخدم'
                                />
                            )}
                        />
                    </Grid>

                    <Grid xs={4}>
                        <Controller
                            name='job_title'
                            control={control}
                            rules={{ required: "هذا الحقل مطلوب" }}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.job_title}
                                    helperText={errors.job_title?.message}
                                    fullWidth
                                    {...field}
                                    label='المسمى الوظيفي'
                                />
                            )}
                        />
                    </Grid>

                    <Grid xs={12} />

                    <Grid xs={2}>
                        <Controller
                            name='has_account'
                            control={control}
                            render={({ field }) => (
                                <FormControlLabel
                                    control={<Checkbox {...field} checked={field.value} />}
                                    label='لديه حساب؟'
                                />
                            )}
                        />
                    </Grid>

                    {getValues("has_account") && (
                        <>
                            <Grid xs={4}>
                                <Controller
                                    name='account_name'
                                    control={control}
                                    rules={{ required: "هذا الحقل مطلوب" }}
                                    render={({ field }) => (
                                        <TextField
                                            error={!!errors.account_name}
                                            helperText={errors.account_name?.message}
                                            fullWidth
                                            label='اسم الحساب'
                                            {...field}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid xs={4}>
                                <Controller
                                    name='password'
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            error={!!errors.password}
                                            helperText={errors.password?.message}
                                            fullWidth
                                            label='كلمة السر'
                                            type='password'
                                            {...field}
                                        />
                                    )}
                                />
                            </Grid>
                        </>
                    )}

                    <Grid xs={4}>
                        <Controller
                            name='address'
                            control={control}
                            rules={{ required: "هذا الحقل مطلوب" }}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.address}
                                    helperText={errors.address?.message}
                                    fullWidth
                                    label='العنوان'
                                    {...field}
                                />
                            )}
                        />
                    </Grid>

                    <Grid xs={4}>
                        <Controller
                            name='ID_number'
                            control={control}
                            rules={{
                                required: "هذا الحقل مطلوب",
                                minLength: {
                                    value: 5,
                                    message: "يجب أن يكون هذا الحقل على الأقل 5 حروف"
                                }
                            }}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.ID_number}
                                    helperText={errors.ID_number?.message}
                                    fullWidth
                                    label='الرقم الوطني'
                                    {...field}
                                />
                            )}
                        />
                    </Grid>

                    <Grid xs={4}>
                        <Controller
                            name='is_male'
                            control={control}
                            rules={{ required: "هذا الحقل مطلوب" }}
                            render={({ field }) => (
                                <TextField
                                    error={!!errors.is_male}
                                    helperText={errors.is_male?.message}
                                    fullWidth
                                    label='الجنس'
                                    select
                                    {...field}
                                >
                                    <MenuItem value={1}>ذكر</MenuItem>
                                    <MenuItem value={0}>أنثى</MenuItem>
                                </TextField>
                            )}
                        />
                    </Grid>

                    <Grid xs={4}>
                        <Controller
                            name='role'
                            control={control}
                            rules={{ required: "هذا الحقل مطلوب" }}
                            render={({ field }) => (
                                <CustomTextField
                                    isLoading={areRolesLoading}
                                    error={!!errors.role}
                                    helperText={errors.role?.message}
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
                    </Grid>

                    <Grid xs={2}>
                        <Controller
                            name='is_volunteer'
                            control={control}
                            render={({ field }) => (
                                <FormControlLabel
                                    control={<Checkbox {...field} checked={!!field.value} />}
                                    label='متطوع؟'
                                />
                            )}
                        />
                    </Grid>

                    {getValues("is_volunteer") == 0 && (
                        <Grid xs={4}>
                            <Controller
                                name='salary'
                                control={control}
                                rules={{ required: "هذا الحقل مطلوب" }}
                                shouldUnregister
                                render={({ field }) => (
                                    <TextField
                                        error={!!errors.salary}
                                        helperText={errors.salary?.message}
                                        type='number'
                                        fullWidth
                                        label='الراتب الشهري'
                                        {...field}
                                    />
                                )}
                            />
                        </Grid>
                    )}
                </Grid>

                <Typography sx={{ fontSize: 24, fontWeight: 600, my: 7 }}>وسائل التواصل</Typography>

                {contactFields.map((item, index) => (
                    <Grid container spacing={10} mb={3} alignItems='center' key={item.id}>
                        <Grid xs={4}>
                            <Controller
                                control={control}
                                name={`contacts.${index}.link` as const}
                                render={({ field }) => <TextField {...field} fullWidth label='الرابط' />}
                            />
                        </Grid>

                        <Grid xs={4}>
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
                                link: ""
                            })
                        }
                        sx={{ mr: "auto", mb: 10, display: "flex", gap: 2 }}
                        variant='outlined'
                    >
                        <MdAdd fontSize={20} /> إضافة وسيلة أخرى
                    </Button>
                </Box>

                <LoadingButton
                    loading={isLoading}
                    type='submit'
                    variant='contained'
                    sx={{ mt: "auto", width: "max-content" }}
                >
                    {userId ? "تعديل" : "إضافة"}
                </LoadingButton>
            </form>
        </Card>
    );
};
