import { LoginForm } from "@/features/auth/ui/loginForm";
import { AuthWrapper } from "@/widgets/ui/authWrapper";

const LoginPage = () => (
  <AuthWrapper imageUrl="/images/blimfy-logo.png">
    <LoginForm />
  </AuthWrapper>
);

export default LoginPage;
