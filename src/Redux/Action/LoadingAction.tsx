
export const LoadingAction = (data: boolean) => {
    return (dispatch: any) => {
        dispatch({ type: 'LOADING', loading: data })
    }

}

export const TochDesableAction = (data: boolean) => {
    return (dispatch: any) => {
        dispatch({ type: 'DESABLE', disable: data })
    }

}
