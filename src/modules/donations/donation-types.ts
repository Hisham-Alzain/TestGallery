export type Donation = {
    id: number;
    benefactor_id: number;
    benefactor_name: string;
    name: string;
    type_id: number;
    type_name: string;
    deliver_name: string;
    recived_by: number;
    recived_by_name: string;
    recived_at: string; // 2022-05-05
    added_by: number;
    added_by_name: string;
    created_at: string; // 2022-05-05
    notes?: string;
    items: {
        id: number;
        donation_id: number;
        name: string;
        amount: number;
        unit: string;
    }[];
};

export type DonationPreview = {
    id: number;
    benefactor_id: number;
    benefactor_name: string;
    name: string;
    type_id: number;
    type_name: string;
    recived_at: string;
    items_count: number;
};

export type DonationPreStoreData = {
    donationUnits: string[];
    benefactors: {
        id: number;
        name: string;
    }[];
    employees: {
        id: number;
        name: string;
    }[];

    types: {
        id: number;
        name: string;
    }[];
};
