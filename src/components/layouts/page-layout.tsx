
import { ReactNode } from "react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import BackButton from "@/components/ui/back-button";

interface PageLayoutProps {
  children: ReactNode;
  showBackButton?: boolean;
  showNavbar?: boolean;
  className?: string;
}

const PageLayout = ({ 
  children, 
  showBackButton = true,
  showNavbar = true,
  className = ""
}: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      {showNavbar && <Navbar />}
      
      <main className={`flex-1 container mx-auto px-4 py-6 ${className}`}>
        {showBackButton && (
          <div className="mb-4">
            <BackButton />
          </div>
        )}
        
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default PageLayout;
