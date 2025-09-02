import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "n7x4hsa3",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});