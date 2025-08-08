import React from 'react';
import { Code, Coffee, Lightbulb, Users, GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

const AboutPage = () => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Data Science & ML",
      description: "Specialized in machine learning algorithms and statistical analysis"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Problem Solver",
      description: "Turning complex data challenges into actionable insights"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaborative Learner",
      description: "Active in academic projects and open-source contributions"
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Continuous Growth",
      description: "Always exploring new technologies and methodologies"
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
        "Completed capstone projects in Data Science"
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Machine Learning",
        "Database Systems",
        "Software Engineering",
        "Statistics for Computing",
        "Web Development"
      ]
    }
  ];

  const skills = [
    {
      category: "Programming Languages",
      skills: ["Python", "JavaScript", "Java", "C++", "SQL"]
    },
    {
      category: "Data Science & ML",
      skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter"]
    },
    {
      category: "Web Technologies",
      skills: ["React", "Node.js", "HTML/CSS", "Git", "REST APIs"]
    },
    {
      category: "Tools & Platforms",
      skills: ["GitHub", "VS Code", "Jupyter Notebook", "Postman", "Docker"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">About Me</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Computer Science major at Michigan State University with a passion for data science, 
            machine learning, and building innovative solutions
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Personal Story */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">My Story</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="prose prose-lg text-gray-600">
                <p className="text-xl leading-relaxed">
                  I'm a Computer Science major at Michigan State University with a deep interest in 
                  data science and machine learning. My journey in technology began with a curiosity 
                  about how data can be transformed into meaningful insights.
                </p>
                
                <p className="leading-relaxed">
                  Through my academic projects and personal explorations, I've developed expertise in 
                  Python, machine learning algorithms, and data analysis. I enjoy working on projects 
                  that challenge me to think analytically and solve real-world problems using data-driven approaches.
                </p>

                <p className="leading-relaxed">
                  When I'm not coding or studying, you'll find me contributing to open-source projects, 
                  participating in hackathons, or exploring new technologies. I'm always eager to learn 
                  and grow, both academically and professionally.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  Data Science
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Machine Learning
                </span>
                <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                  Web Development
                </span>
                <span className="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                  Problem Solving
                </span>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <GraduationCap className="text-blue-600" size={28} />
            Education
          </h2>
          
          {education.map((edu, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                  <div className="flex items-center gap-4 text-gray-600 mb-2">
                    <span className="flex items-center gap-1">
                      <GraduationCap size={16} />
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
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-1">
                    <Award size={16} />
                    Achievements:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Relevant Coursework:</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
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

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((category, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center justify-between">
                      <span className="text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">23+</div>
              <div className="text-gray-600 text-sm">GitHub Repositories</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">6+</div>
              <div className="text-gray-600 text-sm">Data Science Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">8+</div>
              <div className="text-gray-600 text-sm">Programming Languages</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">100%</div>
              <div className="text-gray-600 text-sm">Project Completion</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
