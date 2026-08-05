import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import Dashboard from "./pages/dashboard";
import Businesses from "./pages/businesses";
import Members from "./pages/members";
import MarketPrices from "./pages/market";
import Content from "./pages/content";
import Requests from "./pages/requests";
import Settings from "./pages/settings";

const queryClient = new QueryClient();

function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="mt-2 text-muted-foreground">Page not found</p>
        <a href="/" className="mt-4 inline-block text-primary hover:underline">
          Return Home
        </a>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/businesses" component={Businesses} />
      <Route path="/members" component={Members} />
      <Route path="/market" component={MarketPrices} />
      <Route path="/content" component={Content} />
      <Route path="/requests" component={Requests} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
