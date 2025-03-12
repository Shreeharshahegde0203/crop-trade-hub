
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Phone, User, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface AuthFormProps {
  type: "login" | "signup";
}

export const AuthForm = ({ type }: AuthFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("email");
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // For email auth
  const [emailAuth, setEmailAuth] = useState({
    email: "",
    password: "",
    name: type === "signup" ? "" : undefined,
  });
  
  // For phone auth
  const [phoneAuth, setPhoneAuth] = useState({
    phone: "",
    otp: "",
    otpSent: false,
    name: type === "signup" ? "" : undefined,
  });
  
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!emailAuth.email || (type === "signup" && !emailAuth.name) || !emailAuth.password) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    // Here you would normally connect to an authentication service
    toast({
      title: type === "login" ? "Logged in successfully" : "Account created successfully",
      description: "Welcome to AgriLink!",
    });
    
    // Redirect to homepage after successful authentication
    navigate("/");
  };
  
  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneAuth.otpSent) {
      // Validation for sending OTP
      if (!phoneAuth.phone || (type === "signup" && !phoneAuth.name)) {
        toast({
          title: "Missing information",
          description: "Please fill in all required fields.",
          variant: "destructive",
        });
        return;
      }
      
      // Simulate sending OTP
      toast({
        title: "OTP sent",
        description: `A verification code has been sent to ${phoneAuth.phone}`,
      });
      
      setPhoneAuth((prev) => ({ ...prev, otpSent: true }));
    } else {
      // Validation for verifying OTP
      if (!phoneAuth.otp) {
        toast({
          title: "OTP required",
          description: "Please enter the verification code.",
          variant: "destructive",
        });
        return;
      }
      
      // Simulate OTP verification
      toast({
        title: type === "login" ? "Logged in successfully" : "Account created successfully",
        description: "Welcome to AgriLink!",
      });
      
      // Redirect to homepage after successful authentication
      navigate("/");
    }
  };
  
  return (
    <div className="w-full max-w-md mx-auto p-6 rounded-2xl bg-white shadow-lg animate-scale-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold">
          {type === "login" ? "Welcome Back" : "Create Your Account"}
        </h2>
        <p className="text-muted-foreground mt-2">
          {type === "login"
            ? "Sign in to continue to AgriLink"
            : "Join the agricultural revolution today"}
        </p>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="phone">Phone</TabsTrigger>
        </TabsList>
        
        <TabsContent value="email">
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            {type === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="pl-10"
                    value={emailAuth.name}
                    onChange={(e) =>
                      setEmailAuth({ ...emailAuth, name: e.target.value })
                    }
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10"
                  value={emailAuth.email}
                  onChange={(e) =>
                    setEmailAuth({ ...emailAuth, email: e.target.value })
                  }
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {type === "login" && (
                  <a
                    href="#"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </a>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10"
                  value={emailAuth.password}
                  onChange={(e) =>
                    setEmailAuth({ ...emailAuth, password: e.target.value })
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Eye className="h-5 w-5 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>
            
            <Button type="submit" className="w-full mt-6">
              {type === "login" ? "Sign In" : "Create Account"}
            </Button>
          </form>
        </TabsContent>
        
        <TabsContent value="phone">
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            {!phoneAuth.otpSent && (
              <>
                {type === "signup" && (
                  <div className="space-y-2">
                    <Label htmlFor="phone-name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="phone-name"
                        placeholder="John Doe"
                        className="pl-10"
                        value={phoneAuth.name}
                        onChange={(e) =>
                          setPhoneAuth({ ...phoneAuth, name: e.target.value })
                        }
                      />
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="pl-10"
                      value={phoneAuth.phone}
                      onChange={(e) =>
                        setPhoneAuth({ ...phoneAuth, phone: e.target.value })
                      }
                    />
                  </div>
                </div>
              </>
            )}
            
            {phoneAuth.otpSent && (
              <div className="space-y-2">
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  placeholder="Enter 6-digit code"
                  className="text-center text-lg tracking-widest"
                  maxLength={6}
                  value={phoneAuth.otp}
                  onChange={(e) =>
                    setPhoneAuth({ ...phoneAuth, otp: e.target.value })
                  }
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Code sent to {phoneAuth.phone}.{" "}
                  <button
                    type="button"
                    className="text-primary hover:underline"
                    onClick={() => {
                      toast({
                        title: "OTP resent",
                        description: `A new verification code has been sent to ${phoneAuth.phone}`,
                      });
                    }}
                  >
                    Resend
                  </button>
                </p>
              </div>
            )}
            
            <Button type="submit" className="w-full mt-6">
              {!phoneAuth.otpSent
                ? "Send Verification Code"
                : type === "login"
                ? "Sign In"
                : "Create Account"}
            </Button>
            
            {phoneAuth.otpSent && (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() =>
                  setPhoneAuth((prev) => ({ ...prev, otpSent: false }))
                }
              >
                Back
              </Button>
            )}
          </form>
        </TabsContent>
      </Tabs>
      
      <div className="mt-6 text-center text-sm">
        {type === "login" ? (
          <p>
            Don't have an account?{" "}
            <a href="/signup" className="text-primary hover:underline">
              Sign up
            </a>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <a href="/login" className="text-primary hover:underline">
              Sign in
            </a>
          </p>
        )}
      </div>
    </div>
  );
};
