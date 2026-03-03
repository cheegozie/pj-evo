import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiTrash2 } from "react-icons/fi";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useCart } from "../../context/CartContext";
import { formatNaira } from "../../utils/format";

const CartPage = () => {
  const { items, removeItem, updateQuantity, total } = useCart();
  const deliveryFee = total > 0 ? 5000 : 0;

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>Cart | PJ EVO TECH</title>
      </Helmet>
      <h1 className="font-display text-5xl text-cream">Shopping Cart</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          {items.length ? (
            items.map((item) => (
              <Card key={item.productId} className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <img
                  src={item.image || "/assets/products/hp-elitebook-840-g5.jpg"}
                  alt={item.name}
                  className="h-20 w-20 rounded-md object-cover"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = "/assets/products/hp-elitebook-840-g5.jpg";
                  }}
                />
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-cream">{item.name}</h3>
                  <p className="text-sm text-muted">{formatNaira(item.price)}</p>
                </div>
                <input
                  type="number"
                  min={1}
                  max={item.stock || 99}
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.productId, Number(event.target.value))}
                  className="w-20 rounded-md border border-border bg-surface-2 px-2 py-1"
                />
                <button
                  className="rounded-md border border-border p-2 text-muted hover:text-red-400"
                  onClick={() => removeItem(item.productId)}
                >
                  <FiTrash2 />
                </button>
              </Card>
            ))
          ) : (
            <Card>
              <p className="text-sm text-muted">Your cart is empty.</p>
              <Link to="/products" className="mt-3 inline-block">
                <Button>Browse Products</Button>
              </Link>
            </Card>
          )}
        </div>

        <Card className="h-fit">
          <h2 className="text-xl font-semibold text-cream">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span>{formatNaira(total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery fee</span>
              <span>{formatNaira(deliveryFee)}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-semibold">
              <span>Total</span>
              <span className="text-copper">{formatNaira(total + deliveryFee)}</span>
            </div>
          </div>
          <Link to="/checkout" className="mt-5 block">
            <Button className="w-full" disabled={!items.length}>
              Proceed to Checkout
            </Button>
          </Link>
        </Card>
      </div>
    </PageTransition>
  );
};

export default CartPage;

