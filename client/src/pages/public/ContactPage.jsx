import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import api from "../../api/client";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Input, Textarea } from "../../components/ui/FormControls";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message is too short"),
});

const ContactPage = () => {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  });

  const onSubmit = async (values) => {
    try {
      await api.post("/contact", values);
      toast.success("Message sent successfully");
      form.reset();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not send message");
    }
  };

  return (
    <PageTransition className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>Contact | PJ EVO TECH</title>
        <meta name="description" content="Contact PJ EVO TECH in Alaba, Lagos." />
      </Helmet>
      <h1 className="font-display text-5xl text-cream">Contact Us</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-semibold text-cream">Send a Message</h2>
          <form className="mt-4 space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
            <Input placeholder="Name" {...form.register("name")} />
            <Input type="email" placeholder="Email" {...form.register("email")} />
            <Input placeholder="Phone" {...form.register("phone")} />
            <Input placeholder="Subject" {...form.register("subject")} />
            <Textarea rows={5} placeholder="Message" {...form.register("message")} />
            <Button type="submit">Submit Message</Button>
          </form>
        </Card>
        <Card>
          <h2 className="text-2xl font-semibold text-cream">Visit Our Shop</h2>
          <p className="mt-3 text-sm text-muted">
            Shop 41 Corner Stone Plaza, Electronic Market, Alaba International Market, Ojo, Lagos
          </p>
          <p className="mt-3 text-sm text-muted">08144401149, 08052520580</p>
          <iframe
            title="Map"
            src="https://maps.google.com/maps?q=Alaba%20International%20Market%20Lagos&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="mt-4 h-72 w-full rounded-md border border-border"
            loading="lazy"
          />
        </Card>
      </div>
    </PageTransition>
  );
};

export default ContactPage;

