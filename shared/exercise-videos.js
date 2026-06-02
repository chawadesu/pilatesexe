// Video reference links for each exercise — YouTube search + Pilatesology.
// Builds search URLs for every exercise automatically (always resolves).
// Override individual entries below with specific direct video URLs as you find them.
// Exposes window.ExerciseVideos.get(id) → { youtube, pilatesology, directYoutube, directPilatesology }

(function() {
  /* ════════════════════════════════════════════════════
     OVERRIDE MAP — add direct URLs here as you collect them
     ════════════════════════════════════════════════════
     Format:
       "EXERCISE_ID": {
         youtube: "https://youtu.be/VIDEO_ID",         // direct video URL
         pilatesology: "https://pilatesology.com/...", // direct lesson URL
       }
     If absent, the search-URL fallback is used (always works, just less direct).
  */
  const VIDEO_OVERRIDES = {
    // ── Mat / Classical (40) ──
    // "M.01": { youtube: "https://youtu.be/VIDEO_ID", pilatesology: "https://pilatesology.com/..." },
    // "M.02": { ... },

    // ── Reformer / Classical (54) ──
    // "R.01": { ... },

    // ── STOTT Foundations (18) ──
    // "B.01": { ... },

    // ── STOTT Reformer (66) ──
    // "SR.01": { ... },

    // ── DEMO ENTRY (remove or replace with a real Pilates video you've vetted) ──
    // Once a real YouTube URL is added below, the encyclopedia row + modal hero
    // for that exercise will swap from SVG line-art to the actual video thumbnail.
    // Example format (commented out so the demo doesn't ship live):
    //
    // "M.01": {
    //   youtube: "https://youtu.be/dQw4w9WgXcQ",
    //   pilatesology: "https://pilatesology.com/lessons/the-hundred/",
    // },

  };

  /* ── YouTube helpers ──
     Extract video IDs from any common YouTube URL format and build thumbnail
     URLs. YouTube's i.ytimg.com thumbnail endpoint is publicly hot-link-able
     when paired with a link back to the source video (which we do).
  */

  // Matches: youtu.be/ID · youtube.com/watch?v=ID · /embed/ID · /shorts/ID · /v/ID
  function extractYouTubeId(url) {
    if (!url) return null;
    const m = String(url).match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return m ? m[1] : null;
  }

  // qualities: 'mq' 320x180 · 'hq' 480x360 (universal) · 'sd' 640x480 · 'max' 1280x720 (not always present)
  function youtubeThumbnail(videoId, quality) {
    const q = ({ mq: "mqdefault", hq: "hqdefault", sd: "sddefault", max: "maxresdefault" })[quality] || "hqdefault";
    return `https://i.ytimg.com/vi/${videoId}/${q}.jpg`;
  }

  function getYouTubeId(exerciseId) {
    const o = VIDEO_OVERRIDES[exerciseId];
    if (!o || !o.youtube) return null;
    return extractYouTubeId(o.youtube);
  }

  /* ── Helpers ── */

  // Map apparatus → search keyword that returns relevant Pilates videos
  function apparatusKeyword(app) {
    if (!app) return "pilates";
    const a = app.toLowerCase();
    if (a.includes("reformer")) return "reformer pilates";
    if (a.includes("chair"))    return "wunda chair pilates";
    if (a.includes("cadillac")) return "cadillac pilates";
    if (a.includes("magic"))    return "magic circle pilates";
    if (a.includes("foundations")) return "stott pilates basic principles";
    if (a.includes("mat"))      return "mat pilates";
    return "pilates";
  }

  // Clean an exercise name for search (remove markup, soft-hyphens, etc.)
  function cleanName(name) {
    return String(name)
      .replace(/\s*[·•]\s*/g, " ")  // strip middle-dots
      .replace(/\s+/g, " ")
      .trim();
  }

  function youtubeSearchURL(ex) {
    const q = encodeURIComponent(`${cleanName(ex.name)} ${apparatusKeyword(ex.apparatus)}`);
    return `https://www.youtube.com/results?search_query=${q}`;
  }

  function pilatesologySearchURL(ex) {
    // Pilatesology is a WordPress site — standard ?s= search works
    const q = encodeURIComponent(cleanName(ex.name));
    return `https://pilatesology.com/?s=${q}`;
  }

  function get(id) {
    const ex = window.PilatesAnatomy?.EXERCISES?.find(e => e.id === id);
    if (!ex) return null;
    const o = VIDEO_OVERRIDES[id] || {};
    return {
      youtube:      o.youtube     || youtubeSearchURL(ex),
      pilatesology: o.pilatesology || pilatesologySearchURL(ex),
      directYoutube:      !!o.youtube,
      directPilatesology: !!o.pilatesology,
    };
  }

  window.ExerciseVideos = {
    get,
    VIDEO_OVERRIDES,
    extractYouTubeId,
    youtubeThumbnail,
    getYouTubeId,
  };
})();
