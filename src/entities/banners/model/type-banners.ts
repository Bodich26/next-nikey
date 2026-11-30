import { CatalogSlider } from "@prisma/client";
import { Collection, Sneaker } from "@prisma/client";

export type CatalogRes = {
  catalogSlider: CatalogSlider[];
  success: boolean;
  error?: string;
};

export type CollectionWithSneakers = Collection & {
  sneakers: Sneaker[];
};

export type CollectionResponse = {
  collectionData: CollectionWithSneakers[];
  success: boolean;
  error?: string;
};
