import { LedgerLogo } from "@/components/ledger/ui";

/** The Premium logo, coloured for a light or dark background. */
export function AldergateLogo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return tone === "light" ? (
    <span className="inline-flex text-white">
      <LedgerLogo mark="text-lh-lime" />
    </span>
  ) : (
    <span className="inline-flex text-lh-ink">
      <LedgerLogo />
    </span>
  );
}
