import * as Form from "@radix-ui/react-form";
import { useState } from "react";
import '../styles/login.css';
import { useNavigate } from "react-router";

export const Login = () => {
    const navigate = useNavigate();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Name:", name);
        console.log("Password:", password);
        navigate("/home");
    };
    return (
        <Form.Root>
            <div className="container">
                <div
                    style={{
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        width: '400px',
                    }}
                    className="login_row"
                >
                    <header
                        style={{
                            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
                            padding: '15px 13px',
                            margin: 0,
                            background: 'rgba(248, 248, 248, 0.9)',
                            display: 'flex',
                            fontSize: '16px',
                            fontWeight: 300,
                            color: '#232323',
                        }}>Sign In</header>
                    <div className="input-wrapper">
                        <label htmlFor="name" className="input-label">Name</label>
                        <input type="text" className="form-control input-field" value={name}
                            onChange={(e) => setName(e.target.value)} />
                        <span className="input-icon"> <i className="fa fa-user" aria-hidden="true"></i></span>
                    </div>
                    <div className="input-wrapper">
                        <div className="input-header">
                            <label htmlFor="password" className="input-label">
                                Password
                            </label>
                            <a href="#" className="forgot-link">
                                Forgot Password?
                            </a>
                        </div>
                        <input
                            type={isPasswordVisible ? "text" : "password"}
                            className="form-control input-field"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <span
                            className="input-icon"
                            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        >
                            {isPasswordVisible ? <i className="fa fa-eye" aria-hidden="true"></i> : <i className="fa fa-eye-slash" aria-hidden="true"></i>}
                        </span>
                    </div>
                    <footer
                        style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            padding: '7px 14px 15px',
                            borderTop: '1px solid rgba(0, 0, 0, 0.1)',
                            backgroundColor: 'rgba(248, 248, 248, 0.9)'
                        }}>
                        <button style={{ marginTop: 10, backgroundColor: '#2E6F40', border: 'none', color: '#FFFFFF', height: '32px', width: '88px' }} type="submit" onClick={handleSubmit}>
                            Sign in
                        </button>

                    </footer>
                </div>
            </div>
        </Form.Root>
    )
}