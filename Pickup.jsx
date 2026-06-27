import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Unavbar from "./Unavbar";

function Pickup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    wasteType: "",
    quantity: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      alert("Please log in before submitting a pickup request.");
      return;
    }

    if (
      formData.name === "" ||
      formData.address === "" ||
      formData.wasteType === "" ||
      formData.quantity === "" ||
      formData.date === ""
    ) {
      alert("Please fill all details!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/pickups", {
        email: userEmail,
        name: formData.name,
        address: formData.address,
        wasteType: formData.wasteType,
        quantity: Number(formData.quantity),
        pickupDate: formData.date,
      });

      alert("Pickup Request Submitted!");
      setFormData({ name: "", address: "", wasteType: "", quantity: "", date: "" });
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Failed to submit pickup request.");
    }
  };

  const estimateCost = (quantity) => {
    const q = Number(quantity) || 0;
    // simple estimate: ₹50 per unit
    return q * 50;
  };

  return (
    <div className="min-h-screen bg-green-50 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-4xl grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold text-green-800 mb-4">Request Waste Pickup</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />

            <input
              type="text"
              name="address"
              placeholder="Pickup Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />

            <select
              name="wasteType"
              value={formData.wasteType}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border border-green-300 rounded-lg"
            >
              <option value="">Select Waste Type</option>
              <option>Plastic</option>
              <option>Organic</option>
              <option>E-Waste</option>
              <option>Other</option>
            </select>

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full mb-6 px-4 py-3 border border-green-300 rounded-lg"
            />

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
            >
              Request Pickup
            </button>
          </form>
        </div>

        <aside className="rounded-xl bg-emerald-50 p-6">
          <h3 className="text-xl font-semibold text-emerald-700">Pickup Summary</h3>
          <div className="mt-4 space-y-3 text-slate-700">
            <p>
              <span className="font-medium">Name:</span> {formData.name || "-"}
            </p>
            <p>
              <span className="font-medium">Address:</span> {formData.address || "-"}
            </p>
            <p>
              <span className="font-medium">Waste Type:</span> {formData.wasteType || "-"}
            </p>
            <p>
              <span className="font-medium">Quantity:</span> {formData.quantity || "-"}
            </p>
            <p>
              <span className="font-medium">Preferred Date:</span> {formData.date || "-"}
            </p>

            <div className="mt-4 p-4 rounded-lg bg-white shadow">
              <p className="text-sm text-slate-500">Estimated collection fee</p>
              <p className="text-2xl font-bold text-emerald-700">₹{estimateCost(formData.quantity)}</p>
            </div>

            <p className="text-xs text-slate-500 mt-2">Note: final charges may vary and are confirmed on pickup.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Pickup;