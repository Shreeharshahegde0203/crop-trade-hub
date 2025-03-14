
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Phone, User, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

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
    isResending: false,
    otpError: "",
    name: type === "signup" ? "" : undefined,
  });

  // Mock OTP for demo purposes (in a real app, this would be handled securely on the backend)
  const [mockOTP, setMockOTP] = useState("");
  
  useEffect(() => {
    // Generate a random 6-digit OTP for demo purposes
    const generateOTP = () => {
      return Math.floor(100000 + Math.random() * 900000).toString();
    };
    
    setMockOTP(generateOTP());
  }, [phoneAuth.otpSent]);
  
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
      
      // Validate phone number format
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(phoneAuth.phone)) {
        toast({
          title: "Invalid phone number",
          description: "Please enter a valid 10-digit phone number.",
          variant: "destructive",
        });
        return;
      }
      
      // Simulate sending OTP
      toast({
        title: "OTP sent",
        description: `A verification code has been sent to ${phoneAuth.phone}. For demo, use: ${mockOTP}`,
      });
      
      setPhoneAuth((prev) => ({ ...prev, otpSent: true, otpError: "" }));
      
      // In a real app, you would call an API to send the OTP
      console.log("OTP generated for testing:", mockOTP);
      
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
      
      // Check if OTP matches (in a real app, this would be verified on the backend)
      if (phoneAuth.otp !== mockOTP) {
        setPhoneAuth((prev) => ({ 
          ...prev, 
          otpError: "Invalid verification code. Please try again." 
        }));
        
        toast({
          title: "Invalid OTP",
          description: "The verification code you entered is incorrect.",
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

  const handleResendOTP = () => {
    setPhoneAuth((prev) => ({ ...prev, isResending: true }));
    
    // Generate a new OTP
    const newOTP = Math.floor(100000 + Math.random() * 900000).toString();
    setMockOTP(newOTP);
    
    // Simulate OTP resend delay
    setTimeout(() => {
      toast({
        title: "OTP resent",
        description: `A new verification code has been sent to ${phoneAuth.phone}. For demo, use: ${newOTP}`,
      });
      
      setPhoneAuth((prev) => ({ ...prev, isResending: false, otpError: "" }));
      console.log("New OTP generated for testing:", newOTP);
    }, 1000);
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
                      placeholder="10 digit number"
                      className="pl-10"
                      value={phoneAuth.phone}
                      onChange={(e) =>
                        setPhoneAuth({ ...phoneAuth, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                      }
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Enter a 10-digit number without spaces or country code</p>
                </div>
              </>
            )}
            
            {phoneAuth.otpSent && (
              <div className="space-y-4">
                <Label htmlFor="otp">Verification Code</Label>
                <InputOTP
                  maxLength={6}
                  value={phoneAuth.otp}
                  onChange={(value) => setPhoneAuth({ ...phoneAuth, otp: value })}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                
                {phoneAuth.otpError && (
                  <p className="text-sm text-destructive">{phoneAuth.otpError}</p>
                )}
                
                <p className="text-sm text-muted-foreground mt-2">
                  Code sent to {phoneAuth.phone}.{" "}
                  <button
                    type="button"
                    className="text-primary hover:underline disabled:text-muted-foreground"
                    onClick={handleResendOTP}
                    disabled={phoneAuth.isResending}
                  >
                    {phoneAuth.isResending ? "Sending..." : "Resend"}
                  </button>
                </p>
                
                <p className="text-xs text-muted-foreground">
                  For demo purposes, the OTP is: <span className="font-mono bg-muted px-1 rounded">{mockOTP}</span>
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
                  setPhoneAuth((prev) => ({ ...prev, otpSent: false, otp: "", otpError: "" }))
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
