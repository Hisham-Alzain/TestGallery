import { BaseResponse, httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

export interface Filter {
    generation: number;
    id: number;
    name: string;
    parent_id: number | null;
    years_filter_id: number;
    created_at: string;
    updated_at: string;
    descnedants?: Filter[]
  }

  export const useFilters = (years_filter_id: number) => {
    return useQuery({
      queryKey: ["filters", years_filter_id],
      async queryFn() {
        const response = await httpClient.post<BaseResponse<Filter[]>>("/filters", { years_filter_id });
        return response;
      },
      enabled: !!years_filter_id, // Only run the query if filterId is not empty
    });
  };
