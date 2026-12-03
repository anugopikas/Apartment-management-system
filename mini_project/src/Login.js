import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:4000/login",
                {
                    email,
                    password
                }
            );

            alert(response.data.message);

            setEmail("");
            setPassword("");

           navigate("/dashboard");
        }
        catch (err) {
            alert(
                err.response?.data?.message ||
                "Login Failed"
            );
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleLogin}>
                <h2>Admin Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    If Account is not ? <Link to="/register">Register for login</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;