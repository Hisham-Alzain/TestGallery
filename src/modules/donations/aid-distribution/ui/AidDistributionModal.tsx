import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { CustomTextField } from "@/@core/components/forms/CustomTextField";
import { FormErrorMessage } from "@/@core/components/forms/FormErrorMessage";
import { GetBeneficiariesRequest, useGetBeneficiaries } from "@/modules/beneficiaries/beneficiaries-api";
import { Beneficiary } from "@/modules/beneficiaries/beneficiary-types";
import { useGetDonationTypes } from "@/modules/settings/donation-types/donation-types-api";
import { useGetSocialStatuses } from "@/modules/settings/social-statuses/social-statuses-api";
import { useGetTags } from "@/modules/tags/api/tags-api";
import { LoadingButton } from "@mui/lab";
import { Box, Link, MenuItem, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { DataGrid, GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import { useRouter } from "next/router";
import { useState } from "react";
import { Controller, SubmitHandler, useController, useForm } from "react-hook-form";
import { MdVisibility } from "react-icons/md";
import { toast } from "react-toastify";
import { useStartAidDistribution } from "../aid-distribution-api";

interface FormFields {
    all: 1 | 0;
    startDate: string; // 2023-08-20
    endDate: string; // 2023-08-20
    startHours: string; // 10:00
    endHours: string; // 14:00
    type: number;
    notes?: string;
    donations_list: number[];
    beneficiaries_list: number[];
}

const beneficiaryTableColumns: GridColDef<Beneficiary>[] = [
    { field: "id", headerName: "الرقم", flex: 1 },
    { field: "full_name", headerName: "الاسم", flex: 1 },
    {
        field: "social_status_name",
        headerName: "الحالة الاجتماعية",
        flex: 0.5
    },
    {
        field: "family_members_count",
        headerName: "عدد أفراد العائلة",
        flex: 0.5
    },

    {
        field: "points",
        headerName: "عدد النقاط",
        flex: 0.5
    },
    {
        field: "...",
        type: "actions",

        flex: 1,
        renderCell: (params) => (
            <Box sx={{ display: "flex", gap: 2 }}>
                <Button variant='outlined' color='primary' size='small' endIcon={<MdVisibility />}>
                    <Link href={`/beneficiaries/add?id=${params.row.id}`}>عرض التفاصيل</Link>
                </Button>
            </Box>
        )
    }
];

const orderByOptions = [
    {
        value: "name_asc",
        label: "الاسم (تصاعدي)"
    },

    {
        value: "name_desc",
        label: "الاسم (تنازلي)"
    },

    {
        value: "points_asc",
        label: "النقاط (تصاعدي)"
    },

    {
        value: "points_desc",
        label: "النقاط (تنازلي)"
    },

    {
        value: "family_count_asc",
        label: "عدد أفراد العائلة (تصاعدي)"
    },

    {
        value: "family_count_desc",
        label: "عدد أفراد العائلة (تنازلي)"
    }
];

export const AidDistributionModal = NiceModal.create<{ donationIds: number[] }>(({ donationIds }) => {
    const router = useRouter();

    // Beneficiary Filters
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const [tags, setTags] = useState<any[]>([]);
    const [orderBy, setOrderBy] = useState<string>();
    const [searchTerm, setSearchTerm] = useState("");
    const [socialStatus, setSocialStatus] = useState<any>();
    const [selectedBeneficiaryIds, setSelectedBeneficiaryIds] = useState<GridRowSelectionModel>([]);

    // Beneficiary data fetching + filters
    const { data: allTags, isLoading: areTagsLoading } = useGetTags({ limit: 99999 });
    const { data: allSocialStatuses, isLoading: areSocialStatusesLoading } = useGetSocialStatuses();
    const { data, isLoading } = useGetBeneficiaries({
        name: searchTerm,
        page,
        limit,
        filter: 2,
        tagsList: tags,
        socialStatus,
        orderBy: orderBy as GetBeneficiariesRequest["orderBy"]
    });

    // Aid distribution
    const { mutate: startAid, isLoading: isStartAidLoading } = useStartAidDistribution();
    const { data: donationTypes, isLoading: areDonationTypesLoading } = useGetDonationTypes();

    const modal = useModal();

    const {
        control,
        formState: { errors },
        handleSubmit,
        watch,
        setValue,
        getValues
    } = useForm<FormFields>({
        defaultValues: {
            all: 1,
            startDate: new Date().toLocaleDateString("en-ca"),
            endDate: new Date().toLocaleDateString("en-ca"),
            startHours: "08:00",
            endHours: "18:00",
            type: 0,
            notes: "",
            donations_list: donationIds,
            beneficiaries_list: []
        }
    });

    const { field: beneficiaryListField } = useController({
        control,
        name: "beneficiaries_list",
        rules: {
            validate(params) {
                if (getValues("all")) return true;
                return params.length >= 1 || "يجب اختيار مستفيد واحد على الأقل!";
            }
        }
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        startAid(
            {
                ...data,
                all: !!data.all
            },
            {
                onSuccess() {
                    toast.success("تم البدء بالتوزيع وإرسال الإشعارات للمستفيدين!");
                    modal.resolve();
                    modal.hide();
                    router.push("/donations/aid-distributions");
                }
            }
        );
    };

    const distributeToAllBeneficiaries = watch("all");

    return (
        <Dialog
            sx={{ "& .MuiDialog-paper": { width: "100%", pt: 2, px: 5, overflowY: "auto" } }}
            open={modal.visible}
            onClose={modal.hide}
            fullScreen
        >
            <form style={{ height: "100%", display: "flex", flexFlow: "column" }} onSubmit={handleSubmit(onSubmit)}>
                <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: 30, py: 2, mb: 10 }}>
                    إدخال معلومات توزيع {donationIds.length == 1 ? "المعونة" : "المعونات"}
                </DialogTitle>
                <DialogContent dividers sx={{ width: "70%", mx: "auto", overflow: "visible" }}>
                    <Controller
                        name='startDate'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                sx={{ mb: 3 }}
                                label='تاريخ البداية'
                                fullWidth
                                {...field}
                                error={!!errors.startDate}
                                helperText={errors.startDate?.message}
                                type='date'
                            />
                        )}
                    />

                    <Controller
                        name='endDate'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                sx={{ mb: 3 }}
                                label='تاريخ النهاية'
                                fullWidth
                                {...field}
                                error={!!errors.startDate}
                                helperText={errors.startDate?.message}
                                type='date'
                            />
                        )}
                    />

                    <Controller
                        name='startHours'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                sx={{ mb: 3 }}
                                label='من الساعة'
                                fullWidth
                                {...field}
                                error={!!errors.startHours}
                                helperText={errors.startHours?.message}
                                type='time'
                                onChange={(e) => console.log(e.target.value)}
                            />
                        )}
                    />

                    <Controller
                        name='endHours'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                sx={{ mb: 3 }}
                                label='إلى الساعة'
                                fullWidth
                                {...field}
                                error={!!errors.endHours}
                                helperText={errors.endHours?.message}
                                type='time'
                            />
                        )}
                    />

                    <Controller
                        name='type'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <CustomTextField
                                isLoading={areDonationTypesLoading}
                                sx={{ mb: 3 }}
                                label='نوع المعونة'
                                fullWidth
                                {...field}
                                error={!!errors.type}
                                helperText={errors.type?.message}
                                select
                            >
                                {donationTypes?.map((item) => (
                                    <MenuItem key={item.id} value={item.id}>
                                        {item.name}
                                    </MenuItem>
                                ))}
                            </CustomTextField>
                        )}
                    />

                    <Controller
                        name='all'
                        rules={{ required: "هذا الحقل مطلوب" }}
                        control={control}
                        render={({ field }) => (
                            <TextField
                                sx={{ mb: 3 }}
                                label='توزيع المعونة على جميع المستفيدين؟'
                                fullWidth
                                {...field}
                                error={!!errors.all}
                                helperText={errors.all?.message}
                                select
                            >
                                <MenuItem value={1}>نعم</MenuItem>
                                <MenuItem value={0}>لا</MenuItem>
                            </TextField>
                        )}
                    />

                    {!distributeToAllBeneficiaries && (
                        <>
                            <Box display='flex' sx={{ gap: 3, mb: 4 }}>
                                <TextField
                                    label='البحث عبر الاسم'
                                    sx={{ flex: 1 }}
                                    onChange={(event) => setSearchTerm(event.target.value)}
                                    value={searchTerm}
                                />

                                <TextField
                                    label='الترتيب حسب'
                                    sx={{ flex: 1 }}
                                    onChange={(event) => setOrderBy(event.target.value)}
                                    value={orderBy}
                                    select
                                >
                                    {orderByOptions.map((item) => (
                                        <MenuItem key={item.value} value={item.value}>
                                            {item.label}
                                        </MenuItem>
                                    ))}
                                </TextField>

                                <CustomTextField
                                    isLoading={areSocialStatusesLoading}
                                    label='الحالة الاجتماعية'
                                    sx={{ flex: 1 }}
                                    onChange={(event) => setSocialStatus(event.target.value)}
                                    select
                                    value={socialStatus}
                                >
                                    {allSocialStatuses?.map((item) => (
                                        <MenuItem key={item.id} value={item.id}>
                                            {item.name}
                                        </MenuItem>
                                    ))}
                                </CustomTextField>

                                <CustomTextField
                                    isLoading={areTagsLoading}
                                    label='التقييمات'
                                    sx={{ flex: 2 }}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        setTags(
                                            // On autofill we get a stringified value.
                                            typeof value === "string" ? value.split(",") : value
                                        );
                                    }}
                                    SelectProps={{
                                        multiple: true
                                    }}
                                    select
                                    value={tags}
                                >
                                    {allTags?.map((item) => (
                                        <MenuItem key={item.id} value={item.id}>
                                            {item.name} - {item.desc}
                                        </MenuItem>
                                    ))}
                                </CustomTextField>
                            </Box>
                            <div style={{ height: 600, width: "100%" }}>
                                <Typography fontWeight={700} fontSize={18} my={2}>
                                    الرجاء اختيار المستفيدين الذين سيحصلون على المعونة
                                </Typography>
                                <DataGrid
                                    loading={isLoading}
                                    checkboxSelection={true}
                                    sx={{ background: "#fff" }}
                                    rows={data?.items ?? []}
                                    columns={beneficiaryTableColumns}
                                    rowCount={data?.items?.length ?? 1}
                                    paginationMode='server'
                                    pageSizeOptions={[10]}
                                    paginationModel={{
                                        page,
                                        pageSize: limit
                                    }}
                                    onPaginationModelChange={(model) => {
                                        setPage(model.page + 1);
                                        setLimit(model.pageSize);
                                    }}
                                    rowSelectionModel={beneficiaryListField.value}
                                    onRowSelectionModelChange={(model) => {
                                        beneficiaryListField.onChange(model);
                                    }}
                                />
                            </div>
                        </>
                    )}

                    <FormErrorMessage error={errors.beneficiaries_list?.root} />
                </DialogContent>
                <DialogActions sx={{ mt: "auto" }}>
                    <Button onClick={modal.hide}>تراجع</Button>
                    <LoadingButton type='submit' variant='contained' loading={isStartAidLoading} autoFocus>
                        نعم
                    </LoadingButton>
                </DialogActions>
            </form>
        </Dialog>
    );
});
