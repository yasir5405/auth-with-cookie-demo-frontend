import { useForm } from "react-hook-form";
import { api } from "../api/api";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  type FormType = {
    username: string;
    password: string;
  };
  const { register, handleSubmit } = useForm<FormType>();

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (data: FormType) => {
    try {
      setSuccess("");
      setError("");
      setLoading(true);
      const res = await api.post("/login", data);
      // console.log(res.data);
      if (res.data.status === true) {
        setSuccess(res.data.message);
        navigate("/dashboard");
      }
    } catch (error: any) {
      if (error.response && error.response.data) {
        if (error.response.data.status === false) {
          setError(error.response.data.message);
        }
      } else {
        setError("An error occured.");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-dvh h-dvh w-full flex items-center justify-center">
      <div className="w-[500px] min-h-[400px] border  shadow-lg rounded-lg overflow-hidden flex flex-col py-5 gap-4">
        <div className="text-center">
          <h1 className="text-3xl font-medium text-sky-500">Login</h1>
          <p className="text-sm text-neutral-500 font-medium">
            Welcome to Cookie Auth Demo
          </p>
        </div>

        <form
          className="h-full w-full px-2 flex flex-col gap-5"
          onSubmit={handleSubmit(handleLogin)}
        >
          <div className="w-full">
            <div className="py-2 w-full flex flex-col gap-1">
              <label htmlFor="username">Username: </label>
              <input
                type="text"
                id="username"
                className="p-2 focus:outline-none border border-neutral-300 focus:ring-1 focus:ring-sky-400 rounded-md"
                {...register("username")}
                required
              />
            </div>
            <div className="py-2 w-full flex flex-col gap-1">
              <label htmlFor="username">Password: </label>
              <input
                type="text"
                id="password"
                className="p-2 focus:outline-none border border-neutral-300 focus:ring-1 focus:ring-sky-400 rounded-md"
                {...register("password")}
                required
              />
            </div>
          </div>

          <div className="h-[40px] w-full flex items-center justify-center">
            {success && <p className="text-green-500">{success}</p>}
            {error && <p className="text-red-500">{error}</p>}
          </div>

          <button
            className="bg-sky-400 py-2 text-lg text-white font-medium w-full rounded-md flex items-center justify-center gap-2"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Signing in...
              </>
            ) : (
              <p>Sign in</p>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
