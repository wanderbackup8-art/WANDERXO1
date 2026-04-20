import { supabase } from "../config/supabase.js";

/**
 * GET /api/hidden-trips
 * Returns array of hidden page paths — public, used by GroupTrip & route guard
 */
export const getHiddenTrips = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("hidden_trips")
      .select("page");

    if (error) throw error;

    // Return a flat array of page strings e.g. ["/konichiwaa-japan-15th-may"]
    res.json({ success: true, pages: data.map((r) => r.page) });
  } catch (err) {
    console.error("GET hidden-trips error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * POST /api/hidden-trips
 * Body: { page: "/konichiwaa-japan-15th-may" }
 * Protected by x-section-password header
 */
export const hideTrip = async (req, res) => {
  try {
    const { page } = req.body;
    if (!page) {
      return res.status(400).json({ success: false, message: "page is required" });
    }

    const { error } = await supabase
      .from("hidden_trips")
      .upsert({ page }, { onConflict: "page" });

    if (error) throw error;

    res.json({ success: true, message: `Trip at ${page} is now hidden` });
  } catch (err) {
    console.error("HIDE trip error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * DELETE /api/hidden-trips/:page
 * :page is URL-encoded, e.g. %2Fkonichiwaa-japan-15th-may
 * Protected by x-section-password header
 */
export const restoreTrip = async (req, res) => {
  try {
    const page = decodeURIComponent(req.params.page);

    const { error } = await supabase
      .from("hidden_trips")
      .delete()
      .eq("page", page);

    if (error) throw error;

    res.json({ success: true, message: `Trip at ${page} is now restored` });
  } catch (err) {
    console.error("RESTORE trip error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
