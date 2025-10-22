import { SignUpFormProps } from "./types";

import AuthPaths from "@/shared/constants/paths/authPaths";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import FormInputField from "@/shared/components/input/FormInputField";
import AuthButton from "@/shared/components/toggle/button/AuthButton";
import { signUpFormInputs } from "@/shared/constants/inputs/auth/SignUpForm.inputs";
import { ShowPasswordState } from "@/shared/types/auth/authForm.types";
import { SingleSignOnContainer } from "@/features/auth/components/SingleSignOnContainer";
import { AuthPromptRedirect } from "@/features/auth/components/AuthPromptRedirect";

import styles from "./SignUpForm.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSignUpForm } from "../../hooks/useSignUpForm";
import { useSignUpHandler } from "@/shared/hooks/auth/useSignUpHandler";

const SignUpForm = (props: SignUpFormProps) => {

  const signUpLogic = useSignUpHandler();

  const formHandler = useSignUpForm({ signUp: signUpLogic.signUp });

  const isFormValid = formHandler.signUpFormValidation(formHandler.signUpForm);

  const isProviderLoading = false;

  const isSignUpLoading = signUpLogic.signUpLoading.loading || isProviderLoading;

  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");
  const isAdmin = props.userRole == "administrador";

  return (
    <form className={styles.container} onSubmit={formHandler.onFormSubmit}>
      <div className={styles.wrapper}>
        <div className={styles.titleContainer}>
          <ExplanationBlock
            title="Cadastrar"
            subTitle={`como ${props.userRole || "funcionário"}`}
            variant={isMobile ? "light" : "default"}
          />
        </div>

        <div className={styles.inputsContainer}>
          {signUpFormInputs.map((field) => (
            <FormInputField
              key={field.id}
              id={field.id}
              type={
                field.key === "password"
                  ? formHandler.showPasswords.password
                    ? "text"
                    : "password"
                  : field.key === "confirmPassword"
                    ? formHandler.showPasswords.confirmPassword
                      ? "text"
                      : "password"
                    : field.type
              }
              placeholder={field.placeholder}
              value={formHandler.signUpForm[field.key]}
              onChange={formHandler.handleInputChange(field.key)}
              iconLeftName={field.icon}
              iconColor="#A29E9E"
              iconRightName={
                field.iconRight &&
                  (field.key === "password" || field.key === "confirmPassword")
                  ? formHandler.showPasswords[field.key]
                    ? field.iconRight.show
                    : field.iconRight.hide
                  : undefined
              }
              onIconRightPress={
                field.iconRight &&
                  (field.key === "password" || field.key === "confirmPassword")
                  ? () => formHandler.togglePasswordVisibility(field.key as keyof ShowPasswordState)
                  : undefined
              }
              errorMessage={formHandler.signUpFormErrors[field.key]}
              errorMessageColor={"default"}
              onBlur={() => formHandler.signUpFormInputFieldValidation(field.key)}
              disabled={isSignUpLoading}
              variant={"custom-white"}
              theme={isAdmin ? "admin" : "default"}
            />
          ))}
        </div>

        <div className={styles.submitContainer}>
          <AuthButton
            style={{ opacity: isFormValid ? 1 : 0.5 }}
            type="submit"
            textLabel="CADASTRAR"
            userRole={props.userRole}
            disabled={!isFormValid}
            loading={isSignUpLoading}
          />
        </div>

        <div className={styles.footerContainer}>
          <SingleSignOnContainer
            onGoogleSignIn={() => {}}
            onMicrosoftSignIn={() => {}}
            onUnisantaSignIn={() => {}}
            userRole={props.userRole}
            loading={isSignUpLoading}
            textType={isMobile ? "light" : "default"}
            dividerText="ou inscreva-se com"

          />
          <AuthPromptRedirect
            promptText="Já possui uma conta?"
            linkText="Entre agora"
            to={AuthPaths.SIGNIN}
            userRole={props.userRole}
            promptType={isMobile ? "light" : 'default'}
          />
        </div>
      </div>
    </form>
  );
};

export default SignUpForm;