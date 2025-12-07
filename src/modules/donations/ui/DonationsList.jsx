import { showConfirmationModal } from "@/utils/show-confirmation-modal";
import NiceModal from "@ebay/nice-modal-react";
import { LoadingButton } from "@mui/lab";
import { Autocomplete, Box, Button, Card, Divider, TextField, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import dynamic from "next/dynamic";
import Link from "next/link";
import { FC, useState } from "react";
import { MdDelete, MdVisibility } from "react-icons/md";
import { toast } from "react-toastify";
import { DonationPreview } from "../donation-types";
import { useDeleteDonation, useGetDonationPreStoreData, useGetDonations } from "../donations-api";

const AidDistributionModal = dynamic(() =>
    import("../aid-distribution/ui/AidDistributionModal").then((mod) => mod.AidDistributionModal)
);

const addLink = "/donations/add";
const editLink = "/donations/add?id=";

export const DonationsList = () => {
    const [selectedItem, setSelectedItem] = useState<number>();

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const [benefactor, setBenefactor] = useState<number>();
    const [type, setType] = useState<number>();
    const [startDate, setStartDate] = useState<string>();
    const [endDate, setEndDate] = useState<string>();

    const [donationIds, setDonationIds] = useState<GridRowSelectionModel>([]);

    const { data, isLoading } = useGetDonations({ page, limit, type, benefactorID: benefactor, startDate, endDate });

    const { data: prestoreData, isLoading: isPrestoreLoading } = useGetDonationPreStoreData();
    const { mutateAsync: deleteItem, isLoading: isDeleteLoading } = useDeleteDonation();

    const columns: GridColDef<DonationPreview>[] = [
        { field: "id", headerName: "الرقم", flex: 0.5 },
        { field: "name", headerName: "اسم التبرع", flex: 1 },
        { field: "benefactor_name", headerName: "اسم المتبرع", flex: 1 },
        { field: "recived_at", headerName: "تاريخ الاستلام", flex: 1 },
        { field: "type_name", headerName: "نوع التبرع", flex: 0.5 },
        { field: "items_count", headerName: "عدد المواد", flex: 0.5 },

        {
            field: "...",
            type: "actions",
            flex: 1,
            renderCell: (params) => (
                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button variant='outlined' color='primary' size='small' endIcon={<MdVisibility />}>
                        <Link href={`${editLink}${params.row.id}`}>عرض التفاصيل</Link>
                    </Button>

                    <LoadingButton
                        onClick={() => {
                            setSelectedItem(params.row.id);
                            showConfirmationModal({
                                async onConfirm() {
                                    await deleteItem(params.row.id);
                                    toast.success("تم حذف التبرع بنجاح!");
                                }
                            });
                        }}
                        variant='outlined'
                        color='error'
                        size='small'
                        endIcon={<MdDelete />}
                        loading={isDeleteLoading && params.row.id == selectedItem}
                    >
                        حذف
                    </LoadingButton>
                </Box>
            )
        }
    ];

    return (
        <div>
            <Box sx={{ display: "flex", mb: 4 }}>
                <Link href={addLink} passHref legacyBehavior>
                    <Button variant='contained' sx={{ ml: "auto" }}>
                        إضافة تبرع
                    </Button>
                </Link>
            </Box>
            <Card sx={{ p: 4 }}>
                <Typography variant='h4' fontWeight='bold' mb={7}>
                    قائمة التبرعات
                </Typography>
                <TextField
                    sx={{ mb: 4, mr: 4, width: "30%" }}
                    label={`التاريخ من`}
                    type='date'
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    InputLabelProps={{
                        shrink: true
                    }}
                />

                <TextField
                    sx={{ mb: 4, width: "30%" }}
                    label={`التاريخ إلى`}
                    type='date'
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    InputLabelProps={{
                        shrink: true
                    }}
                />

                <Autocomplete
                    sx={{ mb: 4 }}
                    renderInput={(params) => <TextField sx={{ width: "30%" }} {...params} label='المتبرع' />}
                    options={
                        prestoreData?.benefactors
                            ?.concat([{ id: 0, name: "مجهول" }])
                            .map((item) => ({ value: item.id, label: item.name })) ?? []
                    }
                    onChange={(event, value) => setBenefactor(value?.value)}
                />

                <Autocomplete
                    sx={{ mb: 4 }}
                    renderInput={(params) => <TextField sx={{ width: "30%" }} {...params} label='النوع' />}
                    options={prestoreData?.types?.map((item) => ({ value: item.id, label: item.name })) ?? []}
                    onChange={(event, value) => setType(value?.value)}
                />

                <Divider />

                <Box sx={{ my: 6 }}>
                    <Typography variant='h6' sx={{ mb: 2 }}>
                        {donationIds.length == 0
                            ? "يمكنك اختيار تبرع واحد أو عدة تبرعات للبدء بعملية التوزيع"
                            : `التبرعات المختارة: ${donationIds.join(", ")}`}
                    </Typography>
                    <Button
                        onClick={() => {
                            NiceModal.show(AidDistributionModal as FC, {
                                donationIds
                            });
                        }}
                        disabled={donationIds?.length == 0}
                        variant='contained'
                    >
                        {donationIds.length == 0 ? "الرجاء اختيار تبرع واحد أو أكثر" : "البدء بعملية التوزيع"}
                    </Button>
                </Box>

                <div style={{ height: 600, width: "100%" }}>
                    <DataGrid
                        loading={isLoading}
                        checkboxSelection
                        sx={{ background: "#fff" }}
                        rows={data?.items ?? []}
                        columns={columns}
                        rowCount={data?.items?.length ?? 1}
                        paginationMode='server'
                        pageSizeOptions={[10]}
                        paginationModel={{
                            page,
                            pageSize: limit
                        }}
                        onRowSelectionModelChange={(model) => {
                            setDonationIds(model);
                        }}
                        onPaginationModelChange={(model) => {
                            setPage(model.page + 1);
                            setLimit(model.pageSize);
                        }}
                    />
                </div>
            </Card>
        </div>
    );
};
