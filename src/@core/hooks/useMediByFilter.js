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

  export const useMediByFilter = (filter_ids: number[] | null ,grade_filter_ids: number[] | null ) => {
    return useQuery({
        queryKey: ["media_filters", [filter_ids, grade_filter_ids ] ],
        async queryFn() {
            const response = await httpClient.post<BaseResponse<Filter>>("/media-by-filters", {filter_ids , grade_filter_ids, });
            return response;
        },
        enabled: !!grade_filter_ids && !!filter_ids, // Only run the query if both filter ids are not empty
    });
};

