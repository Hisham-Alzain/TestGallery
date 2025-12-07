import { useQuery } from "@tanstack/react-query";
import { BaseResponse, httpClient } from "@/lib/http-client";


export interface Filter {
    id: number;
    name: string;
    years_filter_id : number;
    created_at: string;
    updated_at: string;
  }

  export const useCreateFilters = (name: string , parent_id : number ,years_filter_id: number ) => {

    return useQuery({
      queryKey: ["newfilter", name , parent_id , years_filter_id],
      async queryFn() {
        const response = await httpClient.post<BaseResponse<Filter>>("/admin/create/filter", { name , parent_id , years_filter_id  });
        return response;
      },
      enabled: !!name && !!parent_id && !!years_filter_id , // Only run the query if filterId is not empty
    });
  };
