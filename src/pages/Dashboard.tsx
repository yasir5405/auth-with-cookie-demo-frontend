import { useEffect } from "react";
import { api } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userData = useSelector((state: any) => state.auth.userData);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/me");
        if (res.data.status === false) {
          dispatch(login(res.data.user));
        }
      } catch (error: any) {
        dispatch(logout());
        console.log(error);
      }
    };

    fetchUser();
  }, [dispatch]);

  const handleLogout = async () => {
    try {
      const res = await api.get("/logout");
      if (res.data.status === true) {
        dispatch(logout());
        navigate("/login");
      }
    } catch (error) {
      console.log("Error in logging out: ", error);
    }
  };

  return (
    <div className="h-dvh min-h-dvh w-full flex flex-col gap-7 items-center justify-center">
      <h1>Name: {userData?.fullName}</h1>
      <h1>Username: {userData?.username}</h1>

      <button
        className="p-3 bg-red-500 rounded-md text-white"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
