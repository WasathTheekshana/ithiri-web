import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { loadPolicy } from "@/lib/legal";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await loadPolicy("Privacy");
  return { title, description, alternates: { canonical: "/privacy" } };
}

export default async function Privacy() {
  const policy = await loadPolicy("Privacy");
  return <PolicyPage {...policy} />;
}
