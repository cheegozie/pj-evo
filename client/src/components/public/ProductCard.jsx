import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { formatNaira, truncate } from "../../utils/format";
import { useCart } from "../../context/CartContext";
import { getDefaultProductImage, getPrimaryProductImage } from "../../utils/productImage";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const image = getPrimaryProductImage(product);

  const handleAdd = () => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.discountPrice || product.price,
      image,
      stock: product.stock,
    });
    toast.success("Added to cart");
  };

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="h-full overflow-hidden p-0">
        <img
          src={image}
          alt={product.name}
          className="h-44 w-full object-cover"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = getDefaultProductImage(product.category);
          }}
        />
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <Badge label={product.category} />
            <Badge label={product.condition} tone={product.condition} />
          </div>
          <h3 className="line-clamp-1 text-lg font-semibold text-cream">{product.name}</h3>
          <p className="text-sm text-muted">{truncate(product.description, 60)}</p>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-copper">
              {formatNaira(product.discountPrice || product.price)}
            </p>
            {product.discountPrice ? (
              <p className="text-xs text-muted line-through">{formatNaira(product.price)}</p>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={handleAdd}>Add to Cart</Button>
            <Link to={`/products/${product.slug}`}>
              <Button variant="secondary" className="w-full">
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ProductCard;

