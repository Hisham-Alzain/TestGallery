export type AppNotification = {
    id: number;
    title: string;
    body: string;
    date: string;
    type: number;
    page: string;
    views: number;
    receivers: number;
    viewsReciveRate: string;
};

export type MyNotification = {
    id: number;
    title: string;
    body: string;
    date: string;
    is_read: true;
    type: number;
};
