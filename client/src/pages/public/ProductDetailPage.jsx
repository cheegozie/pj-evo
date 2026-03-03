import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import api from "../../api/client";
import { getFallbackProductBySlug } from "../../data/catalog";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import StarRating from "../../components/ui/StarRating";
import ProductCard from "../../components/public/ProductCard";
import Spinner from "../../components/ui/Spinner";
import { useCart } from "../../context/CartContext";
import { formatNaira } from "../../utils/format";
import {
  getDefaultProductImage,
  getPrimaryProductImage,
  getProductGalleryImages,
} from "../../utils/productImage";

const reviewSchema = z.object({
  user: z.string().min(2, "Name is required"),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(3, "Comment is required"),
});

const ProductDetailPage = () => {
  const { slug } = useParams();
  const queryClient = useQueryClient();
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const { data, isLoading } = useQuery({
    queryKey: ["product-detail", slug],
    queryFn: async () => {
      try {
        const response = await api.get(`/products/${slug}`);
        if (response.data?.product) {
          return response.data;
        }
        const fallback = getFallbackProductBySlug(slug);
        if (!fallback) {
          throw new Error("Product not found");
        }
        return fallback;
      } catch {
        const fallback = getFallbackProductBySlug(slug);
        if (!fallback) {
          throw new Error("Product not found");
        }
        return fallback;
      }
    },
    onSuccess: (response) => {
      const first = getPrimaryProductImage(response.product);
      setSelectedImage(first);
    },
  });

  const reviewForm = useForm({
    resolver: zodResolver(reviewSchema),
    defaultValues: { user: "", rating: 5, comment: "" },
  });

  const reviewMutation = useMutation({
    mutationFn: async (payload) => {
      if (data?.source === "fallback") {
        return { data: { message: "Offline catalog mode" } };
      }
      return api.post(`/products/${data.product._id}/reviews`, payload);
    },
    onSuccess: () => {
      if (data?.source === "fallback") {
        toast.success("Review captured locally for demo mode");
      } else {
        toast.success("Review submitted");
        queryClient.invalidateQueries({ queryKey: ["product-detail", slug] });
      }
      reviewForm.reset();
    },
    onError: (error) => toast.error(error.response?.data?.message || "Failed to submit review"),
  });

  if (isLoading) {
    return (
      <PageTransition className="grid min-h-[50vh] place-items-center">
        <Spinner size="lg" />
      </PageTransition>
    );
  }

  const product = data?.product;
  if (!product) return null;

  const galleryImages = getProductGalleryImages(product);
  const displayImage = selectedImage || getPrimaryProductImage(product);
  const specs = Object.entries(product.specs || {});

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.discountPrice || product.price,
      image: getPrimaryProductImage(product),
      quantity,
      stock: product.stock,
    });
    toast.success("Added to cart");
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>{product.name} | PJ EVO TECH</title>
        <meta name="description" content={product.description} />
      </Helmet>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-xl border border-border">
            <img
              src={displayImage}
              alt={product.name}
              className="h-96 w-full object-cover"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = getDefaultProductImage(product.category);
              }}
            />
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {galleryImages.map((image) => (
              <button
                key={image.url}
                className={`overflow-hidden rounded-md border ${
                  selectedImage === image.url ? "border-copper" : "border-border"
                }`}
                onClick={() => setSelectedImage(image.url)}
              >
                <img
                  src={image.url}
                  alt={product.name}
                  className="h-16 w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = getDefaultProductImage(product.category);
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Badge label={product.condition} tone={product.condition} />
          <h1 className="font-display text-5xl text-cream">{product.name}</h1>
          <p className="text-sm text-muted">{product.longDescription || product.description}</p>
          <div className="space-y-1">
            <p className="text-3xl font-semibold text-copper">
              {formatNaira(product.discountPrice || product.price)}
            </p>
            {product.discountPrice ? (
              <p className="text-sm text-muted line-through">{formatNaira(product.price)}</p>
            ) : null}
          </div>
          <p className="text-sm text-muted">
            Stock:{" "}
            <span className={product.stock > 0 ? "text-emerald-400" : "text-red-400"}>
              {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
            </span>
          </p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={product.stock || 1}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className="w-20 rounded-md border border-border bg-surface-2 px-2 py-1"
            />
            <Button onClick={handleAddToCart} disabled={product.stock < 1}>
              Add to Cart
            </Button>
            <Link to="/cart">
              <Button variant="secondary">Go to Cart</Button>
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-semibold text-cream">Specifications</h2>
          {specs.length ? (
            <table className="mt-4 w-full text-sm">
              <tbody>
                {specs.map(([key, value]) => (
                  <tr key={key} className="border-t border-border">
                    <td className="py-2 text-muted">{key}</td>
                    <td className="py-2 text-right text-cream">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="mt-3 text-sm text-muted">No specs available.</p>
          )}
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold text-cream">Reviews</h2>
          <div className="mt-2 flex items-center gap-2">
            <StarRating value={product.ratings?.average || 0} />
            <span className="text-sm text-muted">
              {product.ratings?.average || 0} ({product.ratings?.count || 0})
            </span>
          </div>

          <form
            className="mt-5 space-y-3"
            onSubmit={reviewForm.handleSubmit((payload) => reviewMutation.mutate(payload))}
          >
            <input
              placeholder="Your name"
              className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm"
              {...reviewForm.register("user")}
            />
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Rating:</span>
              <StarRating
                interactive
                value={reviewForm.watch("rating")}
                onChange={(value) => reviewForm.setValue("rating", value)}
              />
            </div>
            <textarea
              rows="3"
              placeholder="Share your experience"
              className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm"
              {...reviewForm.register("comment")}
            />
            <Button type="submit" disabled={reviewMutation.isPending}>
              Submit Review
            </Button>
          </form>

          <div className="mt-6 space-y-3">
            {(product.reviews || []).slice(0, 5).map((review, index) => (
              <div key={`${review.user}-${index}`} className="border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-cream">{review.user}</p>
                  <StarRating value={review.rating} size="text-sm" />
                </div>
                <p className="mt-1 text-sm text-muted">{review.comment}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-4xl text-cream">Related Products</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(data.related || []).map((item) => (
            <ProductCard key={item._id} product={item} />
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default ProductDetailPage;

