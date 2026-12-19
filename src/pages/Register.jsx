
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Database, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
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

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            await register(formData);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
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
                        Build Trust in
                        <br />
                        Every Data Point.
                    </h1>

                    <p>
                        Join DataGuard and take control of your
                        data quality, monitoring and validation.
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
                        <h2>Create your account</h2>
                        <p>Get started with your DataGuard workspace.</p>
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="name">Full name</label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email address</label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                maxLength={150}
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
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength={8}
                                    maxLength={72}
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

                            <small className="password-hint">
                                Use at least 8 characters.
                            </small>
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create account"}
                        </button>

                    </form>

                    <div className="register-link">
                        Already have an account?
                        <Link to="/login"> Sign in</Link>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Register;
