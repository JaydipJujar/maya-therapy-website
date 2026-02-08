'use client'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "Do you take insurance?",
      answer: "Yes, I accept most major insurance providers. Please contact me to verify your specific plan."
    },
    {
      question: "What are your rates?",
      answer: "My standard session rate is $150 for 50 minutes. I also offer sliding scale options based on financial need."
    },
    {
      question: "Do you have any openings?",
      answer: "I typically have limited availability. Please reach out to discuss current openings."
    }
  ]

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 grid lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left - Image */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[450px]">
            <div className="absolute inset-0 bg-primary/10 rounded-t-full"></div>
            <img
              src="https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800&q=80"
              alt="Lavender"
              className="rounded-t-full w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>

        {/* Right - FAQs */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl lg:text-6xl font-normal mb-12 text-gray-900">
            FAQs
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-t border-gray-300 pt-6">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center text-left group"
                >
                  <h3 className="text-2xl lg:text-3xl font-normal text-gray-900 pr-4">{faq.question}</h3>
                  <span className="text-3xl text-gray-900 flex-shrink-0">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
                {openIndex === index && (
                  <p className="mt-4 text-gray-700 leading-relaxed pr-12">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}