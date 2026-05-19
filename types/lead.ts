import type { z } from "zod";
import type { leadInputSchema } from "@/lib/validators";

export type LeadInput = z.infer<typeof leadInputSchema>;

export type ApiResponse<T = unknown> = {
  ok: boolean;
  message: string;
  data?: T;
};
