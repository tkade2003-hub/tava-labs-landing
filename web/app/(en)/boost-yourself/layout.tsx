import type { Metadata } from "next";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  title: "Boost Yourself | Tava Labs",
  description:
    "Boost Yourself. Laboratory grade skincare vessels from Tava Labs. Pick a vessel and the whole page follows it.",
};

export default function BoostLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
