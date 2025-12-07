import { BaseResponse, PaginatedRequestProps, PaginatedResponse, httpClient } from "@/lib/http-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Donation, DonationPreStoreData, DonationPreview } from "./donation-types";

type UseGetDonationsProps = PaginatedRequestProps & {
    benefactorID?: number;
    type?: number;
    startDate?: string;
    endDate?: string;
};

export const useGetDonations = (props: UseGetDonationsProps) => {
    return useQuery({
        queryKey: ["donations", props],
        async queryFn() {
            const response = await httpClient.get<PaginatedResponse<DonationPreview>>("/donation", {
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
            const response = await httpClient.get<BaseResponse<Donation>>("/donation/" + id);
            return response.data.data;
        },
        enabled: !!id
    });

type AddDonationRequest = {
    benefactor_id: number; // 0 == unknown person
    name: string;
    type_id: number;
    deliver_name: string; //The name of the person who delivered the aid to the association
    notes?: string;
    recived_at: string; //2022-05-05 //Need an option to specify today's date,and through a calendar
    recived_by: number; //Employee who received the donation is not necessarily the same person
    items: { name: string; amount: number; unit: string }[];
};

export const useAddDonation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params: AddDonationRequest) {
            const response = await httpClient.post("/donation", params);
            await queryClient.invalidateQueries(["donations"]);

            return response.data;
        }
    });
};

type EditDonationRequest = AddDonationRequest & {
    id: string;
    deleted_items: number[];
    edited_items: {
        id: number;
        name: string;
        amount: string;
        unit: string;
    }[];
};

export const useEditDonation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params: EditDonationRequest) {
            const response = await httpClient.put("/donation/" + params.id, params);
            await queryClient.invalidateQueries(["donations"]);

            return response.data;
        }
    });
};

export const useDeleteDonation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(donationId: any) {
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
            const response = await httpClient.get<BaseResponse<DonationPreStoreData>>("/donation/requestData");
            return response.data.data;
        }
    });
};
