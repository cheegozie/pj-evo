const CATEGORY_IMAGE_MAP = {
  laptops: "/assets/products/hp-elitebook-840-g5.jpg",
  phones: "/assets/products/samsung-galaxy-a25-5g.jpg",
  speakers: "/assets/products/jbl-charge-5.jpg",
  solar: "/assets/products/300w-folding-solar-panel.jpg",
  networking: "/assets/products/tp-link-archer-c64.jpg",
  accessories: "/assets/products/samsung-1tb-nvme-ssd.jpg",
};

export const getDefaultProductImage = (category) => {
  return CATEGORY_IMAGE_MAP[category] || "/assets/products/hp-elitebook-840-g5.jpg";
};

const getSlugImage = (slug) => {
  if (!slug) return "";
  return `/assets/products/${String(slug).replace(/-\d{3}$/, "")}.jpg`;
};

export const getPrimaryProductImage = (product) => {
  const firstValid = (product?.images || []).find((image) => image?.url)?.url;
  if (firstValid) return firstValid;
  const slugImage = getSlugImage(product?.slug);
  if (slugImage) return slugImage;
  return getDefaultProductImage(product?.category);
};

export const getProductGalleryImages = (product) => {
  const validImages = (product?.images || []).filter((image) => image?.url);
  if (validImages.length) return validImages;
  return [{ url: getPrimaryProductImage(product), publicId: "" }];
};
