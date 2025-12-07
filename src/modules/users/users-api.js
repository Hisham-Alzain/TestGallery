import { httpClient } from "@/lib/http-client";
import { createQueryKeys } from "@lukemorales/query-key-factory";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const userQueries = createQueryKeys("employees", {
    allEmployees: (request = {}) => ({
        queryKey: ["employees", request],
        async queryFn() {
            const response = await httpClient.get("/employees/all", {
                params: request,
                headers: {
                    search: !!request.name
                }
            });

            return response.data.data;
        }
    }),

    employeeDetails: (employeeId) => ({
        queryKey: ["employees", employeeId],
        async queryFn() {
            const response = await httpClient.get("/employees/" + employeeId);
            return response.data.data;
        }
    })
});

export const useGetEmployees = (params) => {
    return useQuery(userQueries.allEmployees(params));
};

export const useGetUserDetails = ({ employeeId }) => {
    return useQuery({
        ...userQueries.employeeDetails(employeeId),
        enabled: !!employeeId
    });
};

export const useAddUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(data) {
            await httpClient.post("/employees/add", {
                ...data,
                password_confirmation: data.password
            });
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
        }
    });
};

export const useEditUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (data) => {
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
        async mutationFn(id) {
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
        async mutationFn(id) {
            const response = await httpClient.get("/account/deactive/" + id);
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
            return response.data;
        }
    });
};

export const useReactivateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id) {
            const response = await httpClient.get("/account/reactive/" + id);
            await queryClient.invalidateQueries(userQueries.allEmployees._def);
            return response.data;
        }
    });
};

export const useGenerateUserAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params) {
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
