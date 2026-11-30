import { useState } from "react";
import { Navigate } from "react-router";
import FormField from "@/components/FormField";
import PageSection from "@/components/PageSection";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import { validateAuth } from "@/lib/validate";

// One page for both Login and Signup
export default function Auth() {
  const { user, login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState(false);

  if (user) return <Navigate to="/register" replace />;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
    setFailed(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validateAuth(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      await (isSignup ? signup : login)(form.email, form.password);
    } catch {
      setFailed(true);
    }
  }

  return (
    <PageSection title={isSignup ? "Sign up" : "Login"}>
      {!auth && (
        <p className="max-w-md rounded-md bg-amber-100 p-3 text-sm text-amber-900">
          Demo mode: accounts are saved in this browser. Add Firebase keys in <code>.env</code> to use real Firebase.
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate className="max-w-md space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
        <FormField label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />
        {failed && <p className="text-sm text-destructive">Failed. Check your details (or the email may already be used).</p>}
        <Button type="submit" className="w-full">{isSignup ? "Sign up" : "Login"}</Button>
        <p className="text-center text-sm text-muted-foreground">
          {isSignup ? "Already have an account? " : "New here? "}
          <button type="button" className="font-medium text-primary underline" onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Login" : "Sign up"}
          </button>
        </p>
      </form>
    </PageSection>
  );
}
