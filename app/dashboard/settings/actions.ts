"use server"

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function updateProfileAction(formData: FormData) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return { error: "Unauthorized" };
  }

  const fullName = formData.get("fullName") as string;

  try {
    await prisma.user.update({
      where: { id: user.id },
      data: { fullName },
    });
    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Failed to update profile" };
  }
}

export async function updateWorkspaceAction(formData: FormData) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return { error: "Unauthorized" };
  }

  const name = formData.get("name") as string;
  const timezone = formData.get("timezone") as string;

  try {
    // Assuming the user has one main workspace. We'll update the first one found.
    const workspace = await prisma.workspace.findFirst({
      where: { userId: user.id }
    });

    if (!workspace) {
      return { error: "No workspace found" };
    }

    await prisma.workspace.update({
      where: { id: workspace.id },
      data: { name, timezone },
    });
    
    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Failed to update workspace" };
  }
}

export async function updateNotificationsAction(notifications: Record<string, boolean>) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return { error: "Unauthorized" };
  }

  try {
    await prisma.user.update({
      where: { id: user.id },
      data: { notifications },
    });
    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Failed to update notifications" };
  }
}
