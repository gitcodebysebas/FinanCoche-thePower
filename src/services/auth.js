import { http } from "./http.js";

export const login = (datos) => http.post("/usuarios/login", datos).then((r) => r.data);
export const getMe = () => http.get("/usuarios/me").then((r) => r.data);

export const registrar = ({ userName, email, password, userImg }) => {
    const form = new FormData();
    form.append("userName", userName);
    form.append("email", email);
    form.append("password", password);
    if (userImg) form.append("userImg", userImg);
    return http.post("/usuarios/register", form).then((r) => r.data);
};