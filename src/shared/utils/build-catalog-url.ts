import { PUBLIC_ROUTES } from "@/../routes";

const buildCatalogUrl = (params: Record<string, string>) => {
  const query = new URLSearchParams(params).toString();
  return `${PUBLIC_ROUTES.CATALOG}/?${query}`;
};

export { buildCatalogUrl };
