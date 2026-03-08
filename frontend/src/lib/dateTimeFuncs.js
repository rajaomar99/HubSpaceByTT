export const convertTo12Hour = (time24) => {
  // Convert 24h time to 12h display with AM/PM.
  let [hours, minutes] = time24.split(":").map(Number);
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes.toString().padStart(2, "0")} ${ampm}`;
};

export const formatDateFunc = (date) => {
  // Format a date string into MM/DD/YYYY.
  const dateObj = new Date(date);
  const formattedDate = `${String(dateObj.getMonth() + 1).padStart(
    2,
    "0"
  )}/${String(dateObj.getDate()).padStart(2, "0")}/${dateObj.getFullYear()}`;

  return formattedDate;
}
