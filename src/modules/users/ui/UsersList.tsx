import { showConfirmationModal } from "@/utils/show-confirmation-modal";
import NiceModal from "@ebay/nice-modal-react";
import { LoadingButton } from "@mui/lab";
import { Box, Button, Card, MenuItem, TextField } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Link from "next/link";
import { FC, useState } from "react";
import { MdAccountCircle, MdDelete, MdToggleOff, MdToggleOn, MdVisibility } from "react-icons/md";
import { toast } from "react-toastify";
import { User } from "../types";
import { useDeactivateUser, useDeleteUser, useGetEmployees, useReactivateUser } from "../users-api";
import dynamic from "next/dynamic";

const GenerateUserAccountModal = dynamic(() =>
    import("./GenerateUserAccountModal").then((mod) => mod.GenerateUserAccountModal)
);

const addLink = "/users/add";
const editLink = "/users/add?id=";

export const UsersList = () => {
    const [filter, setFilter] = useState(1);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [name, setName] = useState("");

    const { data: users, isLoading } = useGetEmployees({ filter, page, limit, name });

    const { mutateAsync: reactivateItem, isLoading: isReactivateLoading } = useReactivateUser();
    const { mutateAsync: deactivateItem, isLoading: isDeactivateLoading } = useDeactivateUser();
    const { mutateAsync: deleteItem, isLoading: isDeleteLoading } = useDeleteUser();

    const [selectedUserId, setSelectedUserId] = useState<any>();

    const columns: GridColDef<User>[] = [
        { field: "ID_number", headerName: "الرقم", flex: 1 },
        { field: "name", headerName: "الاسم", flex: 1 },
        { field: "address", headerName: "العنوان", flex: 1 },
        { field: "job_title", headerName: "المصطلح الوظيفي", flex: 1 },
        {
            field: "status",
            headerName: "حالة الحساب",
            flex: 1,
            renderCell(params) {
                return params.row.is_deactivated ? "غير مفعل" : "مفعل";
            }
        },
        {
            field: "...",
            type: "actions",
            minWidth: 450,
            renderCell: (params) => (
                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button variant='outlined' color='primary' size='small' endIcon={<MdVisibility />}>
                        <Link href={`${editLink}${params.row.id}`}>عرض التفاصيل</Link>
                    </Button>

                    {params.row.has_account ? (
                        <>
                            {" "}
                            <LoadingButton
                                loading={params.row.id == selectedUserId && isDeleteLoading}
                                onClick={() => {
                                    showConfirmationModal({
                                        async onConfirm() {
                                            setSelectedUserId(params.row.id);
                                            await deleteItem(params.row.id);
                                            toast.success("تم حذف المستخدم بنجاح!");
                                        }
                                    });
                                }}
                                variant='outlined'
                                color='error'
                                size='small'
                                endIcon={<MdDelete />}
                            >
                                إزالة الحساب
                            </LoadingButton>
                            <LoadingButton
                                loading={
                                    params.row.id == selectedUserId && (isReactivateLoading || isDeactivateLoading)
                                }
                                onClick={() => {
                                    showConfirmationModal({
                                        async onConfirm() {
                                            setSelectedUserId(params.row.id);
                                            if (params.row.is_deactivated) {
                                                await reactivateItem(params.row.id);
                                                toast.success("تم إعادة تفعيل المستخدم بنجاح!");
                                            } else {
                                                await deactivateItem(params.row.id);
                                                toast.success("تم إلغاء تفعيل المستخدم بنجاح!");
                                            }
                                        }
                                    });
                                }}
                                variant='outlined'
                                color={params.row.is_deactivated ? "info" : "warning"}
                                size='small'
                                endIcon={params.row.is_deactivated ? <MdToggleOn /> : <MdToggleOff />}
                            >
                                {params.row.is_deactivated ? "تفعيل" : "إلغاء تفعيل"}
                            </LoadingButton>
                        </>
                    ) : (
                        <Button
                            onClick={() => {
                                NiceModal.show(GenerateUserAccountModal as FC, { userId: params.row.id });
                            }}
                            variant='outlined'
                            color='info'
                            size='small'
                            endIcon={<MdAccountCircle />}
                        >
                            توليد حساب
                        </Button>
                    )}
                </Box>
            )
        }
    ];

    return (
        <div>
            <Box sx={{ display: "flex", mb: 4 }}>
                <Link href={addLink} passHref legacyBehavior>
                    <Button variant='contained' sx={{ ml: "auto" }}>
                        إضافة مستخدم
                    </Button>
                </Link>
            </Box>
            <Card>
                <TextField
                    label='البحث عبر الاسم'
                    sx={{ m: 4, flex: 1 }}
                    onChange={(event) => setName(event.target.value)}
                    value={name}
                />
                <TextField
                    label='البحث عن'
                    sx={{ m: 4 }}
                    onChange={(event) => setFilter(event.target.value as unknown as 1 | 2 | 3)}
                    value={filter}
                    select
                >
                    <MenuItem value={2}>جميع الموظفين</MenuItem>
                    <MenuItem value={1}>الموظفين الفعالين</MenuItem>
                    <MenuItem value={3}>حسابات الموظفين الغير فعالة</MenuItem>
                </TextField>
                <div style={{ height: 600, width: "100%" }}>
                    <DataGrid
                        loading={isLoading}
                        checkboxSelection={false}
                        rowSelection={false}
                        sx={{ background: "#fff" }}
                        columns={columns}
                        rows={users?.items ?? []}
                        rowCount={users?.items?.length ?? 1}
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
            </Card>
        </div>
    );
};
