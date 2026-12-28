"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { getSafeReturnTo } from "@/src/lib/getSafeReturnTo";

export const StaticRedirect = () => {
  const { replace } = useRouter();
  const target = getSafeReturnTo(useSearchParams().get("returnTo"));

  useEffect(() => {
    replace(target);
  }, [replace, target]);

  return (
    <p className="status" role="status">
      Переходим в каталог…
    </p>
  );
};
