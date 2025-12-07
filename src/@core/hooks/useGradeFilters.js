import { useQuery } from "@tanstack/react-query";
import { BaseResponse, httpClient } from "@/lib/http-client";


export interface Filter {
    id: number;
    name: string;
    years_filter_id : number;
    created_at: string;
    updated_at: string;
  }

  export const useGradeFilters = (years_filter_id: number) => {

    return useQuery({
      queryKey: ["grades_filter", years_filter_id],
      async queryFn() {
        const response = await httpClient.post<BaseResponse<Filter>>("/grade_filter", { years_filter_id });
        return response;
      },
      enabled: !!years_filter_id, // Only run the query if filterId is not empty
    });
  };
