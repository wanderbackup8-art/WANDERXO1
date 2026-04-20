import { supabase } from "../config/supabase.js";
import { uploadImage } from "../utils/uploadImage.js";

export const createDestination = async (req, res) => {
  try {
    // ---------------- TEXT DATA ----------------
    const card = JSON.parse(req.body.card || "{}");
    const intro = JSON.parse(req.body.intro || "{}");
    const highlights = JSON.parse(req.body.highlights || "[]");
    const itinerary = JSON.parse(req.body.itinerary || "[]");
    const inclusions = JSON.parse(req.body.inclusions || "[]");
    const exclusions = JSON.parse(req.body.exclusions || "[]");
    const pricing_section = JSON.parse(req.body.pricing_section || "[]");
    const faqs = JSON.parse(req.body.faqs || "[]");
    const category = req.body.category || "group";

    // ---------------- FILES ----------------
    const thumbnailFile = req.files?.thumbnail?.[0];
    const galleryFiles = req.files?.gallery || [];

    if (!card.title || !thumbnailFile) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    // ---------------- UPLOAD THUMBNAIL ----------------
    const thumbnail_url = await uploadImage(
      thumbnailFile,
      "trip-thumbnails",
      card.slug
    );

    // ---------------- UPLOAD GALLERY ----------------
    const gallery_urls = [];
    for (const img of galleryFiles) {
      const url = await uploadImage(img, "trip-gallery", card.slug);
      gallery_urls.push(url);
    }

    /**
     * 🔒 IMAGE ORDER (VERY IMPORTANT)
     * 0 → intro image
     * 1..n → highlights images
     * after that → itinerary images
     */

    let cursor = 0;

    // ---------------- INTRO IMAGE(S) ----------------
    if (intro) {
      if (category === "bachelorette") {
        // Hero Overlay (DISABLED)
        /*
        if (intro.new_hero_overlay) {
          intro.hero_overlay_url = gallery_urls[cursor] || null;
          cursor++;
        }
        */
        delete intro.new_hero_overlay;

        // Moodboard
        if (intro.new_moodboard) {
          intro.moodboard_url = gallery_urls[cursor] || null;
          cursor++;
        }
        delete intro.new_moodboard;
      } else {
        // Default intro image for other categories
        if (intro.new_image) {
          intro.image_url = gallery_urls[cursor] || null;
          cursor++;
        }
        delete intro.new_image;
      }
    }

    // ---------------- HIGHLIGHTS (IMAGES ONLY) ----------------
    const mappedHighlights = highlights.map((h) => {
      let img = h.image_url || null;
      if (h.new_image) {
        img = gallery_urls[cursor] || null;
        cursor++;
      }
      delete h.new_image;
      return { image_url: img };
    });

    // ---------------- ITINERARY (TITLE + DESC + IMAGE) ----------------
    const mappedItinerary = itinerary.map((day) => {
      let img = day.image_url || null;
      if (day.new_image) {
        img = gallery_urls[cursor] || null;
        cursor++;
      }
      const mappedDay = {
        day: day.day,
        title: day.title,
        description: day.description,
        image_url: img,
      };
      delete day.new_image;
      return mappedDay;
    });

    // ---------------- INSERT INTO SUPABASE ----------------
    const { data, error } = await supabase
      .from("destinations")
      .insert([
        {
          title: card.title,
          travel_date: card.date,
          code: card.code,
          slug: card.slug,
          payment_link: card.payment_link,

          thumbnail_url,
          gallery_urls, // optional (debug / future use)

          intro,
          highlights: mappedHighlights,
          itinerary: mappedItinerary,

          pricing_section,
          inclusions,
          exclusions,
          faqs,
          category,

          status: "published",
        },
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("CREATE DEST ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


/**
 * GET ALL DESTINATIONS (Cards Page)
 */
export const getDestinations = async (req, res) => {
  try {
    const { category } = req.query;
    let query = supabase
      .from("destinations")
      .select("id,title,travel_date,code,slug,thumbnail_url,status,category")
      .eq("status", "published");

    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET SINGLE DESTINATION (Detail Page)
 */
export const getDestinationBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(404).json({
      message: "Destination not found",
    });
  }
};


// controllers/destinationController.js
export const deleteDestination = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ pehle destination fetch karo (images ke liye)
    const { data: destination, error: fetchError } = await supabase
      .from("destinations")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !destination) {
      return res.status(404).json({ message: "Destination not found" });
    }

    // 2️⃣ destination delete
    const { error } = await supabase
      .from("destinations")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.json({ message: "✅ Destination deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Delete failed" });
  }
};

export const updateDestinationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const { data, error } = await supabase
      .from("destinations")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update status" });
  }
};

