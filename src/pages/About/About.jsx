import HeroImg from "@/assets/images/hero.jpg";

export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32  text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            Full Stack Software Developer
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block"
                  alt="payments illustration"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4">
              <p className="text-white">
                I’m Ansh Maurya, a Full Stack Software Developer specializing in building scalable and performance-oriented
                applications using Flutter (Dart) for cross-platform development and Supabase as a modern backend solution.
                Currently, I am developing an EV charging application designed to deliver a seamless experience for users by
                enabling real-time station discovery, booking management, secure authentication, and live data synchronization.
                By leveraging Flutter’s expressive UI capabilities and Supabase’s PostgreSQL database, authentication, and real-time
                features, I focus on building responsive, reliable, and production-ready applications optimized for both Android and
                iOS platforms.
              </p>
              <p className="text-white">
                In today’s fast-evolving digital ecosystem, I emphasize cloud-native architecture, API-driven design, and real-time
                data processing to ensure scalability and maintainability. My development approach integrates clean architecture
                principles, secure backend communication, and efficient state management to create robust, enterprise-ready solutions.
                 As the electric mobility sector continues to expand, I am committed to delivering smart, data-driven applications that
                support sustainable transportation infrastructure while aligning with modern technological standards expected by
                forward-thinking companies.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-gray-300 pl-4">
                  <p className="text-white">
                    I’m a continuous learner and innovation-driven Full Stack Software Developer focused on building scalable, real-world solutions using Flutter, Dart, and Supabase. Currently working on an EV charging application, I aim to contribute to the evolving smart mobility ecosystem by creating reliable, user-centric, and future-ready applications that align with modern technological standards and sustainable innovation.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      Ansh Maurya | Full Stack Software Developer
                    </cite>
                    <div className="flex items-center gap-2">
                      
                      <span className="text-white">Leaport Tech LLP, Navi Mumbai, India</span>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
