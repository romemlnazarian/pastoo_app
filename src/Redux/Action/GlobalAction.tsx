import { GLobalProps } from "../../PropsType/PropsType"

export const GlobalAction = (data: GLobalProps) => {
    return (dispatch: any) => {
        dispatch({ type: 'GLOBAL', global: data })
    }

}

export const CountryAction = (data: string) => {
    return (dispatch: any) => {
        dispatch({ type: 'COUNTRY', country: data })
    }
}

