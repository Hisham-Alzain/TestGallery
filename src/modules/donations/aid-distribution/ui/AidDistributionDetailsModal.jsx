import NiceModal, { useModal } from "@ebay/nice-modal-react";

import { Typography } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useState } from "react";
import { useGetAidDistributionDetails } from "../aid-distribution-api";
import { AidDistributionUserReceiptInfo } from "../aid-distribution-types";

export const AidDistributionDetailsModal = NiceModal.create<{ aidId: number }>(({ aidId }) => {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [filter, setFilter] = useState<1 | 2 | null>(2);

    const { data, isLoading } = useGetAidDistributionDetails({ page, limit, filter, id: aidId.toString() });
    const modal = useModal();

    const columns: GridColDef<AidDistributionUserReceiptInfo>[] = [
        { field: "id", headerName: "الرقم", flex: 1 },
        { field: "name", headerName: "الاسم", flex: 1 },
        {
            field: "qr_key",
            headerName: "الرمز",
            flex: 1,
            renderCell(params) {
                return params.row.qr_key ?? "...";
            }
        },

        {
            field: "taken_at",
            headerName: "تاريخ الاستلام",
            flex: 1
        }
    ];

    return (
        <Dialog
            sx={{ "& .MuiDialog-paper": { width: "80%", maxHeight: 600, pt: 2 } }}
            open={modal.visible}
            onClose={modal.hide}
            maxWidth='lg'
            scroll='paper'
        >
            <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: 30, py: 2, mb: 10 }}>
                تفاصيل توزيع المعونة # {aidId}
            </DialogTitle>

            <DialogContent dividers>
                <Typography variant='h6' fontWeight='bold' mb={7}>
                    تفاصيل عن استلام المستفيدين للمعونة
                </Typography>

                <div style={{ height: 350, width: "100%" }}>
                    <DataGrid
                        loading={isLoading}
                        checkboxSelection={false}
                        rowSelection={false}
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
                        onPaginationModelChange={(model) => {
                            setPage(model.page + 1);
                            setLimit(model.pageSize);
                        }}
                    />
                </div>
            </DialogContent>

            <DialogActions sx={{ mt: "auto" }}>
                <Button onClick={modal.hide}>رجوع</Button>
            </DialogActions>
        </Dialog>
    );
});
