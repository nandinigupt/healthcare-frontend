"use client";
import { useState } from "react";
import Image from "next/image";

export default function SupportForm() {
  const [submitted, setSubmitted] = useState(false);

  // ✅ FORM STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  // ✅ SUBMIT HANDLER (BACKEND CONNECTED)
  const submitForm = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          role,
          message,
        }),
      });

      const data = await res.json();

      setSubmitted(true);
      alert(data.autoReply); // automation response
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT: FORM */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-2">
            Patient / Volunteer Support
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            Tell us how we can help you or how you would like to contribute.
          </p>

          {submitted ? (
            <p className="text-green-600 font-medium">
              ✅ Thank you! We’ll reach out shortly.
            </p>
          ) : (
            <form onSubmit={submitForm} className="space-y-4">

              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]"
              />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]"
              />

              <select
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]"
              >
                <option value="">I am a...</option>
                <option>Patient</option>
                <option>Volunteer</option>
              </select>

              <textarea
                rows="4"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your need or how you want to help"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]"
              />

              <button
                type="submit"
                className="w-full bg-[#0EA5A4] hover:bg-[#0c8f8e] transition text-white py-3 rounded-xl font-medium"
              >
                Submit Request
              </button>

            </form>
          )}
        </div>

        {/* RIGHT: ILLUSTRATION */}
        <div className="hidden md:flex justify-center">
          <div className="rounded-3xl p-6">
            <Image
              src="/health.png"
              alt="Healthcare Support Illustration"
              width={500}
              height={500}
              className="object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
