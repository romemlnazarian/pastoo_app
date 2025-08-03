export const SearchTokenAction = (access_key: string, secret_key: string, session_token: string) => {
  return (dispatch: any) => {
    dispatch({
      type: 'SEARCHTOKEN',
      access_key,
      secret_key,
      session_token,
    });
  };
};
