import { BaseResponse, httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

export interface Filter {
    [x: string]: any;
    id: number;
    filename: string;
    filter_id : number;
    path: string;
    created_at: string;
    grade_filter_id : number;
    type: string;
    updated_at: string;
  }

  export const useSearchFilter = (name:string ) => {
    return useQuery({
        queryKey: ["nameMedia_filters", [name] ],
        async queryFn() {
            const response = await httpClient.post<BaseResponse<Filter>>("/media-by-name", {name});
            return response;
        },
        enabled: !!name, // Only run the query if both filter ids are not empty
    });
};

