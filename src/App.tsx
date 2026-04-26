import { useDispatch, useSelector } from "react-redux";
import Routes from "./Routes";
import { useEffect } from "react";
import { useGetProfileQuery } from "./redux/services/auth/authApi";
import { userLogin, userLogout } from "./redux/services/auth/authSlice";
import type { RootState } from "./store";

function App() {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const { data, isSuccess, isError } = useGetProfileQuery(undefined, {
    skip: !!token,
  });

  useEffect(() => {
    if (isSuccess && data?.data) {
      dispatch(
        userLogin({
          token: token || "",
          user: data.data,
        })
      );
    }
    if (isError && !token) {
      dispatch(userLogout());
    }
  }, [dispatch, data, isError, isSuccess, token]);

  return (
    <>
      <Routes />
    </>
  );
}

export default App;
