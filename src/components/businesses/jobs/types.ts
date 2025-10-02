// src/components/jobs/types.ts

export const JOB_TYPES = ["Full Time", "Part Time", "Contract", "Internship"] as const;
export type JobType = typeof JOB_TYPES[number];

export type Job = {
  id: string;
  title: string;
  city: string;
  type: JobType;
  benefits?: string[];
};
