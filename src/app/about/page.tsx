import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-cabinet font-bold mb-12 text-center">
          About <span className="text-frog-green">Me</span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-frog-green">
              <Image
                src="/images/about-photo.jpg"
                alt="Kelli Landry"
                width={320}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="flex-grow space-y-6">
            <p className="text-lg font-geist leading-relaxed">
              Hi there! I&apos;m Kelli Landry, a passionate Project Manager and certified Scrum Master 
              with a deep love for bringing order to chaos and helping teams achieve their best work. 
              Born and raised in the heart of Louisiana, I bring that signature Cajun warmth and 
              resilience to everything I do. My journey in project management has been driven by 
              a genuine desire to connect people, streamline processes, and deliver exceptional results.
            </p>

            <p className="text-lg font-geist leading-relaxed">
              When I&apos;m not facilitating sprint planning or removing blockers for my team, you&apos;ll 
              find me exploring new corners of the world with my passport in hand. Travel has taught 
              me invaluable lessons about adaptability, communication across cultures, and the beauty 
              of diverse perspectives—skills that translate directly into my professional life. 
              I believe that the best project managers are lifelong learners, and every new destination 
              offers fresh insights.
            </p>

            <p className="text-lg font-geist leading-relaxed">
              My career goals center on leveraging agile methodologies to drive meaningful change 
              in organizations. I&apos;m committed to continuous improvement, both for myself and the 
              teams I support. Outside of work, my lap swimming sessions keep me grounded and focused, 
              while my dogs remind me daily of the importance of enthusiasm, loyalty, and taking 
              breaks to play. I&apos;m excited to connect with fellow professionals, collaborate on 
              challenging projects, and continue growing in this dynamic field.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
