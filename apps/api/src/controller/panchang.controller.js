import {
  getPanchangam,
  Observer,
} from "@ishubhamx/panchangam-js";

const formatTime = (date) => {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;

  return d.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatTransition = (item) => ({
  name: item?.name || "Unknown",
  startTime: formatTime(item?.startTime),
  endTime: formatTime(item?.endTime),
});

export const getPanchang = async (req, res) => {
  try {
    const {
      date,
      city,
      state,
      country,
      latitude,
      longitude,
      elevation = 0,
    } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date is required",
      });
    }

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Latitude and longitude are required",
      });
    }

    const parsedDate = new Date(`${date}T00:00:00`);

    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format",
      });
    }

    const observer = new Observer(
      Number(latitude),
      Number(longitude),
      Number(elevation)
    );

    const panchang = getPanchangam(
      parsedDate,
      observer,
      {
        timezoneOffset: 330,
      }
    );

    // Safeguard Rahu Kalam object structure
    const rahu = panchang.rahuKalam || {};
    const yama = panchang.yamagandaKalam || {};
    const guli = panchang.gulikaKalam || {};
    const abhijit = panchang.abhijitMuhurta || {};
    const brahma = panchang.brahmaMuhurta || {};
    const chogh = panchang.choghadiya || { day: [], night: [] };

    return res.status(200).json({
      success: true,
      message: "Panchang fetched successfully",
      date,
      location: {
        city: city || null,
        state: state || null,
        country: country?.trim() || null,
        latitude: Number(latitude),
        longitude: Number(longitude),
        timezone: "Asia/Kolkata",
        timezoneOffset: 330,
      },
      panchang: {
        // CALENDAR
        vara: panchang.vara || null,
        masa: panchang.masa || null,
        paksha: panchang.paksha || null,
        ritu: panchang.ritu || null,
        ayana: panchang.ayana || null,
        samvat: panchang.samvat || null,

        // TRANSITIONS (Tithi, Nakshatra, Yoga, Karana)
        tithi: Array.isArray(panchang.tithis) ? panchang.tithis.map(formatTransition) : [],
        nakshatra: Array.isArray(panchang.nakshatras) ? panchang.nakshatras.map(formatTransition) : [],
        yoga: Array.isArray(panchang.yogas) ? panchang.yogas.map(formatTransition) : [],
        karana: Array.isArray(panchang.karanas) ? panchang.karanas.map(formatTransition) : [],

        // SUN
        sunrise: formatTime(panchang.sunrise),
        sunset: formatTime(panchang.sunset),

        // MOON
        moonrise: formatTime(panchang.moonrise),
        moonset: formatTime(panchang.moonset),
        moonRashi: panchang.moonRashi || null,

        // SUN RASHI
        sunRashi: panchang.sunRashi || null,
        sunNakshatra: panchang.sunNakshatra || null,

        // RAHU (FIXED: panchang.rahuKalam.start)
        rahuKalam: {
          start: formatTime(rahu.start || panchang.rahuKalamStart),
          end: formatTime(rahu.end || panchang.rahuKalamEnd),
        },

        // YAMAGANDA
        yamagandaKalam: {
          start: formatTime(yama.start),
          end: formatTime(yama.end),
        },

        // GULIKA
        gulikaKalam: {
          start: formatTime(guli.start),
          end: formatTime(guli.end),
        },

        // MUHURAT
        abhijitMuhurta: {
          start: formatTime(abhijit.start),
          end: formatTime(abhijit.end),
        },

        brahmaMuhurta: {
          start: formatTime(brahma.start),
          end: formatTime(brahma.end),
        },

        // CHOGHADIYA (SAFE ARRAY MAPPING)
        choghadiya: {
          day: Array.isArray(chogh.day)
            ? chogh.day.map((item) => ({
                name: item.name,
                startTime: formatTime(item.startTime),
                endTime: formatTime(item.endTime),
                rating: item.rating,
              }))
            : [],

          night: Array.isArray(chogh.night)
            ? chogh.night.map((item) => ({
                name: item.name,
                startTime: formatTime(item.startTime),
                endTime: formatTime(item.endTime),
                rating: item.rating,
              }))
            : [],
        },

        // FESTIVALS & GRAHAN
        festivals: panchang.festivals || [],
        grahan: panchang.grahan || null,
      },
    });
  } catch (error) {
    console.error("Panchang error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching Panchang",
    });
  }
};