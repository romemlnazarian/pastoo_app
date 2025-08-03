
export const BookMarkAction = (data: string) => {
    return (dispatch: any,) => {
        dispatch({ type: 'BOOKMARK', bookmark: data });
    }

}