export const updateDestination = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Fetch existing destination
    const { data: existing, error: fetchError } = await supabase
      .from("destinations")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !existing) {
      return res.status(404).json({ success: false, message: "Destination not found" });
    }

    // ---------------- TEXT DATA ----------------
    const card = JSON.parse(req.body.card || JSON.stringify({
      title: existing.title,
      location: existing.location,
      date: existing.travel_date,
      code: existing.code,
      slug: existing.slug,
      payment_link: existing.payment_link
    }));

    const intro = JSON.parse(req.body.intro || JSON.stringify(existing.intro));
    const highlights = JSON.parse(req.body.highlights || JSON.stringify(existing.highlights));
    const itinerary = JSON.parse(req.body.itinerary || JSON.stringify(existing.itinerary));
    const inclusions = JSON.parse(req.body.inclusions || JSON.stringify(existing.inclusions));
    const exclusions = JSON.parse(req.body.exclusions || JSON.stringify(existing.exclusions));
    const pricing_section = JSON.parse(req.body.pricing_section || JSON.stringify(existing.pricing_section));
    const faqs = JSON.parse(req.body.faqs || JSON.stringify(existing.faqs || []));
    const category = req.body.category || existing.category;

    // ---------------- FILES ----------------
    const thumbnailFile = req.files?.thumbnail?.[0];
    const galleryFiles = req.files?.gallery || [];

    // ---------------- UPDATE THUMBNAIL ----------------
    let thumbnail_url = existing.thumbnail_url;
    if (thumbnailFile) {
      thumbnail_url = await uploadImage(
        thumbnailFile,
        "trip-thumbnails",
        card.slug
      );
    }

    // ---------------- UPDATE GALLERY (SLOT-BASED) ----------------
    let cursor = 0;

    // 1️⃣ Intro Image(s)
    if (category === "bachelorette") {
      // Hero Overlay (DISABLED)
      /*
      if (intro.new_hero_overlay) {
        if (galleryFiles[cursor]) {
          intro.hero_overlay_url = await uploadImage(galleryFiles[cursor], "trip-gallery", card.slug);
          cursor++;
        }
      }
      */
      delete intro.new_hero_overlay;

      // Moodboard
      if (intro.new_moodboard) {
        if (galleryFiles[cursor]) {
          intro.moodboard_url = await uploadImage(galleryFiles[cursor], "trip-gallery", card.slug);
          cursor++;
        }
      }
      delete intro.new_moodboard;
    } else {
      // Standard intro image
      if (intro.new_image) {
        if (galleryFiles[cursor]) {
          intro.image_url = await uploadImage(galleryFiles[cursor], "trip-gallery", card.slug);
          cursor++;
        }
      }
      delete intro.new_image;
    }

    // 2️⃣ Highlights Images
    if (Array.isArray(highlights)) {
      for (let i = 0; i < highlights.length; i++) {
        if (highlights[i].new_image) {
          if (galleryFiles[cursor]) {
            highlights[i].image_url = await uploadImage(galleryFiles[cursor], "trip-gallery", card.slug);
            cursor++;
          }
        }
        delete highlights[i].new_image;
      }
    }

    // 3️⃣ Itinerary Images
    if (Array.isArray(itinerary)) {
      for (let i = 0; i < itinerary.length; i++) {
        if (itinerary[i].new_image) {
          if (galleryFiles[cursor]) {
            itinerary[i].image_url = await uploadImage(galleryFiles[cursor], "trip-gallery", card.slug);
            cursor++;
          }
        }
        delete itinerary[i].new_image;
      }
    }

    // ---------------- UPDATE IN SUPABASE ----------------
    const { data, error } = await supabase
      .from("destinations")
      .update({
        title: card.title,
        travel_date: card.date,
        code: card.code,
        slug: card.slug,
        payment_link: card.payment_link,

        thumbnail_url,
        intro,
        highlights,
        itinerary,

        pricing_section,
        inclusions,
        exclusions,
        faqs,
        category,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("UPDATE DEST ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
