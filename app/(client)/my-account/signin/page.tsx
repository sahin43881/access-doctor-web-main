import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Access Doctor account",
};

export default function SignInPage() {
  return (
    <div className="w-full max-w-2xl">
      <div className="rounded-xl border bg-card p-8 shadow-sm">

        <h2 className="mb-6 text-center text-2xl font-semibold">
          Sign in
        </h2>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Email address
            </label>
            <input
              className="w-full rounded-md border p-2"
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              className="w-full rounded-md border p-2"
              type="password"
              placeholder="Enter password"
            />
          </div>

          <p className="text-right text-sm text-primary cursor-pointer">
            Forgot your password?
          </p>

          <button className="w-full rounded-md bg-emerald-500 py-2 font-semibold text-white">
            Sign in
          </button>
        </div>
      </div>

      <div className="mt-8 rounded-xl border p-6 text-center">
        <p className="mb-3 font-medium">New customer?</p>
        <button className="w-full rounded-md bg-gray-100 py-2 text-sm font-semibold">
          Sign up for free
        </button>
      </div>
    </div>
  );
}
