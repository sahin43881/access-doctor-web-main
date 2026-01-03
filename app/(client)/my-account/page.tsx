import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Dashboard",
  description: "Your Access Doctor account dashboard",
};

export default function AccountPage() {
  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold">Account Dashboard</h2>
      <div className="rounded-lg border bg-card p-6">
        <p className="text-muted-foreground">
          Account dashboard content will be displayed here. Content to be added.
        </p>
      </div>
    </div>
  );
}

