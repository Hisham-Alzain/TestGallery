import { PaginatedRequestProps, PaginatedResponse, httpClient } from "@/lib/http-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppNotification, MyNotification } from "./notification-type";

export const useGetNotifications = (props: PaginatedRequestProps = {}) => {
    return useQuery({
        queryKey: ["notifications", props],
        async queryFn() {
            const response = await httpClient.get<PaginatedResponse<AppNotification>>("/notification", {
                params: props
            });

            return response.data.data;
        }
    });
};

export const useGetMyNotifications = (props: PaginatedRequestProps = {}) => {
    return useQuery({
        queryKey: ["myNotifications", props],
        async queryFn() {
            const response = await httpClient.get<PaginatedResponse<MyNotification>>("/notification/getMy", {
                params: props
            });

            return response.data.data;
        }
    });
};

export type SendPrivateNotificationRequest = {
    title: string;
    body: string;
    type: number;
    target_users?: number | null;
    ids_list?: number[];
};

export const useSendPrivateNotification = () => {
    const queryClient = useQueryClient();
    return useMutation({
        async mutationFn(params: SendPrivateNotificationRequest) {
            const response = await httpClient.post("notification/private", params);
            await queryClient.invalidateQueries(["notifications"]);

            return response.data;
        }
    });
};

export const useSendPublicNotification = () => {
    const queryClient = useQueryClient();
    return useMutation({
        async mutationFn(params: Pick<SendPrivateNotificationRequest, "body" | "title">) {
            const response = await httpClient.post("notification/public", params);
            await queryClient.invalidateQueries(["notifications"]);

            return response.data;
        }
    });
};

export const useDeleteNotification = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: number) {
            const response = await httpClient.delete("notification/" + id);
            return response.data;
        },

        onSuccess(data, id) {
            queryClient.setQueryData<PaginatedResponse<AppNotification>["data"]>(["notifications"], (oldData) => {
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
