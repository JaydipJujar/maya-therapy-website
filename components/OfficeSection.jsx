"use client";

import { MapPin, Clock, Laptop } from "lucide-react";

export default function OfficeSection() {
  return (
    <section id="office" className="py-24 bg-gradient-to-b from-slate-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-4">
            Our Office
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A calm, private space designed for healing and growth
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Office Images */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.pexels.com/photos/9335987/pexels-photo-9335987.jpeg"
                  alt="Office space 1"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHx0aGVyYXB5fGVufDB8fHxibHVlfDE3NzAzMDEyMzN8MA&ixlib=rb-4.1.0&q=85"
                  alt="Office space 2"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="w-full aspect-video rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1719467661211-230b90364f31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHx3ZWxsbmVzc3xlbnwwfHx8dGVhbHwxNzcwMzAxMjQ3fDA&ixlib=rb-4.1.0&q=85"
                alt="Office waiting area"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right: Office Details */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Location
                  </h3>
                  <p className="text-gray-600">
                    123th Street 45 W<br />
                    Santa Monica, CA 90401
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <Laptop className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Session Options
                  </h3>
                  <p className="text-gray-600">
                    Both in-person therapy and secure telehealth sessions available for clients located in California.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Office Environment
                  </h3>
                  <p className="text-gray-600">
                    A quiet, private space designed to feel calm and grounding, with natural light and a comfortable, uncluttered environment. Clients often share that the space itself helps them feel more at ease.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-teal-600 text-white p-8 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">
                Ready to Take the First Step?
              </h3>
              <p className="mb-6">
                Schedule a consultation to discuss how therapy can support your journey toward healing and growth.
              </p>
              <a
                href="#contact"
                className="inline-block px-8 py-3 bg-white text-teal-600 hover:bg-gray-100 transition-all duration-300 font-semibold"
              >
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
