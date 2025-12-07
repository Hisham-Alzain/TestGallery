import { BaseResponse, httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

export interface Filter {
    id: number;
    name: string;
    parent_id: number | null;
    years_filter_id: number;
    created_at: string;
    updated_at: string;
  }

  export const useSubFilter = (parent_id: number[] | null ,years_filter_id: number ) => {
    return useQuery({
        queryKey: ["sub_filters", [parent_id, years_filter_id ] ],
        async queryFn() {
            const response = await httpClient.post<BaseResponse<Filter[]>>("/sub_filter", {parent_id , years_filter_id, });
            return response;
        },
        enabled: !!years_filter_id && !!parent_id, // Only run the query if both filter ids are not empty
    });
};

