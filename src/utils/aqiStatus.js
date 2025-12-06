export const getAQIStatus = (aqi) => {
  switch (aqi) {
    case 1: return { label: "Good", color: "#4CAF50" };
    case 2: return { label: "Fair", color: "#CDDC39" };
    case 3: return { label: "Moderate", color: "#FFC107" };
    case 4: return { label: "Poor", color: "#FF5722" };
    case 5: return { label: "Very Poor", color: "#B71C1C" };
    default: return { label: "Unknown", color: "#9E9E9E" };
  }
};
