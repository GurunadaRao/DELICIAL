export const slugifyProductName = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getProductRouteId = (product) =>
  product?.slug ||
  slugifyProductName(product?.name) ||
  product?._id ||
  product?.id ||
  product?.name;
