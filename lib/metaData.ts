import {Metadata} from "next";

export const metaDataConfig = ({
  title = "Instapi",
  description = "Turn any CSV or JSON file into a live API in seconds. Upload your data, get an instant endpoint, and start making GET or POST requests — no coding required.",
  image = "/logo.png",
  icons = "/favicon.ico",
  robots = "index, follow",
} = {}): Metadata => {
  const baseUrl = "https://instapi-one.vercel.app";
  return {
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    keywords: [
      "CSV to API",
      "JSON to API",
      "convert CSV to API",
      "convert JSON to API",
      "instant API from file",
      "generate API endpoint",
      "public API from CSV",
      "public API from JSON",
      "no code API generator",
      "data to API tool",
      "upload CSV get API",
      "upload JSON get API",
      "backend as a service",
      "API hosting",
      "API for datasets",
      "file to API",
      "Supabase API builder",
      "Next.js API tool",
      "create API without coding",
      "turn spreadsheet into API",
    ],
    openGraph: {
      title,
      description,
      images: [{url: image, type: "image/png"}],
      url: baseUrl,
      siteName: title,
    },
    twitter: {
      title,
      description,
      images: [image],
      card: "summary_large_image",
    },
    icons,
    metadataBase: new URL(baseUrl),
    robots,
  };
};
