import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/lib/http-client";

export const useFetchAllFiles = () => {
    return useQuery({
        queryKey: ["all_files"],
        async queryFn() {
            const response = await httpClient.get("/show_all_media");

            return response;
        },
    });
};
