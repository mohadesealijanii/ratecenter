import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { login } from "../../services/services";
import InputField from "../modules/InputField";



interface LoginProps {
    setAuthToken: (token: string) => void;
}

export default function SignInPage({ setAuthToken }: LoginProps) {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await login({ username, password });

            if (res.access_token) {
                Cookies.set("authToken", res.access_token, { sameSite: "strict" });
                setAuthToken(res.access_token);
                navigate("/");
            } else {
                setError(res?.message || "Invalid credentials");
            }
        } catch (err) {
            console.error(err);
            setError("Something went wrong, please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="absolute -z-1 circle-gradient-rose top-0 right-0 "></div>
            <form
                onSubmit={handleLogin}
                className="bg-white -mt-20 flex items-center flex-col h-120 shadow-md rounded-4xl p-8 w-5/6"
            >
                <h2 className="text-4xl text-rose mt-15 font-bold mb-6 text-center">
                    Login
                </h2>

                <div className="lg:w-4/6 lg:mt-10 mx-auto">
                    <InputField
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-10 p-2 mb-4"
                        label="Enter username"
                        required
                        id={""}
                    />

                    <InputField
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-3/4 p-2 border rounded mb-4"
                        label="Enter password"
                        required
                        id={""}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-2 rounded-4xl hover:bg-blue-700"
                    >
                        {loading ? "Logging in..." : "Submit"}
                    </button>
                </div>

                {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
            </form>
        </div>
    );
}
