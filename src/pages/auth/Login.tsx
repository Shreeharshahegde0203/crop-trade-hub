
import { useNavigate } from "react-router-dom";
import { AuthForm } from "@/components/auth/auth-forms";
import BackButton from "@/components/ui/back-button";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-muted/50">
      <div className="w-full max-w-md">
        <div className="mb-4 flex justify-start">
          <BackButton />
        </div>
        <AuthForm type="login" />
      </div>
    </div>
  );
};

export default Login;
