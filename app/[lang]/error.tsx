"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { useT } from "next-i18next/client";
import { ExtendedLink as Link } from "@/src/components/commons/extendlink";
import { primaryButton, textLink } from "@/src/components/commons/link-styles";
import { StatusPage } from "@/src/components/commons/status-page";

// Catches runtime failures in any page (Sanity, Neon, or an external API
// going down) and keeps the header and footer around the message.
export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { t } = useT("layout");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage code="500" title={t("error.title")} description={t("error.description")}>
      <button type="button" onClick={() => retry()} className={primaryButton}>
        {t("error.retry")}
      </button>
      <Link href="/" className={textLink}>
        {t("notFound.cta")}
      </Link>
    </StatusPage>
  );
}
