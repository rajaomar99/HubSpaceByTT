import React, { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios.js";
import { useNavigate } from "react-router-dom";
import { convertTo12Hour, formatDateFunc } from "../lib/dateTimeFuncs.js";

const AdminDashboard = () => {
  const [startDate, setstartDate] = useState(
    new Date().toISOString().slice(0, 10)
  ); // YYYY-MM-DD default to today
  const [bookings, setBookings] = useState([]);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [changingPassword, setchangingPassword] = useState(false);
  const nav = useNavigate();
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const ensureSession = async () => {
      try {
        // Confirm session before loading protected data.
        await axiosInstance.get("/admin/session");
        fetchBookings(startDate);
      } catch (err) {
        nav("/admin");
      } finally {
        setCheckingSession(false);
      }
    };
    ensureSession();
  }, [startDate]);

  const fetchBookings = async (d) => {
    try {
      const res = await axiosInstance.get(`/admin/bookings?startDate=${d}`);
      setBookings(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to fetch bookings");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    try {
      await axiosInstance.delete(`/admin/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      alert("Deleted");
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  const logout = () => {
    if (!window.confirm("Logout?")) return;
    axiosInstance
      .post("/admin/logout")
      .catch(() => {})
      .finally(() => nav("/admin"));
  };

  const changePassword = async () => {
    if (!currentPassword || !newPassword) return alert("Fill both fields");
    if (!window.confirm("Change password?")) return;

    try {
      setchangingPassword(true);
      await axiosInstance.post(
        "/admin/change-password",
        { currentPassword, newPassword }
      );
      alert("Password changed. Please log in again.");
      await axiosInstance.post("/admin/logout").catch(() => {});
      nav("/admin");
    } catch (err) {
      alert(err.response?.data?.message || "Password change failed");
    } finally {
      setchangingPassword(false);
    }
  };

  // Avoid flashing the dashboard before auth is checked.
  if (checkingSession) return null;

  return (
    <div className="py-10 px-4 max-w-[85vw] mx-auto min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-4xl font-bold text-gray-800">Admin Dashboard</h2>
        <div className="flex gap-3">
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Change Password */}
      <section className="my-10">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">
          Change Password
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="password"
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="px-3 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="px-3 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={changePassword}
            className="px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-medium transition cursor-pointer"
          >
            {changingPassword ? "Changing..." : "Change"}
          </button>
        </div>
      </section>

      {/* Date Picker */}
      <section className="mt-4">
        <label className="text-gray-700 font-medium">
          Select Start Date:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setstartDate(e.target.value)}
            className="ml-2 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </label>
      </section>

      {/* Bookings Table */}
      <section className="mt-4">
        <div className="text-[17px] text-gray-700">
          Total Bookings: {bookings.length}
        </div>
        <div className="overflow-x-auto mt-2">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-2 px-3 text-left">Name</th>
                <th className="py-2 px-3 text-left">Email</th>
                <th className="py-2 px-3 text-left">Phone</th>
                <th className="py-2 px-3 text-left">Branch</th>
                <th className="py-2 px-3 text-left">Room</th>
                <th className="py-2 px-3 text-left">End Date</th>
                <th className="py-2 px-3 text-left">Time</th>
                <th className="py-2 px-3 text-left">Booked At</th>
                <th className="py-2 px-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b._id}
                  className="border-t hover:bg-gray-50 text-gray-700"
                >
                  <td className="py-2 px-3">{b.fullName}</td>
                  <td className="py-2 px-3">{b.email}</td>
                  <td className="py-2 px-3">{b.phone || "-"}</td>
                  <td className="py-2 px-3">{b.branch}</td>
                  <td className="py-2 px-3">{b.roomType}</td>
                  <td className="py-2 px-3">{formatDateFunc(b.endDate)}</td>
                  <td className="py-2 px-3">
                    {convertTo12Hour(b.startTime)} -{" "}
                    {convertTo12Hour(b.endTime)}
                  </td>
                  <td className="py-2 px-3">
                    {new Date(b.createdAt).toLocaleString()}
                  </td>
                  <td className="py-2 px-3">
                    <button
                      onClick={() => handleDelete(b._id)}
                      className="text-red-500 hover:text-red-600 font-medium cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center py-4 text-gray-500">
                    No bookings for this date
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
