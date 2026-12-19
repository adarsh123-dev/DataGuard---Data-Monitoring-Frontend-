
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Database, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(formData);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-brand-panel">
                <div className="brand-logo">
                    <Database size={28} />
                    <span>DataGuard</span>
                </div>

                <div className="brand-content">
                    <div className="brand-icon">
                        <ShieldCheck size={58} />
                    </div>

                    <h1>
                        Trust Your Data.
                        <br />
                        Improve Your Decisions.
                    </h1>

                    <p>
                        Monitor, validate and improve your data quality
                        with one intelligent platform.
                    </p>
                </div>

                <div className="brand-footer">
                    © 2026 DataGuard. All rights reserved.
                </div>
            </div>

            <div className="login-form-panel">
                <div className="login-form-container">

                    <div className="mobile-brand">
                        <Database size={26} />
                        <span>DataGuard</span>
                    </div>

                    <div className="login-heading">
                        <h2>Welcome back</h2>
                        <p>Sign in to continue to your workspace.</p>
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="email">Email address</label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>

                            <div className="password-wrapper">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>

                    </form>

                    <div className="register-link">
                        Don't have an account?
                        <Link to="/register"> Create account</Link>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Login;
