import { supabase } from "./supabaseClient";

export const ADMIN_EMAIL = "ennyblissstores@gmail.com";

export async function requireAdminOrRedirect(router: any) {
  const { data } = await supabase.auth.getUser();
  const email = data?.user?.email;

  if (!email || email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    router.push("/admin/login");
    return false;
  }
  return true;
}