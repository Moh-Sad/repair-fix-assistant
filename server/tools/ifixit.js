import axios from "axios";

const BASE_URL = "https://www.ifixit.com/api/2.0";

export async function searchDevice(query) {
  const res = await axios.get(
    `${BASE_URL}/search/${encodeURIComponent(query)}?filter=device`
  );
  return res.data?.results || [];
}

export async function listGuides(deviceTitle) {
  const res = await axios.get(
    `${BASE_URL}/wikis/CATEGORY/${encodeURIComponent(deviceTitle)}`
  );
  return res.data || [];
}

export async function getGuide(guideId) {
  const res = await axios.get(`${BASE_URL}/guides/${guideId}`);
  return cleanupGuide(res.data);
}

function cleanupGuide(raw) {
  return {
    title: raw.title,
    steps: raw.steps.map((step, i) => ({
      step: i + 1,
      title: step.title,
      text: step.lines.map(l => l.text).join("\n"),
      images: step.media?.map(m => m.data?.standard) || [],
    })),
  };
}
