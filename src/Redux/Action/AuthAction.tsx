
export const ListLanguageAction = (data: string) => {
    return (dispatch: any,) => {
        dispatch({ type: 'LANGUAGE', Language: data });
    }

}
export const LanguageDirectionAction = (data: string) => {
    return (dispatch: any,) => {
        dispatch({ type: 'DIRECTION', Direction: data });
    }

}

export const UserAction = (apitoken: string, phone: string) => {
    return (dispatch: any,) => {
        dispatch({ type: 'USER', token: apitoken, userPhone: phone });
    }

}

export const LoginAction = (data: boolean) => {
    return (dispatch: any,) => {
        dispatch({ type: 'LOGIN', islogin: data });
    }

}

export const LogOutAction = () => {
    return (dispatch: any,) => {
        dispatch({ type: 'LOGOUT' });
    }

}


