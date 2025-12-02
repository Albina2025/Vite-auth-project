import { useState } from "react";

export const useForm = (initial) => {
    const [values, setValues] = useState(initial);
    const handle = (key, v) => setValues({ ...values, [key]: v });
    const clear = () => setValues(initial);
    return { values, handle, clear };
};