import { BaseResponse, PaginatedRequestProps, PaginatedResponse, httpClient } from "@/lib/http-client";
import { createQueryKeys } from "@lukemorales/query-key-factory";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { User } from "./types";

export type GetAllEmployeesRequest = PaginatedRequestProps & {
    filter?: any;
    name?: string;
};

export const userQueries = createQueryKeys("employees", {
    allEmployees: (request: GetAllEmployeesRequest = {}) => ({
        queryKey: ["employees", request],
        async queryFn() {
            const response = await httpClient.get<PaginatedResponse<User>>("/employees/all", {
                params: request,
                headers: {
                    search: !!request.name
                }
            });

            return response.data.data;
        }
    }),

    employeeDetails: (employeeId: number) => ({
        queryKey: ["employees", employeeId],
        async queryFn() {
            const response = await httpClient.get<BaseResponse<User>>("/employees/" + employeeId);
            return response.data.data;
        }
    })
});

export const useGetEmployees = (params: GetAllEmployeesRequest) => {
    return useQuery(userQueries.allEmployees(params));
};

export const useGetUserDetails = ({ employeeId }) => {
    return useQuery({
        ...userQueries.employeeDetails(employeeId),
        enabled: !!employeeId
    });
};

export type AddUserRequest = {
    has_account: boolean;

    first_name: string;
    last_name: string;
    mid_name?: string;
    ID_number: string;
    password?: string;
    account_name?: string;
    is_male: boolean;
    role: number;

    is_volunteer: boolean;
    address: string;
    salary?: string;
    job_title: string;
    contacts: {
        link: string;
    }[];
};

export const useAddUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(data: AddUserRequest) {
            await httpClient.post("/employees/add", {
                ...data,
                password_confirmation: data.password
            });
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
        }
    });
};

export type EditUserRequest = Omit<AddUserRequest, "has_account"> & {
    id: any;
    edited_contacts: { link: string; id: number }[];
    deleted_contacts: number[];
};

export const useEditUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (data: EditUserRequest) => {
            const userId = data.id;
            delete data.id;

            const response = await httpClient.put("/employees/" + userId, data);
            await queryClient.invalidateQueries(userQueries.employeeDetails(userId));

            return response;
        }
    });
};

export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: any) {
            const response = await httpClient.get("/employees/removeAccount", {
                params: {
                    id
                }
            });

            await queryClient.invalidateQueries(userQueries.allEmployees._def);

            return response.data;
        }
    });
};

export const useDeactivateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: any) {
            const response = await httpClient.get("/account/deactive/" + id);
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
            return response.data;
        }
    });
};

export const useReactivateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: any) {
            const response = await httpClient.get("/account/reactive/" + id);
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
            return response.data;
        }
    });
};

export type GenerateUserAccount = {
    id: number;
    account_name: string;
    password: string;
    role: number;
};

export const useGenerateUserAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params: GenerateUserAccount) {
            const response = await httpClient.post(
                "/employees/generateAccountForExistingEmployee?id=" + params.id,
                {
                    ...params,
                    password_confirmation: params.password
                }
            );
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
            return response.data;
        }
    });
};
