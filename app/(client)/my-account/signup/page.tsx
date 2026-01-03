import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a new Access Doctor account",
};

export default function SignUpPage() {
  return (
    <div className="mx-auto max-w-md">
      <h2 className="mb-6 text-2xl font-semibold">Sign Up</h2>
      <div className="rounded-lg border bg-card p-6">
        <p className="mb-4 text-muted-foreground">
          Sign up form will be displayed here. Content to be added.
        </p>
      </div>
    </div>
  );
}

