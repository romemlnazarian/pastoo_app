export interface NotificationIndexProps {
    action: string,
    date: number,
    data: {
        type: string,
        title: string,
        summary: string,
        message: string
    }
}
