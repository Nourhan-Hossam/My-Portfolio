"use client";

import React, { useState } from "react";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const data = new FormData(form);
    const response = await fetch("https://formspree.io/f/mvgwojvy", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setStatus("SUCCESS");
      form.reset();
    } else {
      setStatus("ERROR");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 flex flex-col items-center relative z-10"
    >
      <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-10">
        Contact Me
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-full max-w-[500px]"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="p-3 rounded-lg border border-gray-700 bg-gray-900 text-white relative z-10"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="p-3 rounded-lg border border-gray-700 bg-gray-900 text-white relative z-10"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows={5}
          className="p-3 rounded-lg border border-gray-700 bg-gray-900 text-white relative z-10"
          required
        ></textarea>

        <button
          type="submit"
          className="py-3 px-6 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold hover:opacity-90 transition cursor-pointer relative z-10"
        >
          Send Message
        </button>
      </form>

      {status === "SUCCESS" && (
        <p className="mt-5 text-green-400 font-semibold">
           رسالتك وصلت بنجاح! هتواصل معاك قريب.
        </p>
      )}
      {status === "ERROR" && (
        <p className="mt-5 text-red-400 font-semibold">
          حصل خطأ.. حاول تاني.
        </p>
      )}
    </section>
  );
};

export default Contact;
