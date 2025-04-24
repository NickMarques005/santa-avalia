import { useState } from "react";

export const useLoading = (value?: boolean) => {
    const initialValue = value ? value : false;

    const [loading, setLoading] = useState(initialValue);

    return { loading, setLoading }
}