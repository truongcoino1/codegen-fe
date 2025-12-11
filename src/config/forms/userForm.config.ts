import { z } from "zod";

export const userFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  age: z.number().int().nonnegative().optional(),
});

export type UserFormValues = z.infer<typeof userFormSchema>;

export const userFormMeta = {
  name: { label: "Name", component: "TextField" },
  email: { label: "Email", component: "TextField" },
  age: { label: "Age", component: "NumberField" },
} as const;
