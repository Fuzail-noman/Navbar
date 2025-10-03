import React, { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !subject || !message) {
      setError("Please fill in all fields before sending.");
      setStatus("");
      return;
    }

    
    setName("");
    setSubject("");
    setMessage("");

    
    setError("");

    
    setStatus("Send Message Successfully !!!");

    
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="w-full max-w-4xl p-6">
        <h2 className="text-3xl font-bold text-center mb-2">Get In Touch</h2>
        <div className="w-16 h-1 bg-white mx-auto mb-8"></div>

        <div className="grid md:grid-cols-3 gap-8">
      
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 bg-black border-b border-gray-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-2 bg-black border-b border-gray-500 focus:outline-none"
                />
              </div>
              <textarea
                placeholder="Write your message...."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2 bg-black border-b border-gray-500 focus:outline-none h-32 mb-4"
              />
              <button
                type="submit"
                className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition"
              >
                Send Message
              </button>
            </form>

            {error && (
              <p className="text-red-400 mt-4 font-semibold">{error}</p>
            )}
            {status && (
              <p className="text-green-400 mt-4 font-semibold">{status}</p>
            )}
          </div>

       
          <div className="border-l border-gray-700 pl-6">
            <p className="text-lg font-semibold mb-2">Email</p>
            <p className="mb-4">fuzailm431@gmail.com</p>

            <p className="text-lg font-semibold mb-2">Phone No</p>
            <p>+92 3102048422</p>
          </div>
        </div>
      </div>
    </div>
  );
}