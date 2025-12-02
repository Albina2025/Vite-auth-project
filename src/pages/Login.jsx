import React, { useState } from "react";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";



export default function Login() {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const login = useAuthStore((s) => s.login);
const error = useAuthStore((s) => s.error);
const navigate = useNavigate();


const submit = async () => {
const res = await login(username, password);
if (res.success) navigate("/result");
};


return (
<Card>
<h2>Login</h2>
<Input 
        placeholder="Username" 
        value={username} 
        onChange={setUsername} 
      />
      <Input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={setPassword} 
      />
{error && <p className="error">{error}</p>}
    <Button variant="login-btn" title="Login" onClick={submit} />
    <Button title="Cancel" variant="cancel-btn" onClick={() => navigate("/")} />
</Card>
);
}