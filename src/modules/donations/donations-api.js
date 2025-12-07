import { httpClient } from "@/lib/http-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetDonations = (props) => {
    return useQuery({
        queryKey: ["donations", props],
        async queryFn() {
            const response = await httpClient.get("/donation", {
                params: props
            });
            return response.data.data;
        }
    });
};

export const useGetDonationDetails = ({ id }) =>
    useQuery({
        queryKey: ["donationDetails", id],
        async queryFn() {
            const response = await httpClient.get("/donation/" + id);
            return response.data.data;
        },
        enabled: !!id
    });

export const useAddDonation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params) {
            const response = await httpClient.post("/donation", params);
            await queryClient.invalidateQueries(["donations"]);

            return response.data;
        }
    });
};

export const useEditDonation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params) {
            const response = await httpClient.put("/donation/" + params.id, params);
            await queryClient.invalidateQueries(["donations"]);

            return response.data;
        }
    });
};

export const useDeleteDonation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(donationId) {
            const response = await httpClient.delete("/donation/" + donationId);
            await queryClient.invalidateQueries(["donations"]);

            return response.data;
        }
    });
};

export const useConfirmReceipt = () => {};

export const useGetDonationPreStoreData = () => {
    return useQuery({
        queryKey: ["DonationPreStoreData"],
        async queryFn() {
            const response = await httpClient.get("/donation/requestData");
            return response.data.data;
        }
    });
};
