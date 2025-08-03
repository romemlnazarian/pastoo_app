
export const UserProfileAction = (data: any) => {
    return (dispatch: any) => {
        dispatch({ type: 'USERPROFILE', userProfile: data })
    }
}