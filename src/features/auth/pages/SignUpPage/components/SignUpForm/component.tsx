import { SignUpFormProps } from "./types";

import AuthPaths from "@/resources/paths/authPaths";
import ExplanationBlock from "@/shared/components/explanation/ExplanationBlock";
import FormInputField from "@/shared/components/input/FormInputField";
import AuthButton from "@/shared/components/toggle/button/AuthButton";
import { signUpFormInputs } from "@/shared/constants/inputs/auth/SignUpForm.inputs";
import { ShowPasswordSignUpState } from "@shared/types/auth/authForm";
import { SingleSignOnContainer } from "@/features/auth/components/SingleSignOnContainer";
import { AuthPromptRedirect } from "@/features/auth/components/AuthPromptRedirect";

import styles from "./SignUpForm.module.scss";
import { isMobileOrTablet } from "@/shared/utils/ui/breakpoint/isMobileOrTablet";
import { useBreakpoint } from "@/shared/hooks/ui/useBreakpoint";

const SignUpForm = (props: SignUpFormProps) => {
  const isFormValid = props.signUpFormValidation(props.signUpForm);

  const isProviderLoading =
    props.googleProviderLogic.googleSignInLoading.loading ||
    props.microsoftProviderLogic.microsoftSignInLoading.loading ||
    props.unisantaProviderLogic.unisantaSignInLoading.loading;

  const isSignUpLoading = props.loading || isProviderLoading;

  const breakpoint = useBreakpoint();
  const isMobileOrTabletScreen = isMobileOrTablet(breakpoint);

  return (
    <form className={styles.container} onSubmit={props.onFormSubmit}>
      <div className={styles.wrapper}>
        <div className={styles.titleContainer}>
          <ExplanationBlock
            title="Cadastrar"
            subTitle={`como ${props.userRole || "funcionário"}`}
            variant={isMobileOrTabletScreen ? "light" : "default"}
          />
        </div>

        <div className={styles.inputsContainer}>
          {signUpFormInputs.map((field) => (
            <FormInputField
              key={field.id}
              id={field.id}
              type={
                field.key === "password"
                  ? props.showPasswords.password
                    ? "text"
                    : "password"
                  : field.key === "confirmPassword"
                  ? props.showPasswords.confirmPassword
                    ? "text"
                    : "password"
                  : field.type
              }
              placeholder={field.placeholder}
              value={props.signUpForm[field.key]}
              onChange={props.handleInputChange(field.key)}
              iconLeftName={field.icon}
              iconColor="#A29E9E"
              iconRightName={
                field.iconRight &&
                (field.key === "password" || field.key === "confirmPassword")
                  ? props.showPasswords[field.key]
                    ? field.iconRight.show
                    : field.iconRight.hide
                  : undefined
              }
              onIconRightPress={
                field.iconRight &&
                (field.key === "password" || field.key === "confirmPassword")
                  ? () => props.togglePasswordVisibility(field.key as keyof ShowPasswordSignUpState)
                  : undefined
              }
              errorMessage={props.signUpFormErrors[field.key]}
              errorMessageColor={"default"}
              onBlur={() => props.signUpFormInputFieldValidation(field.key)}
              disabled={isSignUpLoading}
              variant={"custom-white"}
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
            onGoogleSignIn={props.googleProviderLogic.handleGoogleRegister}
            onMicrosoftSignIn={props.microsoftProviderLogic.handleMicrosoftRegister}
            onUnisantaSignIn={props.unisantaProviderLogic.handleUnisantaRegister}
            userRole={props.userRole}
            loading={isSignUpLoading}
            textType={isMobileOrTabletScreen ? "light" : "default"}
            dividerText="ou inscreva-se com"
            
          />
          <AuthPromptRedirect
            promptText="Já possui uma conta?"
            linkText="Entre agora"
            to={AuthPaths.SIGNIN}
            userRole={props.userRole}
            promptType={isMobileOrTabletScreen ? "light" : 'default'}
          />
        </div>
      </div>
    </form>
  );
};

export default SignUpForm;