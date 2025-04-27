import { ChangeEvent, useState } from "react"


export const useResendAccountVerification = () => {

    const [emailToResend, setEmailToResend] = useState<string>("");

    const handleEmailInputChange = () => (
            e: ChangeEvent<HTMLInputElement>
        ) => {
        setEmailToResend(e.target.value);
    }

    return {
        emailToResend,
        handleEmailInputChange
    }
}