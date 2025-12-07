import { useQuery } from "@tanstack/react-query";
import { BaseResponse, httpClient } from "@/lib/http-client";


export interface File {
  }

export const useDeleteFiles = (id:number) => {
    return useQuery({
        queryKey: ["all_files",id],
        async queryFn() {
            const response = await httpClient.post<BaseResponse<File>>(`/media/${id}`);

            return response;
        },
    });
};