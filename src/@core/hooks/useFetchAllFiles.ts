import { useQuery } from "@tanstack/react-query";
import { BaseResponse, httpClient } from "@/lib/http-client";


export interface File {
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

export const useFetchAllFiles = () => {
    return useQuery({
        queryKey: ["all_files"],
        async queryFn() {
            const response = await httpClient.get<BaseResponse<File>>("/show_all_media");

            return response;
        },
    });
};