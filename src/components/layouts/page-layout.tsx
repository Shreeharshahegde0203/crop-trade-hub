
import { ReactNode } from "react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import BackButton from "@/components/ui/back-button";

interface PageLayoutProps {
  children: ReactNode;
  showBackButton?: boolean;
  backTo?: string;
  className?: string;
}

const PageLayout = ({ 
  children, 
  showBackButton = true, 
  backTo,
  className = ""
}: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className={`flex-1 container mx-auto px-4 py-6 ${className}`}>
        {showBackButton && (
          <div className="mb-4">
            <BackButton navigate={backTo} />
          </div>
        )}
        
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default PageLayout;
