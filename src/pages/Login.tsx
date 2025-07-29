import { Auth } from '@supabase/auth-ui-react';
import { type Appearance } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthProvider';
import { Navigate, Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const LoginPage = () => {
  const { session, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Leaf className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  if (session) {
    return <Navigate to={profile?.role === 'admin' ? '/admin/dashboard' : '/'} replace />;
  }

  const customAppearance: Appearance = {
    className: {
      container: "space-y-4",
      button: "flex w-full justify-center items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold shadow-sm transition-colors bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:pointer-events-none",
      input: "block w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      anchor: "text-sm text-primary hover:text-primary/80 underline",
      message: "text-sm text-destructive mt-2",
    },
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
             <Link to="/" className="flex items-center justify-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-primary" />
                <span className="font-bold text-2xl">Yajistha Plant</span>
            </Link>
            <h1 className="text-3xl font-bold">Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your email below to login to your account
            </p>
          </div>
          <Auth
            supabaseClient={supabase}
            appearance={customAppearance}
            providers={[]}
            localization={{
              variables: {
                sign_in: {
                  email_label: 'Email address',
                  password_label: 'Password',
                  button_label: 'Sign in',
                  social_provider_text: 'Sign in with {{provider}}',
                  link_text: 'Already have an account? Sign in',
                },
                sign_up: {
                  email_label: 'Email address',
                  password_label: 'Password',
                  button_label: 'Sign up',
                  social_provider_text: 'Sign up with {{provider}}',
                  link_text: "Don't have an account? Sign up",
                },
                forgotten_password: {
                  link_text: 'Forgot your password?',
                  email_label: 'Email address',
                  button_label: 'Send reset instructions',
                }
              },
            }}
          />
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <img
          src="https://images.unsplash.com/photo-1491147334573-44cbb4602074?q=80&w=1974&auto=format&fit=crop"
          alt="A lush green plant"
          className="h-screen w-full object-cover"
        />
      </div>
    </div>
  );
};

export default LoginPage;