import { Button } from "flowbite-react";
import { ShoppingCart } from "lucide-react";
import { useAddCart } from "../model/use-add-cart";

type Props = {
  sneakerId: string;
  variantId: string;
  sizeVariantId: number;
};
export const ButtonAddToCart = ({
  sneakerId,
  variantId,
  sizeVariantId,
}: Props) => {
  const { addToSneakerCart, isLoading } = useAddCart();
  const isAddDisabled = !sneakerId || !variantId || isLoading || !sizeVariantId;

  return (
    <Button
      disabled={isAddDisabled}
      className="uppercase w-full cursor-pointer transition-colors duration-300 gap-2"
      size="lg"
      onClick={() => addToSneakerCart(sneakerId, variantId, sizeVariantId)}
    >
      <ShoppingCart />
      {!sizeVariantId ? "Select size" : "Add to cart"}
    </Button>
  );
};
