import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function ServicesList() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/services")
      .then((res) => setServices(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="px-4 py-6 md:px-10">
      <h2 className="text-2xl font-semibold mb-6">
        Home Services at Your Doorstep
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {services.map((s) => (
          <div
            key={s._id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center"
          >
            <img
              src={s.image || "https://via.placeholder.com/80"}
              alt={s.title}
              className="w-16 h-16 mx-auto object-contain mb-3"
            />

            <h3 className="text-sm font-medium mb-1">{s.title}</h3>

            <p className="text-xs text-gray-500 mb-3">
              Starting at ₹{s.price}
            </p>

            <Link
              to={`/services/${s._id}`}
              className="inline-block text-sm px-3 py-1 rounded-md bg-black text-white hover:bg-gray-800"
            >
              View
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
