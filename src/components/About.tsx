import React from 'react';
import { Code, Coffee, Lightbulb, Users, Database, Brain } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Science",
      description: "Specialized in machine learning algorithms and statistical analysis"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Machine Learning",
      description: "Building predictive models and intelligent systems"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Academic Excellence",
      description: "Dean's List student with strong academic performance"
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Continuous Learner",
      description: "Always exploring new technologies and methodologies"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <div className="prose prose-lg text-gray-600">
              <p className="text-xl leading-relaxed">
                I'm a Computer Science major at Michigan State University with a deep passion for 
                data science and machine learning. My academic journey has been driven by a curiosity 
                about how data can be transformed into meaningful insights and predictive models.
              </p>
              
              <p className="leading-relaxed">
                Through my coursework and personal projects, I've developed expertise in Python, 
                statistical analysis, and machine learning algorithms. I enjoy working on projects 
                that challenge me to think analytically and solve real-world problems using 
                data-driven approaches.
              </p>

              <p className="leading-relaxed">
                When I'm not studying or coding, you'll find me contributing to open-source projects, 
                participating in hackathons, or exploring new technologies in the data science space. 
                I'm always eager to learn and grow, both academically and professionally.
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
                Python Development
              </span>
              <span className="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                Statistical Analysis
              </span>
            </div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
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

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
                          <div className="text-3xl font-bold text-blue-600">3.9</div>
            <div className="text-gray-600 text-sm">GPA</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">23+</div>
            <div className="text-gray-600 text-sm">GitHub Repositories</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">6+</div>
            <div className="text-gray-600 text-sm">Data Science Projects</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">100%</div>
            <div className="text-gray-600 text-sm">Project Completion</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;