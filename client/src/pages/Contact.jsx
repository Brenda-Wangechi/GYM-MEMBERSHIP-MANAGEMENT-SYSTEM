import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");
    
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };


  return (
    <div>

      {/* Header */}
      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-gray-900">
            Contact <span className="text-green-600">Us</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Have questions? Get in touch with our team and we will be happy
            to help.
          </p>

        </div>

      </section>



      {/* Contact Content */}
      <section className="bg-gray-50 py-16">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">


          {/* Contact Information */}
          <div>

            <h2 className="text-3xl font-bold text-gray-900">
              Get In Touch
            </h2>

            <p className="text-gray-600 mt-4">
              Visit our gym or contact us through the details below.
            </p>


            <div className="mt-8 space-y-6">


              <div className="flex items-center gap-4">

                <div className="bg-green-100 p-3 rounded-lg">
                  <MapPin className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Location
                  </h3>

                  <p className="text-gray-600">
                    Nairobi, Kenya
                  </p>
                </div>

              </div>



              <div className="flex items-center gap-4">

                <div className="bg-green-100 p-3 rounded-lg">
                  <Phone className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Phone
                  </h3>

                  <p className="text-gray-600">
                    +254 700 000 000
                  </p>
                </div>

              </div>



              <div className="flex items-center gap-4">

                <div className="bg-green-100 p-3 rounded-lg">
                  <Mail className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Email
                  </h3>

                  <p className="text-gray-600">
                    info@fitgym.com
                  </p>
                </div>

              </div>


            </div>

          </div>



          {/* Contact Form */}
          <div className="bg-white shadow-md rounded-xl p-8">

            <h2 className="text-2xl font-bold text-gray-900">
              Send Message
            </h2>


            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >


              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-600"
                required
              />


              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-600"
                required
              />


              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-600"
                required
              />


              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700 transition"
              >

                Send Message
                <Send size={18}/>

              </button>


            </form>

          </div>


        </div>

      </section>

    </div>
  );
};

export default Contact;