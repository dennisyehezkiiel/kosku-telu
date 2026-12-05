import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <AuthForm mode="register" />
    </main>
  );
}
