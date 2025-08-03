import { GetofferProps } from "../../PropsType/PropsType"

export const GetofferAction = (data: GetofferProps[]) => {
    return (dispatch: any) => {
        dispatch({ type: 'CREDIT', getoffer: data })
    }

}