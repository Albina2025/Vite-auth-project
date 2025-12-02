import { create } from "zustand";
import { registerRequest, loginRequest } from "../api/auth";


export const useAuthStore = create((set) => ({
user: JSON.parse(localStorage.getItem("activeUser")) || null,
error: null,


setUser: (user) => {
localStorage.setItem("activeUser", JSON.stringify(user));
set({ user });
},


register: async (data) => {
try {
const res = await registerRequest(data);
return res;
} catch (e) {
set({ error: e.message });
return e;
}
},


login: async (username, password) => {
try {
const res = await loginRequest(username, password);
set({ user: res.user, error: null });
localStorage.setItem("activeUser", JSON.stringify(res.user));
return res;
} catch (e) {
set({ error: e.message });
return e;
}
},


logout: () => {
localStorage.removeItem("activeUser");
set({ user: null });
},
}));