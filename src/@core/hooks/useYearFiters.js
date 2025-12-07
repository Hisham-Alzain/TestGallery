import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/lib/http-client";

export const useYearFilters = () => {
    return useQuery({
        queryKey: ["years_filter"],
        async queryFn() {
            const response = await httpClient.get("/years_filter");

            return response;
        },
    });
};
