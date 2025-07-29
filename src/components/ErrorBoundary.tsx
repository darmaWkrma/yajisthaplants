import React from 'react';
import { Button } from './ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertTriangle } from 'lucide-react';

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
            <Alert variant="destructive" className="max-w-lg w-full">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Oops! Something went wrong.</AlertTitle>
                <AlertDescription>
                    <p>The application has encountered an unexpected error. Please try refreshing the page.</p>
                    {this.state.error && (
                        <details className="mt-4 text-xs">
                            <summary>Error Details</summary>
                            <pre className="mt-2 p-2 bg-muted rounded-md text-destructive-foreground whitespace-pre-wrap">
                                {this.state.error.toString()}
                            </pre>
                        </details>
                    )}
                    <Button onClick={() => window.location.reload()} className="mt-4 w-full">
                        Refresh Page
                    </Button>
                </AlertDescription>
            </Alert>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;