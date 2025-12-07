import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/lib/http-client";

export const useDeleteFiles = (id) => {
    return useQuery({
        queryKey: ["all_files",id],
        async queryFn() {
            const response = await httpClient.post(`/media/${id}`);

            return response;
        },
    });
};
