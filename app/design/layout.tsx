import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joseph Godfrey — Web & UI/UX Designer",
  description:
    "Explore the selected web and product design work of Joseph Godfrey, a multidisciplinary designer combining creative direction, user experience and frontend engineering.",
  openGraph: {
    title: "Joseph Godfrey — Web & UI/UX Designer",
    description:
      "Selected web and product design work by Joseph Godfrey.",
    type: "website",
  },
};

export default function DesignLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
