import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../api/client";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/FormControls";
import ImageUpload from "../../components/ui/ImageUpload";
import { categories } from "../../utils/constants";

const emptyForm = {
  name: "",
  description: "",
  longDescription: "",
  category: "laptops",
  brand: "",
  model: "",
  price: "",
  discountPrice: "",
  stock: 0,
  condition: "new",
  featured: false,
};

const AdminProductFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState(emptyForm);
  const [specRows, setSpecRows] = useState([{ key: "", value: "" }]);
  const [existingImages, setExistingImages] = useState([]);
  const [files, setFiles] = useState([]);

  const { data } = useQuery({
    queryKey: ["admin-product", id],
    queryFn: async () => {
      const response = await api.get("/products", { params: { limit: 100 } });
      const found = response.data.items.find((item) => item._id === id);
      return found;
    },
    enabled: isEdit,
  });

  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || "",
        description: data.description || "",
        longDescription: data.longDescription || "",
        category: data.category || "laptops",
        brand: data.brand || "",
        model: data.model || "",
        price: data.price || "",
        discountPrice: data.discountPrice || "",
        stock: data.stock || 0,
        condition: data.condition || "new",
        featured: Boolean(data.featured),
      });
      setExistingImages(data.images || []);
      const specs = Object.entries(data.specs || {});
      setSpecRows(specs.length ? specs.map(([key, value]) => ({ key, value })) : [{ key: "", value: "" }]);
    }
  }, [data]);

  const submitMutation = useMutation({
    mutationFn: async () => {
      let uploadedImages = existingImages;
      if (files.length) {
        const uploadForm = new FormData();
        files.forEach((file) => uploadForm.append("images", file));
        const uploadResult = await api.post("/upload", uploadForm);
        uploadedImages = [...existingImages, ...(uploadResult.data.images || [])];
      }

      const specs = specRows.reduce((acc, row) => {
        if (row.key.trim()) acc[row.key.trim()] = row.value.trim();
        return acc;
      }, {});

      const payload = {
        ...formData,
        price: Number(formData.price),
        discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
        stock: Number(formData.stock),
        specs,
        images: uploadedImages,
      };

      if (isEdit) {
        return api.put(`/products/${id}`, payload);
      }
      return api.post("/products", payload);
    },
    onSuccess: () => {
      toast.success(isEdit ? "Product updated" : "Product created");
      navigate("/admin/products");
    },
    onError: (error) => toast.error(error.response?.data?.message || "Save failed"),
  });

  return (
    <div className="space-y-5">
      <h1 className="font-display text-4xl text-cream">
        {isEdit ? "Edit Product" : "Add Product"}
      </h1>
      <Card className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            placeholder="Product Name"
            value={formData.name}
            onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
          />
          <Select
            value={formData.category}
            onChange={(event) => setFormData((prev) => ({ ...prev, category: event.target.value }))}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </div>

        <Textarea
          rows={2}
          placeholder="Short Description"
          value={formData.description}
          onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))}
        />
        <Textarea
          rows={4}
          placeholder="Long Description"
          value={formData.longDescription}
          onChange={(event) => setFormData((prev) => ({ ...prev, longDescription: event.target.value }))}
        />

        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            placeholder="Brand"
            value={formData.brand}
            onChange={(event) => setFormData((prev) => ({ ...prev, brand: event.target.value }))}
          />
          <Input
            placeholder="Model"
            value={formData.model}
            onChange={(event) => setFormData((prev) => ({ ...prev, model: event.target.value }))}
          />
          <Select
            value={formData.condition}
            onChange={(event) => setFormData((prev) => ({ ...prev, condition: event.target.value }))}
          >
            <option value="new">new</option>
            <option value="used">used</option>
          </Select>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(event) => setFormData((prev) => ({ ...prev, price: event.target.value }))}
          />
          <Input
            type="number"
            placeholder="Discount Price"
            value={formData.discountPrice}
            onChange={(event) => setFormData((prev) => ({ ...prev, discountPrice: event.target.value }))}
          />
          <Input
            type="number"
            placeholder="Stock"
            value={formData.stock}
            onChange={(event) => setFormData((prev) => ({ ...prev, stock: event.target.value }))}
          />
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={formData.featured}
            onChange={(event) => setFormData((prev) => ({ ...prev, featured: event.target.checked }))}
          />
          Featured Product
        </label>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-cream">Images</h3>
          <ImageUpload onFilesChange={setFiles} multiple />
          {existingImages.length ? (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {existingImages.map((image) => (
                <img
                  key={image.url}
                  src={image.url}
                  alt="Existing"
                  className="h-20 w-full rounded object-cover"
                />
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-cream">Specs Builder</h3>
          <div className="space-y-2">
            {specRows.map((row, index) => (
              <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                <Input
                  placeholder="Key"
                  value={row.key}
                  onChange={(event) =>
                    setSpecRows((prev) =>
                      prev.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, key: event.target.value } : item
                      )
                    )
                  }
                />
                <Input
                  placeholder="Value"
                  value={row.value}
                  onChange={(event) =>
                    setSpecRows((prev) =>
                      prev.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, value: event.target.value } : item
                      )
                    )
                  }
                />
                <Button
                  variant="ghost"
                  onClick={() => setSpecRows((prev) => prev.filter((_, itemIndex) => itemIndex !== index))}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
          <Button
            variant="secondary"
            className="mt-2"
            onClick={() => setSpecRows((prev) => [...prev, { key: "", value: "" }])}
          >
            Add Spec
          </Button>
        </div>

        <div className="pt-3">
          <Button onClick={() => submitMutation.mutate()} disabled={submitMutation.isPending}>
            {submitMutation.isPending ? "Saving..." : "Save Product"}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AdminProductFormPage;

