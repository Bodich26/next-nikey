import { Sneaker, ColorVariant, ColorVariantSize } from "@prisma/client";

type Purpose = {
  purpose: string;
};

type Collection = {
  slug: string | null;
} | null;

export type SneakerCatalogEntity = Sneaker & {
  collection: Collection;
  variants: (ColorVariant & {
    sizes: ColorVariantSize[];
  })[];
  size: ColorVariantSize;
  purposes: Purpose[];
};

export type SneakersFilterRes = {
  sneakers: SneakerCatalogEntity[];
  success?: boolean;
  error?: string;
  totalCount?: number;
};

export type SneakersFilterParams = {
  search?: string;
  discount?: string[];
  purpose?: string[];
  collection?: string[];
  model?: string[];
  gender?: string[];
  age?: string[];
  size?: string[];
  sortByPrice?: string;
  sortByPopular?: string;
  offset?: number;
  limit?: number;
};

export type Option = {
  id: string;
  label: string;
};

export type CheckboxGroupProps = {
  title: string;
  name: string;
  options: Option[];
};
