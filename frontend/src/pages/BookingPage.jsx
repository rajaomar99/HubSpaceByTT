import { useState, useEffect, useMemo } from "react";
import DatePicker from "react-datepicker";
import { axiosInstance } from "../lib/axios.js";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-hot-toast";
import booking from "../assets/booking.jpg";

const BookingPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState("");
  const [roomType, setRoomType] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [bookingsForDate, setBookingsForDate] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const formatYMD = (d) => {
    // Format DatePicker date for API query params.
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const minutesToDate = (dateObj, minutes) => {
    // Convert minutes since midnight into a Date on the given day.
    const d = new Date(dateObj);
    d.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
    return d;
  };

  const parseDateTime = (dateStr, timeStr) => {
    // Combine YYYY-MM-DD and HH:mm into a JS Date.
    const [y, mo, da] = dateStr.split("-").map(Number);
    const [h, mi] = timeStr.split(":").map(Number);
    return new Date(y, mo - 1, da, h, mi, 0, 0);
  };

  const isTodaySelected = (selectedDate) => {
    if (!selectedDate) return false;
    const today = new Date();
    return (
      selectedDate.getFullYear() === today.getFullYear() &&
      selectedDate.getMonth() === today.getMonth() &&
      selectedDate.getDate() === today.getDate()
    );
  };

  const roundUpToNext30 = (now) => {
    // Round time up to the next 30-minute slot.
    const d = new Date(now);
    d.setSeconds(0, 0);
    const minutes = d.getMinutes();
    if (minutes === 0) return d;
    if (minutes > 0 && minutes <= 30) {
      d.setMinutes(30);
    } else {
      d.setHours(d.getHours() + 1);
      d.setMinutes(0);
    }
    return d;
  };

  const getMinTime = (selectedDate) => {
    // For today, prevent selecting past times.
    if (!selectedDate) return new Date(0);
    if (isTodaySelected(selectedDate)) {
      return roundUpToNext30(new Date());
    }
    const min = new Date(selectedDate);
    min.setHours(0, 0, 0, 0);
    return min;
  };

  const getMaxTime = (selectedDate) => {
    // Last selectable slot is 23:30.
    if (!selectedDate) return new Date(0);
    const max = new Date(selectedDate);
    max.setHours(23, 30, 0, 0);
    return max;
  };

  // Fetch bookings when date range / branch / roomType change.
  useEffect(() => {
    setStartTime(null);
    setEndTime(null);
    setBookingsForDate([]);

    if (!branch || !roomType || !startDate || !endDate) return;

    const fetchBookings = async () => {
      setLoadingBookings(true);
      try {
        const res = await axiosInstance.get(
          `/bookings/by-date?startDate=${formatYMD(
            startDate
          )}&endDate=${formatYMD(endDate)}&branch=${encodeURIComponent(
            branch
          )}&roomType=${encodeURIComponent(roomType)}`
        );
        setBookingsForDate(res.data || []);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
        toast.error("Failed to load booked slots. Try again.");
      } finally {
        setLoadingBookings(false);
      }
    };

    fetchBookings();
  }, [startDate, endDate, branch, roomType]);

  const buildAllSlotMinutes = () => {
    const slots = [];
    for (let m = 0; m <= 23 * 60 + 30; m += 30) slots.push(m);
    return slots;
  };

  // Memoize booking intervals as Date objects.
  const bookingIntervals = useMemo(
    () =>
      bookingsForDate.map((b) => ({
        start: parseDateTime(b.startDate, b.startTime),
        end: parseDateTime(b.endDate, b.endTime),
      })),
    [bookingsForDate]
  );

  // Normalize a time so its date part matches the selected day.
  const normalizeTimeToDate = (date, timeDate) => {
    if (!date || !timeDate) return null;
    const minutes = timeDate.getHours() * 60 + timeDate.getMinutes();
    return minutesToDate(date, minutes);
  };

  const getAvailableStartTimes = () => {
    // Remove slots that sit inside existing bookings.
    if (!startDate) return [];
    const all = buildAllSlotMinutes();

    const minD = getMinTime(startDate);
    const maxD = getMaxTime(startDate);
    const minMinutes = minD.getHours() * 60 + minD.getMinutes();
    const maxMinutes = maxD.getHours() * 60 + maxD.getMinutes();

    const availableMinutes = all.filter((m) => {
      if (m < minMinutes || m > maxMinutes) return false;
      const slotDateTime = minutesToDate(startDate, m);
      // allow slot only if it does NOT sit inside any booking interval
      return bookingIntervals.every(
        (bi) => !(slotDateTime >= bi.start && slotDateTime < bi.end)
      );
    });

    return availableMinutes.map((m) => minutesToDate(startDate, m));
  };

  const getAvailableEndTimes = (selectedStart) => {
    // Build valid end times based on bookings and date range.
    if (!selectedStart) return [];

    const startDateTime = new Date(selectedStart);
    const startMinutes =
      startDateTime.getHours() * 60 + startDateTime.getMinutes();
    const all = buildAllSlotMinutes();

    // End date's min/max times
    const minEndMinutes =
      getMinTime(endDate).getHours() * 60 + getMinTime(endDate).getMinutes();
    const maxEndMinutes =
      getMaxTime(endDate).getHours() * 60 + getMaxTime(endDate).getMinutes();

    // Case 1: Same-day booking
    if (
      startDate.getFullYear() === endDate.getFullYear() &&
      startDate.getMonth() === endDate.getMonth() &&
      startDate.getDate() === endDate.getDate()
    ) {
      const futureBookingStarts = bookingIntervals
        .map((b) => b.start)
        .filter((s) => s > startDateTime)
        .sort((a, b) => a - b);

      const upperBound =
        futureBookingStarts.length > 0 ? futureBookingStarts[0] : null;

      const availableMinutes = all.filter((m) => {
        const candidate = minutesToDate(endDate, m);
        if (candidate <= startDateTime) return false;
        if (m > maxEndMinutes) return false;
        if (upperBound && candidate > upperBound) return false;
        const overlaps = bookingIntervals.some(
          (bi) => startDateTime < bi.end && candidate > bi.start
        );
        return !overlaps;
      });

      return availableMinutes
        .filter((m) => m >= startMinutes + 30)
        .map((m) => minutesToDate(endDate, m));
    }

    // Case 2: Multi-day booking
    const availableMinutes = all.filter((m) => {
      const candidate = minutesToDate(endDate, m);
      if (m < minEndMinutes || m > maxEndMinutes) return false;
      // Only check bookings on the endDate
      return bookingIntervals.every(
        (bi) => !(candidate >= bi.start && candidate < bi.end)
      );
    });

    return availableMinutes.map((m) => minutesToDate(endDate, m));
  };

  const availableStartTimes = useMemo(
    () => (startDate && branch && roomType ? getAvailableStartTimes() : []),
    [startDate, branch, roomType, bookingIntervals]
  );

  const availableEndTimes = useMemo(
    () => (startTime ? getAvailableEndTimes(startTime) : []),
    [startTime, endDate, bookingIntervals]
  );

  // Submit handlers.
  const handleSubmitClick = (e) => {
    e.preventDefault();
    if (!branch || !roomType) {
      toast.error("Pick branch and room type first to check availability.");
      return;
    }
    if (!startTime || !endTime) {
      toast.error("Select start and end time before proceeding.");
      return;
    }
    if (!startDate || !endDate) {
      toast.error("Pick start date and end date for the booking.");
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmBooking = async () => {
    setShowConfirmModal(false);

    if (!startTime || !endTime || !startDate || !endDate) {
      toast.error("Please select both start/end dates and times.");
      return;
    }

    // Build absolute datetimes using date parts from startDate/endDate.
    const startDateTime = new Date(startDate);
    startDateTime.setHours(startTime.getHours(), startTime.getMinutes(), 0, 0);
    const endDateTime = new Date(endDate);
    endDateTime.setHours(endTime.getHours(), endTime.getMinutes(), 0, 0);

    if (startDateTime >= endDateTime) {
      toast.error("End date/time must be after start date/time.");
      return;
    }

    // Race-condition check: fetch fresh bookings for range.
    try {
      const res = await axiosInstance.get(
        `/bookings/by-date?startDate=${formatYMD(
          startDate
        )}&endDate=${formatYMD(endDate)}&branch=${encodeURIComponent(
          branch
        )}&roomType=${encodeURIComponent(roomType)}`
      );
      const fresh = (res.data || []).map((b) => ({
        start: parseDateTime(b.startDate, b.startTime),
        end: parseDateTime(b.endDate, b.endTime),
      }));

      const conflict = fresh.some(
        (b) => startDateTime < b.end && endDateTime > b.start
      );
      if (conflict) {
        toast.error(
          "Selected time conflicts with a newly made booking. Please choose another slot."
        );
        setBookingsForDate(res.data || []);
        return;
      }
    } catch (err) {
      console.warn("Could not refresh bookings before confirm:", err);
      // still attempt to create — server will reject if conflict
    }

    const payload = {
      fullName,
      email,
      phone,
      branch,
      roomType,
      startDate: formatYMD(startDate),
      endDate: formatYMD(endDate),
      startTime: startTime.toTimeString().split(" ")[0].slice(0, 5),
      endTime: endTime.toTimeString().split(" ")[0].slice(0, 5),
    };

    try {
      setSubmitting(true);
      await axiosInstance.post("/bookings", payload);
      toast.success("Booking Successful");

      // Reset form after successful booking.
      setFullName("");
      setEmail("");
      setPhone("");
      setBranch("");
      setRoomType("");
      setStartDate(new Date());
      setEndDate(new Date());
      setStartTime(null);
      setEndTime(null);
      setBookingsForDate([]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-4 py-10 w-[90vw] mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-5xl text-[#0D1E56] font-bold mb-2">Book a Room</h2>
        <p className="text-[#0D1E56] text-lg">
          Choose your desired time slot and location below.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <form onSubmit={handleSubmitClick} className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56]">
                Full Name
              </label>
              <input
                required
                type="text"
                className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] border-2 border-black"
                placeholder="e.g. John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56]">
                Email
              </label>
              <input
                required
                type="email"
                className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] border-2 border-black"
                placeholder="e.g. email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56]">
                Phone
              </label>
              <input
                required
                type="tel"
                className="input input-bordered w-full bg-white text-[#0D1E56] caret-[#0D1E56] border-2 border-black"
                placeholder="e.g. 03000000000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56]">
                Branch
              </label>
              <select
                className="select select-bordered w-full bg-white border-2 border-black text-[#0D1E56]"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              >
                <option value="" disabled>
                  Pick a branch
                </option>
                <option value="Gulberg">Gulberg</option>
                <option value="Johar Town">Johar Town</option>
              </select>
            </div>

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56]">
                Room Type
              </label>
              <select
                className="select select-bordered w-full bg-white border-2 border-black text-[#0D1E56]"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
              >
                <option value="" disabled>
                  Pick a room
                </option>
                <option value="meeting">Meeting Room</option>
                <option value="gaming">Gaming Room</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56] w-full">
                Start Date
              </label>
              <DatePicker
                selected={startDate}
                onChange={(d) => {
                  setStartDate(d);
                  if (endDate && d && endDate < d) setEndDate(d);
                  setStartTime(null);
                  setEndTime(null);
                }}
                minDate={new Date()}
                dateFormat="MM-dd-yyyy"
                className="input input-bordered w-full bg-white text-[#0D1E56] border-2 border-black"
              />
            </div>

            <div>
              <label className="label text-sm font-medium text-[#0D1E56] w-full mt-2">
                End Date
              </label>
              <DatePicker
                selected={endDate}
                onChange={(d) => {
                  setEndDate(d);
                  setStartTime(null);
                  setEndTime(null);
                }}
                minDate={startDate || new Date()}
                dateFormat="MM-dd-yyyy"
                className="input input-bordered w-full bg-white text-[#0D1E56] border-2 border-black"
              />
            </div>

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56] w-full">
                Start Time
              </label>
              <DatePicker
                selected={startTime}
                onChange={(t) => {
                  const norm = normalizeTimeToDate(startDate, t);
                  setStartTime(norm);
                  setEndTime(null);
                }}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={30}
                timeCaption="Start Time"
                dateFormat="hh:mm aa"
                minTime={getMinTime(startDate)}
                maxTime={getMaxTime(startDate)}
                includeTimes={branch && roomType ? availableStartTimes : []}
                placeholderText={
                  branch && roomType
                    ? loadingBookings
                      ? "Loading..."
                      : "Select start time"
                    : "Pick branch & room first"
                }
                className="input input-bordered w-full bg-white text-[#0D1E56] border-2 border-black"
              />
            </div>

            <div className="form-control w-full">
              <label className="label text-sm font-medium text-[#0D1E56] w-full">
                End Time
              </label>
              <DatePicker
                selected={endTime}
                onChange={(t) => {
                  const norm = normalizeTimeToDate(endDate, t);
                  setEndTime(norm);
                }}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={30}
                timeCaption="End Time"
                dateFormat="hh:mm aa"
                minTime={
                  startTime
                    ? startDate.getFullYear() === endDate.getFullYear() &&
                      startDate.getMonth() === endDate.getMonth() &&
                      startDate.getDate() === endDate.getDate()
                      ? minutesToDate(
                          endDate,
                          startTime.getHours() * 60 +
                            startTime.getMinutes() +
                            30
                        )
                      : getMinTime(endDate)
                    : getMinTime(endDate)
                }
                maxTime={getMaxTime(endDate)}
                includeTimes={availableEndTimes}
                placeholderText={
                  startTime
                    ? availableEndTimes.length
                      ? "Select end time"
                      : "No end times available"
                    : "Pick start time first"
                }
                className="input input-bordered w-full bg-white text-[#0D1E56] border-2 border-black"
              />
            </div>
          </div>

          <button
            disabled={submitting}
            className="text-xs sm:text-sm border-2 border-[#0D1E56] text-white bg-[#0D1E56] p-1.5 rounded-lg cursor-pointer hover:bg-[#13D37E] hover:text-white hover:border-[#13D37E] active:bg-[#13D37E] active:text-white active:border-[#13D37E] transition-all duration-200 ease-in w-full"
          >
            {submitting ? "Booking..." : "Book Now"}
          </button>
        </form>

        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src={booking}
            alt="Booking"
            className="w-full h-full object-cover object-left max-h-[500px]"
          />
        </div>
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-[#0D1E56] mb-4">
              Confirm Booking
            </h3>
            <p className="text-sm text-gray-700 mb-6">
              Are you sure you want to confirm your booking?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-lg cursor-pointer border border-gray-400 text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                className="px-4 py-2 rounded-lg cursor-pointer bg-[#0D1E56] text-white hover:bg-[#13D37E] transition"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingPage;
