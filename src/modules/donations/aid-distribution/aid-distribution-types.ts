export type AidDistribution = {
    id: number;
    all: boolean;
    startDate: string;
    endDate: string;
    startHours: string;
    endHours: string;
    type: number;
    type_name: string;
    notes: string;
    ended_at: string;
    is_paused: boolean;
    is_ended: boolean;
    created_by: number;
    created_by_name: string;
    created_at: string;
    recipients_count: string;
    confirmed_receipt: string;
    unconfirmed_receipt: string;
    receiving_percentage: string;
};

export type AidDistributionUserReceiptInfo = {
    id: number;
    name: string;
    qr_key: null;
    taken_at: string;
};

export type AidDistributionDetails = {
    id: number;
    all: boolean;
    startDate: string;
    endDate: string;
    startHours: string;
    endHours: string;
    type: number;
    type_name: string;
    notes: string;
    ended_at: string;
    is_paused: boolean;
    created_by: number;
    created_by_name: string;
    created_at: string;
    recipients_count: string;
    confirmed_receipt: string;
    unconfirmed_receipt: string;
    receiving_percentage: string;

    last_page: number;
    total: number;
    perPage: number;
    currentPage: number;
    items: AidDistributionUserReceiptInfo[];
};
