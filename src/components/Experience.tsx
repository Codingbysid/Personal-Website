import React from 'react';
import { Calendar, MapPin, Building, Award, GraduationCap, Code, Database } from 'lucide-react';

const Experience = () => {
  const academicProjects = [
    {
      id: 1,
      title: "Undergraduate Research Assistant",
      organization: "Michigan State University",
      location: "East Lansing, MI",
      period: "2023 - 2024",
      type: "Research Experience",
      description: "Conducted research in data science and machine learning under faculty supervision. Focused on developing innovative solutions for real-world problems using advanced computational methods.",
      achievements: [
        "Developed machine learning models for data analysis and prediction",
        "Collaborated with research team on experimental design and methodology",
        "Presented research findings at departmental seminars",
        "Contributed to academic papers and technical documentation",
        "Gained hands-on experience with cutting-edge research tools and techniques"
      ],
      technologies: ["Python", "Machine Learning", "Statistical Analysis", "Research Methods", "Data Visualization"]
    },
    {
      id: 2,
      title: "Undergraduate Research Assistant",
      organization: "Michigan State University",
      location: "East Lansing, MI",
      period: "2022 - 2023",
      type: "Research Experience",
      description: "Participated in computer science research projects focusing on algorithm development and software engineering. Worked on interdisciplinary projects combining multiple technical domains.",
      achievements: [
        "Implemented and optimized algorithms for computational problems",
        "Developed software solutions for research applications",
        "Conducted literature reviews and technical analysis",
        "Assisted in data collection and experimental procedures",
        "Enhanced programming skills through research-driven development"
      ],
      technologies: ["Java", "C++", "Python", "Algorithm Design", "Software Engineering", "Research Methods"]
    },
    {
      id: 3,
      title: "Hackathon Projects",
      organization: "Various Hackathons",
      location: "Michigan State University & Virtual",
      period: "2022 - 2024",
      type: "Competition Projects",
      description: "Participated in multiple hackathons and coding competitions, developing innovative solutions under time constraints. Created full-stack applications and data science projects.",
      achievements: [
        "Won awards for innovative project implementations",
        "Developed full-stack web applications in 24-48 hour timeframes",
        "Collaborated with diverse teams under pressure",
        "Demonstrated rapid prototyping and problem-solving skills",
        "Gained experience with various technologies and frameworks"
      ],
      technologies: ["React", "Node.js", "Python", "JavaScript", "HTML/CSS", "Git", "APIs"]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "Michigan State University",
      location: "East Lansing, MI",
      period: "August 2023 - Present",
      gpa: "3.9/4.0",
      achievements: [
        "Dean's List for multiple semesters",
        "Active member of Computer Science Club",
        "Participated in hackathons and coding competitions",
        "Completed advanced coursework in Data Science and Machine Learning",
        "Developed multiple data science projects with real-world applications"
      ],
      relevantCourses: [
        "Data Structures & Algorithms",
        "Machine Learning",
        "Database Systems",
        "Statistics for Computing",
        "Software Engineering",
        "Web Development",
        "Data Science Fundamentals",
        "Statistical Analysis"
      ]
    }
  ];

  const skills = [
    {
      category: "Programming",
      skills: ["Python", "JavaScript", "Java", "C++", "SQL", "HTML/CSS"]
    },
    {
      category: "Data Science",
      skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter"]
    },
    {
      category: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Docker", "Postman"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Projects & Education</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            My academic journey and key projects that demonstrate my skills in data science, 
            machine learning, and computer science
          </p>
        </div>

        {/* Research & Competition Experiences Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <Code className="text-blue-600" size={24} />
            Research & Competition Experiences
          </h3>
          
          <div className="space-y-8">
            {academicProjects.map((project, index) => (
              <div key={project.id} className="relative">
                {/* Timeline Line */}
                {index !== academicProjects.length - 1 && (
                  <div className="absolute left-6 top-16 w-0.5 h-full bg-blue-200"></div>
                )}
                
                <div className="flex gap-6">
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <Database className="text-white" size={20} />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-1">{project.title}</h4>
                        <div className="flex items-center gap-4 text-gray-600 mb-2">
                          <span className="flex items-center gap-1">
                            <Building size={16} />
                            {project.organization}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={16} />
                            {project.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col lg:items-end">
                        <span className="flex items-center gap-1 text-blue-600 font-semibold">
                          <Calendar size={16} />
                          {project.period}
                        </span>
                        <span className="text-sm text-gray-500 mt-1">{project.type}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                    
                    <div className="mb-4">
                      <h5 className="font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <Award size={16} />
                        Key Achievements:
                      </h5>
                      <ul className="list-disc list-inside space-y-1 text-gray-600">
                        {project.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-2">Technologies:</h5>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <GraduationCap className="text-blue-600" size={24} />
            Education
          </h3>
          
          {education.map((edu, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">{edu.degree}</h4>
                  <div className="flex items-center gap-4 text-gray-600 mb-2">
                    <span className="flex items-center gap-1">
                      <Building size={16} />
                      {edu.school}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={16} />
                      {edu.location}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col lg:items-end">
                  <span className="flex items-center gap-1 text-blue-600 font-semibold">
                    <Calendar size={16} />
                    {edu.period}
                  </span>
                  <span className="text-sm text-gray-500 mt-1">GPA: {edu.gpa}</span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2 flex items-center gap-1">
                    <Award size={16} />
                    Achievements:
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Relevant Coursework:</h5>
                  <div className="flex flex-wrap gap-2">
                    {edu.relevantCourses.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Technical Skills Summary</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((category, index) => (
              <div key={index} className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;