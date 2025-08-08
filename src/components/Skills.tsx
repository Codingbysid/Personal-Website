import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 95 },
        { name: "JavaScript", level: 80 },
        { name: "Java", level: 75 },
        { name: "C++", level: 70 },
        { name: "SQL", level: 85 },
        { name: "HTML/CSS", level: 80 }
      ]
    },
    {
      title: "Data Science & ML",
      skills: [
        { name: "Pandas", level: 90 },
        { name: "NumPy", level: 85 },
        { name: "Scikit-learn", level: 80 },
        { name: "Matplotlib", level: 85 },
        { name: "Seaborn", level: 80 },
        { name: "Jupyter", level: 95 }
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "React", level: 75 },
        { name: "Node.js", level: 70 },
        { name: "Git", level: 85 },
        { name: "REST APIs", level: 75 },
        { name: "TypeScript", level: 70 },
        { name: "Tailwind CSS", level: 75 }
      ]
    }
  ];

  const tools = [
    "VS Code", "Jupyter Notebook", "GitHub", "Postman", "Docker", 
    "Anaconda", "Google Colab", "Kaggle", "Tableau", "Power BI"
  ];

  const certifications = [
    {
      name: "Python for Data Science",
      issuer: "Coursera",
      year: "2024"
    },
    {
      name: "Machine Learning Fundamentals",
      issuer: "edX",
      year: "2023"
    },
    {
      name: "Statistical Analysis",
      issuer: "Michigan State University",
      year: "2023"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills in data science, machine learning, 
            and programming that I've developed through academic projects and personal exploration
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-blue-600 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools & Technologies */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Tools & Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200 hover:from-blue-100 hover:to-indigo-100 transition-colors duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Certifications & Courses</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 font-semibold">{cert.name}</div>
                <div className="text-gray-600 text-sm mt-1">{cert.issuer}</div>
                <div className="text-gray-500 text-xs mt-1">{cert.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub Stats */}
        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">GitHub Activity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">23</div>
              <div className="text-gray-600 text-sm">Repositories</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">6</div>
              <div className="text-gray-600 text-sm">Data Science Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">Python</div>
              <div className="text-gray-600 text-sm">Primary Language</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">Active</div>
              <div className="text-gray-600 text-sm">Contributor</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;