import roeLogo from "@/assets/ROE-LOGO.png";
import RegistrationForm from "@/components/RegistrationForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-primary flex flex-col w-full">
      {/* Header */}
      <header className="bg-card py-10 px-4 shadow-sm">
        <div className="max-w-4xl mx-auto text-center">
          <img
            src={roeLogo}
            alt="Royal Overseas Education Logo"
            className="w-32 h-auto mx-auto mb-6"
          />
          <h1 className="text-3xl font-bold text-primary leading-tight">
            Royal Overseas Education
          </h1>
          <p className="text-secondary text-base mt-2 font-medium">
            The Agency for Career Counselling
          </p>
          <p className="text-muted-foreground text-sm mt-3 max-w-2xl mx-auto">
            Please fill in the form below to register your interest in studying abroad. 
            Our counselors will review your profile and get back to you.
          </p>
        </div>
      </header>

      {/* Main Form Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 -mt-8">
        <div className="bg-card rounded-3xl shadow-2xl p-8 md:p-12 border border-border">
          <RegistrationForm />
        </div>
        
        <p className="text-center text-xs text-primary-foreground/60 mt-8 pb-8">
          © {new Date().getFullYear()} Royal Overseas Education. All rights reserved.
        </p>
      </main>
    </div>
  );
};

export default Index;