// app/dashboard/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSessionUser, toggleSavedTrip, destroySession } from "@/lib/auth";

export async function toggleTrip(formData: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const slug = String(formData.get("slug") ?? "");
  toggleSavedTrip(user.username, slug); // mutate server-side data
  revalidatePath("/dashboard");         // re-render the page with new data
}

export async function logout() {
  await destroySession();
  redirect("/login");
}