import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import PublicHome from "./pages/PublicHome";
import Weaver from "./pages/Weaver";
import ThreadBuilder from "./pages/ThreadBuilder";
import Contact from "./pages/Contact";

function Router() {
  return <Switch>
    <Route path="/" component={PublicHome} />
    <Route path="/weaver" component={Weaver} />
    <Route path="/thread-builder" component={ThreadBuilder} />
    <Route path="/contact" component={Contact} />
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
