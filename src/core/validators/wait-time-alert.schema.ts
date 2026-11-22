import { z } from "zod";

export const waitTimeAlertSchema = z.object({
  rideId: z.string().min(1),
  thresholdMinutes: z.number().int().min(5).max(240).nullable(),
});
