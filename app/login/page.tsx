import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <AuthForm mode="login" />
    </main>
  );
}
