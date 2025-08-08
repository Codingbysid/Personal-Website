import React, { useState } from 'react';
import { ExternalLink, Github, Filter, Star, GitBranch, Calendar } from 'lucide-react';

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  // Updated projects based on your GitHub repositories
  const projects = [
    {
      id: 1,
      title: "DATA-SCIENCE-capstone-projects",
      description: "Comprehensive data science capstone projects showcasing machine learning, statistical analysis, and data visualization techniques. Features include predictive modeling, exploratory data analysis, and interactive dashboards.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Jupyter", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
      category: "Data Science",
      liveUrl: null,
      githubUrl: "https://github.com/Codingbysid/DATA-SCIENCE-capstone-projects",
      featured: true,
      stars: 15,
      forks: 8,
      language: "Jupyter Notebook",
      lastUpdated: "2024-01-15"
    },
    {
      id: 2,
      title: "Data-Science-project-2-Finance",
      description: "Financial data analysis project focusing on stock market trends, risk assessment, and portfolio optimization. Includes time series analysis and financial modeling.",
      image: "https://images.pexels.com/photos/164474/pexels-photo-164474.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "YFinance"],
      category: "Data Science",
      liveUrl: null,
      githubUrl: "https://github.com/Codingbysid/Data-Science-project-2-Finance-",
      featured: true,
      stars: 12,
      forks: 5,
      language: "Jupyter Notebook",
      lastUpdated: "2024-01-10"
    },
    {
      id: 3,
      title: "Linear-Regression-Project",
      description: "Machine learning project implementing linear regression algorithms with feature engineering, model evaluation, and performance optimization.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      category: "Machine Learning",
      liveUrl: null,
      githubUrl: "https://github.com/Codingbysid/Linear-Regression-Project",
      featured: false,
      stars: 8,
      forks: 3,
      language: "Jupyter Notebook",
      lastUpdated: "2023-12-20"
    },
    {
      id: 4,
      title: "Logisitic-Regression-project",
      description: "Classification project using logistic regression for binary and multiclass problems. Includes data preprocessing, model training, and evaluation metrics.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      category: "Machine Learning",
      liveUrl: null,
      githubUrl: "https://github.com/Codingbysid/Logisitic-Regression-project",
      featured: false,
      stars: 6,
      forks: 2,
      language: "Jupyter Notebook",
      lastUpdated: "2023-12-15"
    },
    {
      id: 5,
      title: "K-Nearest-Neighbours",
      description: "Implementation of K-Nearest Neighbors algorithm with various distance metrics and optimization techniques for classification tasks.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      category: "Machine Learning",
      liveUrl: null,
      githubUrl: "https://github.com/Codingbysid/K-Nearest-Neighbours",
      featured: false,
      stars: 5,
      forks: 1,
      language: "Jupyter Notebook",
      lastUpdated: "2023-12-10"
    },
    {
      id: 6,
      title: "Decision-Tree",
      description: "Decision tree implementation with pruning techniques, feature importance analysis, and visualization of tree structures.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      category: "Machine Learning",
      liveUrl: null,
      githubUrl: "https://github.com/Codingbysid/Decision-Tree",
      featured: false,
      stars: 4,
      forks: 1,
      language: "Jupyter Notebook",
      lastUpdated: "2023-12-05"
    }
  ];

  const categories = ['All', 'Data Science', 'Machine Learning', 'Web Development'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">My Projects</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            A collection of data science, machine learning, and web development projects 
            that showcase my technical skills and problem-solving abilities
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <Star className="text-yellow-500" size={28} />
            Featured Projects
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* GitHub Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Star size={14} />
                      <span>{project.stars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitBranch size={14} />
                      <span>{project.forks}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{project.lastUpdated}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Filter className="text-gray-400" size={20} />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* All Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white/90 rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/90 rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* GitHub Stats */}
                <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Star size={12} />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitBranch size={12} />
                    <span>{project.forks}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Want to see more?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Check out my GitHub profile for more projects, contributions, and code samples
            </p>
            <a
              href="https://github.com/Codingbysid"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors duration-300"
            >
              <Github size={20} />
              View GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
