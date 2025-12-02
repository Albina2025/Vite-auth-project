import React, { useState } from "react";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import { useForm } from "../hooks/useForm";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import "../style/global.css"


export default function Register() {
const { values, handle, clear } = useForm({ username: "", email: "", password: "" });
const register = useAuthStore((s) => s.register);
const error = useAuthStore((s) => s.error);
const [errors, setErrors] = useState({});
const navigate = useNavigate();


const validate = () => {
const e = {};
if (!values.username.trim()) e.username = "Required";
if (!values.email.includes("@")) e.email = "Invalid email";
if (values.password.length < 4) e.password = "Min 4 chars";
setErrors(e);
return Object.keys(e).length === 0;
};


const submit = async () => {
if (!validate()) return;
const res = await register(values);
if (res.success) navigate("/login");
};


return (
<Card>
<h2>Register</h2>
<Input 
  placeholder="Username" 
  value={values.username} 
  onChange={(v) => handle("username", v)} 
  error={errors.username} 
/>

<Input 
  placeholder="Email" 
  value={values.email} 
  onChange={(v) => handle("email", v)} 
  error={errors.email} 
/>

<Input 
  type="password"
  placeholder="Password" 
  value={values.password} 
  onChange={(v) => handle("password", v)} 
  error={errors.password} 
/>
{error && <p className="error">{error}</p>}

<Button variant="register-btn" title="Register" onClick={submit} />
<Button variant="cancel-btn" title="Clear" onClick={clear}  />
</Card>
);
}