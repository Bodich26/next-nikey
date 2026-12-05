import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/../backend/prisma/prisma-client";
import { $Enums, Prisma } from "@prisma/client";
import {
  mapModelFilterToName,
  parseEnumArray,
  parseStringArray,
} from "@/shared";

const DEFAULT_LIMIT = 12;

function getMultiParam(
  searchParams: URLSearchParams,
  key: string,
): string | null {
  const all = searchParams.getAll(key).filter(Boolean);
  if (all.length === 0) return null;
  return all.join(",");
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const searchInput = (searchParams.get("search") || "").trim();
    const discount = searchParams.get("discount") || "";

    const purposeList = parseEnumArray<$Enums.PurposeType>(
      getMultiParam(searchParams, "purpose"),
      ["LIFESTYLE", "RUNNING", "TRAINING"],
    );
    const genderList = parseEnumArray<$Enums.Gender>(
      getMultiParam(searchParams, "gender"),
      ["MEN", "WOMEN", "UNISEX"],
    );
    const ageList = parseEnumArray<$Enums.AgeCategory>(
      getMultiParam(searchParams, "age"),
      ["ADULT", "KIDS"],
    );
    const collectionList = parseStringArray(
      getMultiParam(searchParams, "collection"),
    );
    const modelFilters = parseStringArray(getMultiParam(searchParams, "model"));

    const sizeRaw = getMultiParam(searchParams, "size") || "";
    const sizeList = sizeRaw
      .split(",")
      .map((v) => parseFloat(v))
      .filter((v) => !Number.isNaN(v));

    const sortParam = searchParams.get("sort");
    const sortByPrice = searchParams.get("sortByPrice");
    const sortByPopular = searchParams.get("sortByPopular");

    const rawOffset = parseInt(searchParams.get("offset") || "0", 10);
    const offset = Number.isNaN(rawOffset) ? 0 : Math.max(0, rawOffset);
    const limit = DEFAULT_LIMIT;

    const andConditions: Prisma.SneakerWhereInput[] = [];

    if (searchInput) {
      andConditions.push({
        model: {
          contains: searchInput,
          mode: "insensitive",
        },
      });
    }

    if (modelFilters.length > 0) {
      andConditions.push({
        OR: modelFilters.map((model) => ({
          model: {
            contains: mapModelFilterToName(model),
            mode: "insensitive",
          },
        })),
      });
    }

    if (collectionList.length > 0) {
      andConditions.push({
        collection: {
          is: {
            slug: { in: collectionList },
          },
        },
      });
    }

    if (purposeList.length > 0) {
      andConditions.push({
        purposes: {
          some: {
            purpose: { in: purposeList },
          },
        },
      });
    }

    if (genderList.length > 0) {
      andConditions.push({
        gender: { in: genderList },
      });
    }

    if (ageList.length > 0) {
      andConditions.push({
        ageCategory: { in: ageList },
      });
    }

    const variantConditions: Prisma.ColorVariantWhereInput[] = [];
    if (discount === "sales") {
      variantConditions.push({ discount: { gt: 0 } });
    }
    if (sizeList.length > 0) {
      variantConditions.push({
        sizes: {
          some: {
            size: {
              value: { in: sizeList },
            },
          },
        },
      });
    }

    if (variantConditions.length > 0) {
      andConditions.push({
        variants: {
          some: {
            AND: variantConditions,
          },
        },
      });
    }

    const where: Prisma.SneakerWhereInput =
      andConditions.length > 0 ? { AND: andConditions } : {};

    const variantPriceOrder: Prisma.SortOrder =
      sortByPrice === "dear" ? "desc" : "asc";

    const orderBy: Prisma.SneakerOrderByWithRelationInput = sortByPopular
      ? { views: sortByPopular === "more" ? "desc" : "asc" }
      : sortParam === "new"
        ? { createdAt: "desc" }
        : { createdAt: "desc" };

    const [sneakers, totalCount] = await Promise.all([
      prisma.sneaker.findMany({
        where,
        skip: offset,
        take: limit,
        include: {
          collection: {
            select: {
              slug: true,
            },
          },
          variants: {
            include: {
              sizes: true,
            },
            orderBy: { price: variantPriceOrder },
            take: 1,
          },
          purposes: {
            select: {
              purpose: true,
            },
          },
        },
        orderBy,
      }),
      prisma.sneaker.count({ where }),
    ]);

    return NextResponse.json({
      sneakers,
      success: true,
      totalCount,
    });
  } catch (error) {
    console.error("GET /api/sneakers error:", error);
    return NextResponse.json(
      {
        error: "Error while getting Sneakers",
        success: false,
        sneakers: [],
        totalCount: 0,
      },
      { status: 500 },
    );
  }
}
