import React from "react";
import Card from "../components/Card";
import { useAuthStore } from "../store/useAuthStore";
import Button from "../components/Button";


export default function Result() {
const user = useAuthStore((s) => s.user);
const logout = useAuthStore((s) => s.logout);


return (
<Card>
<h2>Account Info</h2>
<p><b>Username:</b> {user.username}</p>
<p><b>Email:</b> {user.email}</p>
<Button variant="logout" title="Logout" onClick={logout} />
</Card>
);
}