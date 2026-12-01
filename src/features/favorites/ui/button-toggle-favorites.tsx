"use client";
import React from "react";
import { Heart } from "lucide-react";
import { useGetFavorites } from "../model/use-get-favorites";
import clsx from "clsx";
import { Button } from "flowbite-react";
import { useFavoriteActions } from "../model/use-favorites-actions";

interface IProps {
  sneakerId: string;
}

export const ButtonToggleFavorites = ({ sneakerId }: IProps) => {
  const [isCooldown, setIsCooldown] = React.useState(false);
  const { favoriteIds } = useGetFavorites();
  const { toggleFavorite } = useFavoriteActions();

  const isFavorite = favoriteIds.has(sneakerId);
  const isDisabled = !sneakerId || isCooldown;

  const timeoutId = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = async () => {
    if (isDisabled) return;

    setIsCooldown(true);
    try {
      await toggleFavorite(sneakerId, isFavorite);
    } finally {
      timeoutId.current = setTimeout(() => {
        setIsCooldown(false);
      }, 5000);
    }
  };

  React.useEffect(() => {
    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, []);

  return (
    <Button
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      size="lg"
      className="uppercase w-[53px] !p-4 cursor-pointer transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Heart
        width={32}
        height={32}
        className={clsx(
          "pointer-events-none block stroke-indigo-50 transition-[fill,stroke] duration-200 ease-in-out",
          isFavorite ? "fill-indigo-50" : "fill-transparent",
        )}
      />
    </Button>
  );
};
