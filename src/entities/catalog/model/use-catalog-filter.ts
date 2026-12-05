import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { SneakersFilterParams } from "./type-catalog";
import {
  fetchSneakersFilter,
  normalizeSneakersFilterParams,
} from "../api/catalog-filter-api";

export const sneakersFilterKeys = {
  all: ["sneakers-filter"] as const,
  lists: () => [...sneakersFilterKeys.all, "list"] as const,
  list: (params: SneakersFilterParams) =>
    [
      ...sneakersFilterKeys.lists(),
      normalizeSneakersFilterParams(params),
    ] as const,
};

export const useCatalogFilter = (params: SneakersFilterParams) => {
  const normalized = normalizeSneakersFilterParams(params);

  const query = useQuery({
    queryKey: sneakersFilterKeys.list(normalized),
    queryFn: ({ signal }) => fetchSneakersFilter(normalized, signal),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  });

  return {
    ...query,
    sneakers: query.data?.sneakers ?? [],
    totalCount: query.data?.totalCount ?? 0,
  };
};
