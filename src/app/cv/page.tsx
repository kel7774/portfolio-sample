export default function CV() {
  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-cabinet font-bold mb-4 text-center">
          Curriculum <span className="text-frog-green">Vitae</span>
        </h1>
        <p className="text-center text-frog-green font-geist mb-12">
          landry.kel@gmail.com | Louisiana, USA
        </p>

        {/* Certifications Section - Highlighted */}
        <section className="mb-12 p-8 rounded-2xl bg-gradient-to-r from-frog-green/20 to-sage-light/30 border-2 border-frog-green">
          <h2 className="text-2xl font-cabinet font-bold mb-6 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            Certifications
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl transition-theme" style={{ backgroundColor: 'var(--card-bg)' }}>
              <h3 className="text-xl font-cabinet font-bold text-frog-green mb-2">
                Certified Scrum Master (CSM)
              </h3>
              <p className="font-geist text-sm">Scrum Alliance</p>
              <p className="font-geist text-sm opacity-70">Active Certification</p>
            </div>
            <div className="p-6 rounded-xl transition-theme" style={{ backgroundColor: 'var(--card-bg)' }}>
              <h3 className="text-xl font-cabinet font-bold text-frog-green mb-2">
                Project Management Professional (PMP)
              </h3>
              <p className="font-geist text-sm">Project Management Institute</p>
              <p className="font-geist text-sm opacity-70">Active Certification</p>
            </div>
          </div>
        </section>

        {/* Professional Summary */}
        <section className="mb-12">
          <h2 className="text-2xl font-cabinet font-bold mb-4 pb-2 border-b-2 border-frog-green">
            Professional Summary
          </h2>
          <p className="font-geist leading-relaxed">
            Results-driven Project Manager and Scrum Master with extensive experience leading 
            cross-functional teams through complex projects. Proven track record of delivering 
            projects on time and within budget while maintaining high team morale and stakeholder 
            satisfaction. Expert in Agile methodologies, risk management, and process improvement.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-12">
          <h2 className="text-2xl font-cabinet font-bold mb-6 pb-2 border-b-2 border-frog-green">
            Work Experience
          </h2>

          <div className="space-y-8">
            {/* Job 1 */}
            <div className="relative pl-6 border-l-2 border-frog-green">
              <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-frog-green"></div>
              <h3 className="text-xl font-cabinet font-bold">Senior Project Manager</h3>
              <p className="text-frog-green font-geist font-medium">Tech Solutions Inc.</p>
              <p className="text-sm font-geist opacity-70 mb-3">January 2022 - Present</p>
              <ul className="list-disc list-inside space-y-2 font-geist">
                <li>Lead multiple concurrent projects with budgets exceeding $2M</li>
                <li>Manage cross-functional teams of 15+ members across different time zones</li>
                <li>Implement Agile/Scrum practices resulting in 30% improvement in delivery time</li>
                <li>Facilitate daily standups, sprint planning, and retrospectives</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="relative pl-6 border-l-2 border-frog-green">
              <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-frog-green"></div>
              <h3 className="text-xl font-cabinet font-bold">Scrum Master</h3>
              <p className="text-frog-green font-geist font-medium">Digital Innovations LLC</p>
              <p className="text-sm font-geist opacity-70 mb-3">March 2019 - December 2021</p>
              <ul className="list-disc list-inside space-y-2 font-geist">
                <li>Coached three development teams in Scrum framework adoption</li>
                <li>Reduced sprint cycle time by 25% through process optimization</li>
                <li>Facilitated communication between product owners and development teams</li>
                <li>Mentored junior team members on Agile best practices</li>
              </ul>
            </div>

            {/* Job 3 */}
            <div className="relative pl-6 border-l-2 border-frog-green">
              <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-frog-green"></div>
              <h3 className="text-xl font-cabinet font-bold">Project Coordinator</h3>
              <p className="text-frog-green font-geist font-medium">StartUp Ventures</p>
              <p className="text-sm font-geist opacity-70 mb-3">June 2016 - February 2019</p>
              <ul className="list-disc list-inside space-y-2 font-geist">
                <li>Coordinated project schedules and resource allocation</li>
                <li>Maintained project documentation and status reports</li>
                <li>Assisted in budget tracking and vendor management</li>
                <li>Organized team meetings and stakeholder presentations</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-2xl font-cabinet font-bold mb-6 pb-2 border-b-2 border-frog-green">
            Education
          </h2>
          <div className="relative pl-6 border-l-2 border-sage-dark">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-sage-dark"></div>
            <h3 className="text-xl font-cabinet font-bold">Bachelor of Science in Business Administration</h3>
            <p className="text-frog-green font-geist font-medium">Louisiana State University</p>
            <p className="text-sm font-geist opacity-70">Graduated 2016</p>
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-2xl font-cabinet font-bold mb-6 pb-2 border-b-2 border-frog-green">
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              'Agile/Scrum',
              'Project Planning',
              'Risk Management',
              'Stakeholder Management',
              'Jira',
              'Confluence',
              'Microsoft Project',
              'Team Leadership',
              'Budget Management',
              'Process Improvement',
              'Communication',
              'Problem Solving'
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full font-geist text-sm bg-frog-green/10 border border-frog-green/30 hover:bg-frog-green hover:text-black-forest transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
