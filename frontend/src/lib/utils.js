export const getLanguageFlag = (language) => {
  if (!language) return "";
  const map = {
    English: "🇬🇧",
    Spanish: "🇪🇸",
    French: "🇫🇷",
    German: "🇩🇪",
    Chinese: "🇨🇳",
    Japanese: "🇯🇵",
    Korean: "🇰🇷",
    Russian: "🇷🇺",
    Arabic: "🇸🇦",
    Portuguese: "🇵🇹",
    Hindi: "🇮🇳",
    Bengali: "🇧🇩",
  };
  return map[language] || "🏳️";
};
export const capitalize = (str) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};
