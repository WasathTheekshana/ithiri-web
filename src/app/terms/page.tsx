import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { loadPolicy } from "@/lib/legal";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await loadPolicy("Terms");
  return { title, description, alternates: { canonical: "/terms" } };
}

export default async function Terms() {
  const policy = await loadPolicy("Terms");
  return <PolicyPage {...policy} />;
}
