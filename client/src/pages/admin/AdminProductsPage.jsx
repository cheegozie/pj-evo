import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../api/client";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { formatNaira } from "../../utils/format";
import { getDefaultProductImage, getPrimaryProductImage } from "../../utils/productImage";

const AdminProductsPage = () => {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const response = await api.get("/products", { params: { limit: 100 } });
      return response.data.items;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/products/${id}`),
    onSuccess: () => {
      toast.success("Product deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
    onError: (error) => toast.error(error.response?.data?.message || "Delete failed"),
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl text-cream">Manage Products</h1>
        <Link to="/admin/products/new">
          <Button>Add Product</Button>
        </Link>
      </div>

      <Card className="overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(data || []).map((product) => (
              <tr key={product._id} className="border-t border-border">
                <td className="px-4 py-3">
                  <img
                    src={getPrimaryProductImage(product)}
                    alt={product.name}
                    className="h-12 w-12 rounded object-cover"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = getDefaultProductImage(product.category);
                    }}
                  />
                </td>
                <td className="px-4 py-3">{product.name}</td>
                <td className="px-4 py-3 capitalize text-muted">{product.category}</td>
                <td className="px-4 py-3 text-copper">{formatNaira(product.price)}</td>
                <td className="px-4 py-3">{product.stock}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Link to={`/admin/products/${product._id}`}>
                      <Button variant="ghost" className="px-3 py-1 text-xs">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      className="px-3 py-1 text-xs text-red-400 hover:text-red-300"
                      onClick={() => deleteMutation.mutate(product._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default AdminProductsPage;

