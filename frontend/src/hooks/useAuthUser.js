import { useQuery } from "@tanstack/react-query";
import { getAuthUser } from "../lib/api";
import { useNavigate } from "react-router";

const useAuthUser = () => {
  const navigate = useNavigate();

  const authUser = useQuery({
    queryKey: ["authUser"],
    queryFn: getAuthUser,
    retry: false,
    onError: (error) => {
      // If not authenticated, redirect to login
      if (error?.response?.status === 401) {
        navigate("/login");
      }
    },
  });

  return {
    isLoading: authUser.isLoading,
    authUser: authUser.data?.user,
    isAuthenticated: !!authUser.data?.user,
    refetch: authUser.refetch,
  };
};

export default useAuthUser;
