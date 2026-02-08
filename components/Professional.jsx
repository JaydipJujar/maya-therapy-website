'use client'
import { useState } from 'react'

export default function Professional() {
  const [openSection, setOpenSection] = useState(null)

  const sections = [
    { title: "Education", content: "Doctor of Psychology (PsyD), Pacific University" },
    { title: "Licensure", content: "Licensed Psychologist, Oregon #12345" },
    { title: "Certifications", content: "EMDR Certified, Trauma-Focused CBT" }
  ]

  return (
    <section className="py-20 lg:py-32 bg-light">
      <div className="max-w-4xl mx-auto px-8 lg:px-16">
        
        <h2 className="text-4xl lg:text-5xl font-normal text-center mb-16 text-[#6D7755]">
          My Professional Background
        </h2>
        
        <div className="space-y-4 mb-20">
          {sections.map((section, index) => (
            <div key={index} className="border-b-2 border-white-400 pb-4">
              <button
                onClick={() => setOpenSection(openSection === index ? null : index)}
                className="w-full flex justify-between items-center text-left py-4"
              >
                <h3 className="text-xl lg:text-2xl font-normal text-white-900">{section.title}</h3>
                <span className="text-2xl text-white-900">{openSection === index ? '−' : '+'}</span>
              </button>
              {openSection === index && (
                <p className="mt-2 text-white-700 leading-relaxed">{section.content}</p>
              )}
            </div>
          ))}
        </div>

        {/* Green CTA Box */}
        <div className="bg-[#6D7755] text-white text-center py-16 lg:py-20 px-8 lg:px-12">
          <h3 className="text-3xl lg:text-4xl font-normal mb-6">
            Get started today.
          </h3>
          <p className="text-lg mb-2 max-w-2xl mx-auto">
            Ready to take the first step towards a happier, healthier you?
          </p>
          <p className="text-lg max-w-2xl mx-auto">
            Contact me to book your first session. I look forward to starting this therapeutic journey with you.
          </p>
        </div>
      </div>
    </section>
  )
}