import { Navigate, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/FormControls";
import PageTransition from "../../components/ui/PageTransition";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password is required"),
});

const AdminLoginPage = () => {
  const { token, login, loading } = useAuth();
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "admin@pjevo.com",
      password: "Admin@1234",
    },
  });

  if (token) return <Navigate to="/admin" replace />;

  const onSubmit = async (values) => {
    try {
      await login(values);
      toast.success("Welcome back");
      navigate("/admin");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <PageTransition className="grid min-h-screen place-items-center px-4">
      <Helmet>
        <title>Admin Login | PJ EVO TECH</title>
      </Helmet>
      <Card className="w-full max-w-md">
        <h1 className="font-display text-4xl text-cream">Admin Login</h1>
        <form className="mt-4 space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
          <Input type="email" placeholder="Email" {...form.register("email")} />
          <Input type="password" placeholder="Password" {...form.register("password")} />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </Card>
    </PageTransition>
  );
};

export default AdminLoginPage;

