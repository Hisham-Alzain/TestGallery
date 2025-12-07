import { BaseResponse, httpClient } from "@/lib/http-client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { DataReport } from "./reports-types";

export const useGetAvailableReports = () => {
    return useQuery({
        queryKey: ["reports"],
        async queryFn() {
            const response = await httpClient.get<BaseResponse<DataReport[]>>("adminitration/reports");
            return response.data.data;
        }
    });
};

export const useGenerateReport = () => {
    return useMutation({
        mutationFn: async ({ url, reportName }: { url: string; reportName: string }) => {
            // https://stackoverflow.com/questions/41938718/how-to-download-files-using-axios
            return httpClient({
                url,
                method: "GET",
                responseType: "blob"
            }).then((response) => {
                // create file link in browser's memory
                const href = URL.createObjectURL(response.data);

                // create "a" HTML element with href to file & click
                const link = document.createElement("a");
                link.href = href;

                const todayDate = new Date().toLocaleDateString().replace(/\//g, "-");
                const filename = `${reportName} - ${todayDate}.xlsx`;

                link.setAttribute("download", filename); //or any other extension
                document.body.appendChild(link);
                link.click();

                // clean up "a" element & remove ObjectURL
                document.body.removeChild(link);
                URL.revokeObjectURL(href);
            });
        }
    });
};
