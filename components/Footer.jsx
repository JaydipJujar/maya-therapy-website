"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Dr. Maya Reynolds, PsyD</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Licensed Clinical Psychologist specializing in anxiety, trauma, and burnout therapy for adults in Santa Monica, California.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-600 hover:text-teal-600 transition-colors text-sm">
                  About Dr. Reynolds
                </a>
              </li>
              <li>
                <a href="#specialties" className="text-gray-600 hover:text-teal-600 transition-colors text-sm">
                  Specialties
                </a>
              </li>
              <li>
                <a href="#office" className="text-gray-600 hover:text-teal-600 transition-colors text-sm">
                  Our Office
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-600 hover:text-teal-600 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-600">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-teal-600" />
                <span>123th Street 45 W<br />Santa Monica, CA 90401</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={18} className="flex-shrink-0 text-teal-600" />
                <span>(310) 555-0123</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={18} className="flex-shrink-0 text-teal-600" />
                <span>contact@drmayareynolds.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
