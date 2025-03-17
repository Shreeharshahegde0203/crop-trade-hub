
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface BackButtonProps {
  className?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  navigate?: string; // Optional prop to navigate to a specific route
}

const BackButton = ({ 
  className, 
  variant = "ghost",
  size = "icon",
  navigate 
}: BackButtonProps) => {
  const navigator = useNavigate();

  const handleGoBack = () => {
    if (navigate) {
      navigator(navigate);
    } else {
      navigator(-1);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleGoBack}
      className={className}
      aria-label="Go back"
    >
      <ArrowLeft className="h-5 w-5" />
    </Button>
  );
};

export default BackButton;
