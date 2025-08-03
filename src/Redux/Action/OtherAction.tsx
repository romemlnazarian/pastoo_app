
export const VisibleModalAction = (data: boolean, count: number) => {
    return (dispatch: any,) => {
        dispatch({ type: 'VISIBLEMODAL', visiblemodal: data, visiblecount: count });
    }
}
