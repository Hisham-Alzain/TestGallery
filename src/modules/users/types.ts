export type User = {
    id: number;
    ID_number: string;
    account_name: string;
    address: string;
    deleted_at: string;
    first_name: string;
    is_male: boolean;
    is_volunteer: boolean;
    job_title: string;
    join_date: string;
    last_name: string;
    leave_date: string;
    mid_name: string;
    name: string;
    role: number;
    salary: string;
    has_account: boolean;
    is_deactivated: boolean;
    contacts: {
        id: number;
        link: string;
    }[];
};
