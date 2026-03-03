import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/FormControls";
import { useCart } from "../../context/CartContext";
import { formatNaira } from "../../utils/format";
import api from "../../api/client";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Email is invalid"),
  phone: z.string().min(8, "Phone is required"),
  address: z.string().min(6, "Address is required"),
  paymentMethod: z.enum(["transfer", "cash", "pos"]),
  notes: z.string().optional(),
});

const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const [orderNumber, setOrderNumber] = useState("");
  const deliveryFee = total > 0 ? 5000 : 0;

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      paymentMethod: "transfer",
      notes: "",
    },
  });

  const onSubmit = async (values) => {
    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }
    try {
      const payload = {
        customer: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          address: values.address,
        },
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        paymentMethod: values.paymentMethod,
        deliveryFee,
        notes: values.notes || "",
      };
      const { data } = await api.post("/orders", payload);
      setOrderNumber(data.order.orderNumber);
      clearCart();
      form.reset();
      toast.success("Order placed successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Order failed");
    }
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>Checkout | PJ EVO TECH</title>
      </Helmet>
      <h1 className="font-display text-5xl text-cream">Checkout</h1>
      {orderNumber ? (
        <Card className="mt-6 border-copper">
          <p className="text-sm text-muted">Order confirmation</p>
          <p className="mt-2 font-display text-5xl text-copper">{orderNumber}</p>
          <p className="mt-2 text-sm text-muted">
            Your order has been received. We will contact you shortly for fulfillment.
          </p>
        </Card>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <Card>
          <h2 className="text-2xl font-semibold text-cream">Customer Details</h2>
          <form className="mt-4 space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Full Name" {...form.register("name")} />
              <Input type="email" placeholder="Email" {...form.register("email")} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input placeholder="Phone" {...form.register("phone")} />
              <Select {...form.register("paymentMethod")}>
                <option value="transfer">Bank Transfer</option>
                <option value="cash">Cash on Pickup</option>
                <option value="pos">POS</option>
              </Select>
            </div>
            <Input placeholder="Delivery Address" {...form.register("address")} />
            <Textarea placeholder="Additional notes (optional)" rows={4} {...form.register("notes")} />
            <Button type="submit">Place Order</Button>
          </form>
        </Card>

        <Card className="h-fit">
          <h3 className="text-xl font-semibold text-cream">Summary</h3>
          <div className="mt-3 space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between text-muted">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>{formatNaira(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-border pt-2">
              <span className="text-muted">Subtotal</span>
              <span>{formatNaira(total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery</span>
              <span>{formatNaira(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-copper">
              <span>Total</span>
              <span>{formatNaira(total + deliveryFee)}</span>
            </div>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};

export default CheckoutPage;

