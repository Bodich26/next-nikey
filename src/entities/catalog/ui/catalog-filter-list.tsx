"use client";

import React from "react";
import {
  PaginationControl,
  ShowErrors,
  SkeletonSneakersItem,
  useDebounce,
} from "@/shared";
import {
  parseAsArrayOf,
  parseAsInteger,
  parseAsString,
  useQueryState,
} from "nuqs";
import { Select, TextInput } from "flowbite-react";
import { SneakersCatalogItem } from "@/entities/sneakers";
import { Search } from "lucide-react";
import {
  checkboxAge,
  checkboxCollection,
  checkboxDiscount,
  checkboxGender,
  checkboxPurpose,
  checkboxSize,
  checkboxSneakersModel,
} from "../model/checkbox-filter-list";
import { useResetFilter } from "../model/use-reset-filters";
import { useCatalogFilter } from "../model/use-catalog-filter";
import { CatalogCheckboxGroup } from "./catalog-checkbox-group";

const LIMIT = 12;

const allGroups = [
  ...checkboxDiscount,
  ...checkboxPurpose,
  ...checkboxCollection,
  ...checkboxSneakersModel,
  ...checkboxGender,
  ...checkboxAge,
  ...checkboxSize,
];

export const CatalogFilterList = () => {
  const [search, setSearch] = useQueryState("search", { defaultValue: "" });
  const [searchValue, setSearchValue] = React.useState(search);
  const debouncedSearch = useDebounce(searchValue, 800);

  const [sortByPrice, setSortByPrice] = useQueryState("sortByPrice", {
    defaultValue: "",
  });
  const [sortByPopular, setSortByPopular] = useQueryState("sortByPopular", {
    defaultValue: "",
  });
  const [offset, setOffset] = useQueryState(
    "offset",
    parseAsInteger.withDefault(0),
  );

  const arrayParser = parseAsArrayOf(parseAsString).withDefault([]);
  const [discount] = useQueryState("discount", arrayParser);
  const [purpose] = useQueryState("purpose", arrayParser);
  const [collection] = useQueryState("collection", arrayParser);
  const [model] = useQueryState("model", arrayParser);
  const [gender] = useQueryState("gender", arrayParser);
  const [age] = useQueryState("age", arrayParser);
  const [size] = useQueryState("size", arrayParser);

  const { handleResetFiltersAndSearch, hasActiveFilters } = useResetFilter();

  React.useEffect(() => {
    setSearch(debouncedSearch || "");
    setOffset(0);
  }, [debouncedSearch, setSearch, setOffset]);

  const {
    sneakers,
    isPending,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    totalCount,
  } = useCatalogFilter({
    search: debouncedSearch,
    discount,
    purpose,
    collection,
    model,
    gender,
    age,
    size,
    sortByPrice,
    sortByPopular,
    offset,
    limit: LIMIT,
  });

  return (
    <div className="flex justify-between items-start gap-8 mt-8">
      <div className="border-1 border-indigo-300 rounded-lg text-indigo-900 p-4 w-[248px] flex flex-col gap-5 overflow-auto">
        <TextInput
          id="small"
          type="text"
          sizing="sm"
          placeholder="|Quick search for anyt..."
          onChange={(e) => setSearchValue(e.target.value)}
          value={searchValue}
          icon={Search}
          theme={{
            base: "",
            field: {
              base: "group !bg-transparent",
              icon: {
                svg: "!text-indigo-300 ",
              },
              input: {
                base: "!bg-transparent !text-indigo-500 !border-indigo-300 !text-[14px]",
              },
            },
          }}
        />

        {allGroups.map((group) => (
          <CatalogCheckboxGroup
            key={group.name}
            title={group.title}
            name={group.name}
            options={group.options}
          />
        ))}
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-center text-indigo-900 font-medium text-base leading-none gap-2">
          <p className="inline-flex gap-2 items-center">
            Result: {isPending ? "loading..." : totalCount}
            {isFetching && !isPending && (
              <span className="text-xs text-indigo-400">updating...</span>
            )}
            {hasActiveFilters && (
              <span
                onClick={() => {
                  handleResetFiltersAndSearch(setSearchValue);
                  setOffset(0);
                }}
                className="text-indigo-600 text-sm underline ml-auto cursor-pointer"
              >
                reset filters
              </span>
            )}
          </p>

          <div className="flex justify-between items-center gap-3">
            <span className="mr-1 text-indigo-900">Sorting:</span>
            <Select
              id="byPrice"
              required
              value={sortByPrice}
              onChange={(e) => {
                setSortByPrice(e.target.value || "");
                setOffset(0);
              }}
              theme={{
                base: "w-[172px]",
                field: {
                  base: "",
                  select: {
                    base: "!py-1.5 !px-2.5 border-1 !border-indigo-300 !bg-transparent !text-indigo-500 ",
                  },
                },
              }}
            >
              <option value="">Sort price</option>
              <option value="cheap">Cheap ones first</option>
              <option value="dear">Dear ones first</option>
            </Select>
            <Select
              id="sortRating"
              value={sortByPopular}
              required
              onChange={(e) => {
                setSortByPopular(e.target.value || "");
                setOffset(0);
              }}
              theme={{
                base: "w-[172px]",
                field: {
                  base: "",
                  select: {
                    base: "!py-1.5 !px-2.5 border-1 !border-indigo-300 !bg-transparent !text-indigo-500 ",
                  },
                },
              }}
            >
              <option value="">Sort popular</option>
              <option value="more">More popular first</option>
              <option value="less">Less popular first</option>
            </Select>
          </div>
        </div>

        <div
          className={`grid gap-8 grid-cols-[repeat(auto-fit,_minmax(220px,_1fr))] mt-5 transition-opacity ${
            isPlaceholderData ? "opacity-60" : "opacity-100"
          }`}
        >
          {isPending && (
            <>
              {Array.from({ length: LIMIT }).map((_, index) => (
                <SkeletonSneakersItem key={index} />
              ))}
            </>
          )}

          {!isPending && isError && (
            <ShowErrors
              error={error instanceof Error ? error.message : "Error loading"}
              type="full"
            />
          )}

          {!isPending &&
            !isError &&
            sneakers.length > 0 &&
            sneakers.map((item) => (
              <SneakersCatalogItem sneaker={item} key={item.id} />
            ))}

          {!isPending && !isError && sneakers.length === 0 && (
            <ShowErrors error="Sneakers not found" type="empty" />
          )}
        </div>

        <PaginationControl
          totalCount={totalCount}
          limit={LIMIT}
          paramName="offset"
        />
      </div>
    </div>
  );
};
