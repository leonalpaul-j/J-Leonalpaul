import { supabase } from "@/integrations/supabase/client";

/**
 * Makes an API request through the secure server-side proxy.
 * The API key is stored securely in Lovable Cloud and never exposed to the browser.
 */
export async function apiRequest(
  url: string,
  options: { method?: string; body?: unknown; headers?: Record<string, string> } = {}
) {
  const { data, error } = await supabase.functions.invoke("api-proxy", {
    body: {
      url,
      method: options.method || "GET",
      body: options.body,
      headers: options.headers,
    },
  });

  if (error) throw error;
  return data;
}
