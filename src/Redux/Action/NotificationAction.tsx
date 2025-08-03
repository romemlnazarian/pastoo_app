export const NotificationAction = (data: object[]) => {
   return (dispatch: any) => {
      dispatch({ type: "NOTIFICATION", notifdata: data })
   }
}