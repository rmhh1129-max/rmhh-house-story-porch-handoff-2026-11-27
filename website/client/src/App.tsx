import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import PublicHome from "./pages/PublicHome";
import Books from "./pages/Books";
import Engines from "./pages/Engines";
import Archive from "./pages/Archive";
import Sessions from "./pages/Sessions";
import About from "./pages/About";
import Contact from "./pages/Contact";
import OriginalHome from "./pages/OriginalHome";
import StoryVideo from "./pages/StoryVideo";
import ReadingPageTwo from "./pages/ReadingPageTwo";
import ReadingPageThree from "./pages/ReadingPageThree";
import CleopatraGalleryPage from "./pages/CleopatraGalleryPage";

function Router() {
  return <Switch>
    <Route path="/" component={PublicHome} />
    <Route path="/story" component={StoryVideo} />
    <Route path="/page-two" component={ReadingPageTwo} />
    <Route path="/page-three" component={ReadingPageThree} />
    <Route path="/page-four" component={CleopatraGalleryPage} />
    <Route path="/original" component={OriginalHome} />
    <Route path="/books" component={Books} />
    <Route path="/engines" component={Engines} />
    <Route path="/archive" component={Archive} />
    <Route path="/sessions" component={Sessions} />
    <Route path="/about" component={About} />
    <Route path="/contact" component={Contact} />
    <Route path="/workbench" component={Home} />
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
