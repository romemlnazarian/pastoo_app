import { ageProps, stateProps, cityProps } from '../../PropsType/PropsType';

export const AgeAction = (data: ageProps[]) => {
    console.log('mimi', data)
    return (dispatch: any) => {
        dispatch({ type: 'AGE', age: data });
    }

}

export const StateAction = (data: stateProps[]) => {
    return (dispatch: any,) => {
        dispatch({ type: 'STATE', state: data });
    }
}


export const CityAction = (data: cityProps[]) => {
    return (dispatch: any,) => {
        dispatch({ type: 'CITY', city: data });
    }

}

export const BackHandleAction = (data: boolean) => {
    return (dispatch: any,) => {
        dispatch({ type: 'BACK_HANDLE', backHandle: data });
    }

}

export const LoadingLinkAction = (data: boolean) => {
    return (dispatch: any,) => {
        dispatch({ type: 'LOADING_FOR_LINK', loadingForLink: data });
    }

}