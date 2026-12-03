import Link from "next/link";
import { PUBLIC_ROUTES } from "@/../routes";
import Image from "next/image";

export const LogoText = () => {
  return (
    <Link href={PUBLIC_ROUTES.HOME} className="inline-block">
      <Image src="/logo.svg" alt="logo" width={136} height={0} />
    </Link>
  );
};
