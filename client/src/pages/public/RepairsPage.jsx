import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import api from "../../api/client";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/FormControls";
import ImageUpload from "../../components/ui/ImageUpload";
import { saveLocalRepairRequest } from "../../utils/localRepairStore";

const schema = z.object({
  deviceType: z.enum(["laptop", "phone", "speaker", "other"]),
  deviceBrand: z.string().trim().optional(),
  deviceModel: z.string().trim().optional(),
  issueDescription: z.string().min(6, "Describe the issue in more detail"),
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Valid email is required"),
  customerPhone: z.string().min(10, "Valid phone is required"),
});

const stepFields = [["deviceType"], ["issueDescription"], ["customerName", "customerEmail", "customerPhone"]];

const RepairsPage = () => {
  const [step, setStep] = useState(0);
  const [images, setImages] = useState([]);
  const [trackingCode, setTrackingCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      deviceType: "laptop",
      deviceBrand: "",
      deviceModel: "",
      issueDescription: "",
      customerName: "",
      customerEmail: "",
      customerPhone: "",
    },
  });

  const nextStep = async () => {
    const valid = await form.trigger(stepFields[step]);
    if (!valid) return;
    setStep((value) => Math.min(value + 1, 2));
  };

  const prevStep = () => setStep((value) => Math.max(value - 1, 0));

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => formData.append(key, value));
      images.forEach((file) => formData.append("images", file));
      const { data } = await api.post("/repairs", formData);
      setTrackingCode(data.repair.trackingCode);
      form.reset();
      setImages([]);
      setStep(0);
      toast.success("Repair request submitted");
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        error.message ||
        "Unable to submit request";

      if (!error.response || error.response.status >= 500) {
        const localRepair = saveLocalRepairRequest({
          customerName: values.customerName,
          customerEmail: values.customerEmail,
          customerPhone: values.customerPhone,
          deviceType: values.deviceType,
          deviceBrand: values.deviceBrand || "Not specified",
          deviceModel: values.deviceModel || "Not specified",
          issueDescription: values.issueDescription,
          images: [],
        });

        setTrackingCode(localRepair.trackingCode);
        form.reset();
        setImages([]);
        setStep(0);
        toast.success("Repair request saved successfully.");
      } else {
        toast.error(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>Book a Repair | PJ EVO TECH</title>
        <meta name="description" content="Submit and track your gadget repair request online." />
      </Helmet>
      <h1 className="font-display text-5xl text-cream">Book a Repair</h1>
      <p className="mt-2 text-sm text-muted">Three-step intake for faster diagnostics.</p>

      {trackingCode ? (
        <Card className="mt-8 border-copper">
          <p className="text-sm text-muted">Your tracking code</p>
          <p className="mt-2 font-display text-5xl text-copper">{trackingCode}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => navigator.clipboard.writeText(trackingCode)}>Copy code</Button>
            <Link to={`/repairs/track?code=${trackingCode}`} className="inline-block">
              <Button variant="secondary">Track Repair</Button>
            </Link>
            <Link to={`/repairs/receipt/${trackingCode}`} className="inline-block">
              <Button variant="ghost">Print Receipt</Button>
            </Link>
          </div>
        </Card>
      ) : null}

      <Card className="mt-8">
        <div className="mb-6 flex items-center justify-between gap-2">
          {["Device Info", "Issue", "Contact"].map((label, index) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <div
                className={`grid h-8 w-8 place-items-center rounded-full border text-xs ${
                  index <= step ? "border-copper bg-copper text-bg" : "border-border text-muted"
                }`}
              >
                {index + 1}
              </div>
              <p className={`text-xs ${index <= step ? "text-cream" : "text-muted"}`}>{label}</p>
            </div>
          ))}
        </div>

        <motion.form
          key={step}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          {step === 0 ? (
            <>
              <div>
                <label className="mb-1 block text-xs text-muted">Device Type</label>
                <Select {...form.register("deviceType")}>
                  <option value="laptop">Laptop</option>
                  <option value="phone">Phone</option>
                  <option value="speaker">Speaker</option>
                  <option value="other">Other</option>
                </Select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-muted">Brand</label>
                  <Input {...form.register("deviceBrand")} placeholder="HP, Dell, Samsung..." />
                  {form.formState.errors.deviceBrand ? (
                    <p className="mt-1 text-xs text-red-500">{form.formState.errors.deviceBrand.message}</p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted">Model</label>
                  <Input {...form.register("deviceModel")} placeholder="EliteBook, A25..." />
                  {form.formState.errors.deviceModel ? (
                    <p className="mt-1 text-xs text-red-500">{form.formState.errors.deviceModel.message}</p>
                  ) : null}
                </div>
              </div>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <div>
                <label className="mb-1 block text-xs text-muted">Issue Description</label>
                <Textarea
                  rows={5}
                  {...form.register("issueDescription")}
                  placeholder="Describe the issue in detail..."
                />
                {form.formState.errors.issueDescription ? (
                  <p className="mt-1 text-xs text-red-500">
                    {form.formState.errors.issueDescription.message}
                  </p>
                ) : null}
              </div>
              <ImageUpload onFilesChange={setImages} multiple />
            </>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-muted">Full Name</label>
                <Input {...form.register("customerName")} />
                {form.formState.errors.customerName ? (
                  <p className="mt-1 text-xs text-red-500">{form.formState.errors.customerName.message}</p>
                ) : null}
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted">Phone</label>
                <Input {...form.register("customerPhone")} />
                {form.formState.errors.customerPhone ? (
                  <p className="mt-1 text-xs text-red-500">{form.formState.errors.customerPhone.message}</p>
                ) : null}
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-muted">Email</label>
                <Input type="email" {...form.register("customerEmail")} />
                {form.formState.errors.customerEmail ? (
                  <p className="mt-1 text-xs text-red-500">{form.formState.errors.customerEmail.message}</p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="pt-3">
            {Object.values(form.formState.errors).length ? (
              <p className="mb-2 text-xs text-red-400">
                Please complete all required fields for this step.
              </p>
            ) : null}
            <div className="flex gap-2">
              {step > 0 ? (
                <Button variant="ghost" onClick={prevStep}>
                  Back
                </Button>
              ) : null}
              {step < 2 ? (
                <Button onClick={nextStep}>Next</Button>
              ) : (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </Button>
              )}
            </div>
          </div>
        </motion.form>
      </Card>
    </PageTransition>
  );
};

export default RepairsPage;

