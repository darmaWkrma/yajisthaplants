import { Auth, Appearance } from '@supabase/auth-ui-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthProvider';
import { Navigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const LoginPage = () => {
  const { session, profile } = useAuth();

  if (session) {
    // Redirect to admin dashboard if role is admin, otherwise to home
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
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <Leaf className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            Login to Yajistha Plant
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Enter your credentials to access your account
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
  );
};

export default LoginPage;