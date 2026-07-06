import { useDispatch, useSelector } from "react-redux";
import Routes from "./Routes";
import { useEffect } from "react";
import { useGetProfileQuery } from "./redux/services/auth/authApi";
import { userLogin, userLogout } from "./redux/services/auth/authSlice";
import type { RootState } from "./store";

function App() {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const { data, isSuccess, isError, isLoading, isFetching } =
    useGetProfileQuery(undefined, {
      skip: isAuthenticated,
    });

  const isBootstrapping =
    !isAuthenticated && (isLoading || isFetching);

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

  if (isBootstrapping) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          <p className="text-sm text-gray-400">Restoring your session...</p>
        </div>
      </div>
    );
  }

  return <Routes />;
}

export default App;
