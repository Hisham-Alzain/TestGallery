import { httpClient } from "@/lib/http-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetNotifications = (props = {}) => {
    return useQuery({
        queryKey: ["notifications", props],
        async queryFn() {
            const response = await httpClient.get("/notification", {
                params: props
            });

            return response.data.data;
        }
    });
};

export const useGetMyNotifications = (props = {}) => {
    return useQuery({
        queryKey: ["myNotifications", props],
        async queryFn() {
            const response = await httpClient.get("/notification/getMy", {
                params: props
            });

            return response.data.data;
        }
    });
};

export const useSendPrivateNotification = () => {
    const queryClient = useQueryClient();
    return useMutation({
        async mutationFn(params) {
            const response = await httpClient.post("notification/private", params);
            await queryClient.invalidateQueries(["notifications"]);

            return response.data;
        }
    });
};

export const useSendPublicNotification = () => {
    const queryClient = useQueryClient();
    return useMutation({
        async mutationFn(params) {
            const response = await httpClient.post("notification/public", params);
            await queryClient.invalidateQueries(["notifications"]);

            return response.data;
        }
    });
};

export const useDeleteNotification = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id) {
            const response = await httpClient.delete("notification/" + id);
            return response.data;
        },

        onSuccess(data, id) {
            queryClient.setQueryData(["notifications"], (oldData) => {
                if (!oldData) return oldData;

                const newData = {
                    ...oldData,
                    items: oldData.items.filter((item) => item.id != id)
                };

                return newData;
            });
            queryClient.invalidateQueries(["notifications"]);
        }
    });
};
