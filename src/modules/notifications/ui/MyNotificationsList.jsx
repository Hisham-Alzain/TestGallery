import { MyNotification } from "@/modules/notifications/notification-type";
import { useGetMyNotifications } from "@/modules/notifications/notifications-api";
import { Card, Chip, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowHeightParams, GridRowHeightReturnValue, gridClasses } from "@mui/x-data-grid";
import { useState } from "react";

const getRowHeight = (params: GridRowHeightParams): GridRowHeightReturnValue => "auto";

export const MyNotificationsList = () => {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const { data, isLoading } = useGetMyNotifications({ page, limit });

    const columns: GridColDef<MyNotification>[] = [
        { field: "id", headerName: "الرقم", flex: 0.5 },
        { field: "title", headerName: "العنوان", minWidth: 300 },
        { field: "body", headerName: "النص", flex: 1.4, minWidth: 400 },
        { field: "date", headerName: "التاريخ", flex: 1, minWidth: 200 },
        { field: "type", headerName: "النوع", flex: 0.5 },
        {
            field: "is_read",
            headerName: "تم القراءة؟",
            minWidth: 150,
            renderCell(params) {
                return (
                    <Chip
                        color={params.row.is_read ? "success" : "warning"}
                        label={params.row.is_read ? "نعم" : "لا"}
                    />
                );
            }
        }
    ];

    return (
        <>
            <Card sx={{ p: 4 }}>
                <Typography variant='h4' fontWeight='bold' mb={7}>
                    الإشعارات الخاصة بي
                </Typography>

                <div style={{ height: 600 }}>
                    <DataGrid
                        loading={isLoading}
                        checkboxSelection={false}
                        rowSelection={false}
                        sx={{
                            backgroundColor: "#fff",
                            [`& .${gridClasses.cell}`]: {
                                py: 1
                            }
                        }}
                        rows={data?.items ?? []}
                        getRowHeight={getRowHeight}
                        columns={columns}
                        rowCount={data?.items?.length ?? 1}
                        paginationMode='server'
                        pageSizeOptions={[10, 25, 100]}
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
            </Card>
        </>
    );
};
