import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { ThemeProvider } from "@/hooks/use-theme";
import { I18nProvider } from "@/lib/i18n";
import { LightboxProvider } from "@/components/lightbox";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SeasonalOverlay from "@/components/seasonal-overlay";

import Home from "@/pages/home";
const Wiki = lazy(() => import("@/pages/wiki"));
const Donate = lazy(() => import("@/pages/donate"));
const Team = lazy(() => import("@/pages/team"));
const Reviews = lazy(() => import("@/pages/reviews"));
const Brewery = lazy(() => import("@/pages/brewery"));

const queryClient = new QueryClient();

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/wiki" component={Wiki} />
            <Route path="/donate" component={Donate} />
            <Route path="/team" component={Team} />
            <Route path="/reviews" component={Reviews} />
            <Route path="/brewery" component={Brewery} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
      <SeasonalOverlay />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <ThemeProvider>
          <TooltipProvider>
            <LightboxProvider>
              <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
                <Router />
              </WouterRouter>
              <Toaster />
            </LightboxProvider>
          </TooltipProvider>
        </ThemeProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
