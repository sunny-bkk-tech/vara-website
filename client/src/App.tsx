import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import About from "@/pages/about";
import Careers from "@/pages/careers";
import ScrollToTop from "./lib/scrolltop";

import Services from "@/pages/services";
import Team from "@/pages/team";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";
// Service Pages
import VRAREducation from "@/pages/services/vr-ar-education";
import VRARRealEstate from "@/pages/services/vr-ar-real-estate";
import Telemedicine from "@/pages/services/telemedicine";
import AREcommerce from "@/pages/services/ar-ecommerce";
import CloudServices from "@/pages/services/cloud-services";
import DistributeApps from "@/pages/services/distribute-apps";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/services/vr-ar-education" component={VRAREducation} />
      <Route path="/services/vr-ar-real-estate" component={VRARRealEstate} />
      <Route path="/services/telemedicine" component={Telemedicine} />
      <Route path="/services/ar-ecommerce" component={AREcommerce} />
      <Route path="/services/cloud-services" component={CloudServices} />
      <Route path="/services/distribute-apps" component={DistributeApps} />
      <Route path="/team" component={Team} />
      <Route path="/contact" component={Contact} />
      <Route path="/careers" component={Careers} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="vara-edtech-theme">
        <TooltipProvider>
          <div className="min-h-screen text-[var(--foreground)] bg-[var(--background)] transition-all duration-50">
            <Navbar />
            <main>
              <Router />
              <ScrollToTop />
            </main>
            <Footer />
            <Toaster />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
