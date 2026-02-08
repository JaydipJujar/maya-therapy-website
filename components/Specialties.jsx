"use client";

export default function SpecialtiesSection() {
  const specialties = [
    {
      title: "Anxiety & Trauma Therapy",
      description: "Working with adults experiencing anxiety, panic, and the lasting effects of trauma. Using EMDR and evidence-based approaches to help you feel more regulated and safe in your daily life.",
      image: "https://images.unsplash.com/photo-1495653797063-114787b77b23?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwzfHx0aGVyYXB5fGVufDB8fHxibHVlfDE3NzAzMDEyMzN8MA&ixlib=rb-4.1.0&q=85",
    },
    {
      title: "Burnout & Stress Management",
      description: "Supporting professionals, entrepreneurs, and creatives dealing with exhaustion, perfectionism, and high internal pressure. Developing sustainable ways of living and working without constant overwhelm.",
      image: "https://images.unsplash.com/photo-1502325966718-85a90488dc29?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwxfHxtaW5kZnVsbmVzc3xlbnwwfHx8Ymx1ZXwxNzcwMzAxMjM5fDA&ixlib=rb-4.1.0&q=85",
    },
    {
      title: "EMDR & Mindfulness-Based Therapy",
      description: "Integrating EMDR, mindfulness practices, and body-oriented techniques to address both the emotional and physiological aspects of anxiety and trauma. Paced carefully with emphasis on safety and stabilization.",
      image: "https://images.unsplash.com/photo-1719467661211-230b90364f31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHx3ZWxsbmVzc3xlbnwwfHx8dGVhbHwxNzcwMzAxMjQ3fDA&ixlib=rb-4.1.0&q=85",
    },
  ];

  return (
    <section id="specialties" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-4">
            My Specialties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Evidence-based therapeutic approaches tailored to your unique needs
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Circular Image */}
              <div className="mb-6 flex justify-center">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-teal-100 group-hover:border-teal-200 transition-colors">
                  <img
                    src={specialty.image}
                    alt={specialty.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">
                {specialty.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-center">
                {specialty.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
