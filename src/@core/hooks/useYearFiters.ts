import { useQuery } from "@tanstack/react-query";
import { BaseResponse, httpClient } from "@/lib/http-client";
import { HomeDetails } from "@/modules/home/home-types";


export interface Filter {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
  }

export const useYearFilters = () => {
    return useQuery({
        queryKey: ["years_filter"],
        async queryFn() {
            const response = await httpClient.get<BaseResponse<Filter>>("/years_filter");

            return response;
        },
    });
};