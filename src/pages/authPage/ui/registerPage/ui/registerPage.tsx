import { RegisterForm } from "@/features/auth/ui/registerForm";
import { AuthWrapper } from "@/widgets/ui/authWrapper";

const RegisterPage = () => (
  <AuthWrapper isFormReverse imageUrl="/images/blimfy-logo.png">
    <RegisterForm />
  </AuthWrapper>
);

export default RegisterPage;
