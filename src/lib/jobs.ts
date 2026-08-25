import { getCollection, type CollectionEntry } from "astro:content";

export type JobEntry = CollectionEntry<"jobs">;

export async function getPublishedJobs(): Promise<JobEntry[]> {
  const jobs = await getCollection("jobs", ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  );
  return jobs.sort(
    (a, b) => b.data.published_date.valueOf() - a.data.published_date.valueOf(),
  );
}
