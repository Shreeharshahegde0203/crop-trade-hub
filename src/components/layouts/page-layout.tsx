
import { ReactNode } from "react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import BackButton from "@/components/ui/back-button";
import { useLocation } from "react-router-dom";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

const PageLayout = ({ 
  children, 
  className = ""
}: PageLayoutProps) => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className={`flex-1 container mx-auto px-4 py-6 ${className}`}>
        {!isHomePage && (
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
