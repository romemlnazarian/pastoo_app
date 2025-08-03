export interface OrderModalProps {
    success?: boolean,
    checkid?: string,
    lang: string,
    onclick: (id: string, title: string) => void
    onclickModal: () => void,
    sortOnClick: () => void
}