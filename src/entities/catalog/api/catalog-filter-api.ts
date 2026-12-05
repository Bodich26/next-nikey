import { API_ROUTES } from "@/../routes";
import { SneakersFilterParams, SneakersFilterRes } from "../model/type-catalog";

const cleanArray = (arr?: string[]) =>
  arr && arr.length > 0 ? [...arr].sort() : undefined;

export const normalizeSneakersFilterParams = (
  params: SneakersFilterParams,
): SneakersFilterParams => ({
  search: params.search?.trim() || undefined,
  discount: cleanArray(params.discount),
  purpose: cleanArray(params.purpose),
  collection: cleanArray(params.collection),
  model: cleanArray(params.model),
  gender: cleanArray(params.gender),
  age: cleanArray(params.age),
  size: cleanArray(params.size),
  sortByPrice: params.sortByPrice || undefined,
  sortByPopular: params.sortByPopular || undefined,
  offset: Math.max(0, params.offset ?? 0),
  limit: params.limit ?? 12,
});

export const fetchSneakersFilter = async (
  rawParams: SneakersFilterParams,
  signal?: AbortSignal,
): Promise<SneakersFilterRes> => {
  const params = normalizeSneakersFilterParams(rawParams);
  const searchParams = new URLSearchParams();

  if (params.search) searchParams.set("search", params.search);
  if (params.sortByPrice) searchParams.set("sortByPrice", params.sortByPrice);
  if (params.sortByPopular)
    searchParams.set("sortByPopular", params.sortByPopular);
  if (typeof params.offset === "number")
    searchParams.set("offset", String(params.offset));
  if (typeof params.limit === "number")
    searchParams.set("limit", String(params.limit));

  const multiKeys = [
    "discount",
    "purpose",
    "collection",
    "model",
    "gender",
    "age",
    "size",
  ] as const;

  for (const key of multiKeys) {
    const values = params[key];
    if (values?.length) {
      for (const value of values) {
        searchParams.append(key, value);
      }
    }
  }

  const qs = searchParams.toString();
  const url = qs
    ? `${API_ROUTES.SNEAKERS.ROOT}?${qs}`
    : API_ROUTES.SNEAKERS.ROOT;

  const response = await fetch(url, {
    method: "GET",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch sneakers (${response.status})`);
  }

  return (await response.json()) as SneakersFilterRes;
};
