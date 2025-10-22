import { useState } from "react";

export const useChangePasswordFormBehavior = () => {

    const [showForm, setShowForm] = useState(false);

    const handleChangePasswordFormVisibility = () => {
        setShowForm(prev => !prev);
    }

    return {
        showForm,
        handleChangePasswordFormVisibility
    }
}