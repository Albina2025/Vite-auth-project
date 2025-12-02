export const fakeDB = {
users: JSON.parse(localStorage.getItem("users")) || [],
};


const saveDB = () => localStorage.setItem("users", JSON.stringify(fakeDB.users));


export const registerRequest = async (data) => {
return new Promise((resolve, reject) => {
setTimeout(() => {
if (fakeDB.users.some((u) => u.username === data.username)) {
reject({ message: "Username already exists" });
return;
}
fakeDB.users.push(data);
saveDB();
resolve({ success: true, user: data });
}, 300);
});
};


export const loginRequest = async (username, password) => {
return new Promise((resolve, reject) => {
setTimeout(() => {
const user = fakeDB.users.find((u) => u.username === username && u.password === password);
if (!user) reject({ message: "Wrong login or password" });
else resolve({ success: true, user });
}, 300);
});
};