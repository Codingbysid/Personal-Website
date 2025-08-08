# Siddharth Gupta - Personal Portfolio Website

A modern, responsive personal portfolio website showcasing Siddharth Gupta's skills in data science, machine learning, and computer science.

## 🚀 Features

### Multi-Page Architecture
- **Home Page**: Landing page with hero section and overview
- **About Page**: Detailed information about background, education, and skills
- **Projects Page**: Showcase of data science and machine learning projects
- **Contact Page**: Multiple ways to get in touch

### Enhanced UX/UI
- **React Router**: Smooth navigation between pages
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Animations**: Subtle hover effects and transitions
- **Professional Layout**: Clean, modern design with consistent branding

### Content Updates
- **Personalized Content**: Based on Siddharth's GitHub profile and background
- **Data Science Focus**: Emphasis on machine learning and statistical analysis
- **Academic Background**: Highlights MSU Computer Science major status
- **Project Showcase**: Real projects from GitHub repositories

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Ready for Netlify/Vercel

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Landing hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills showcase
│   ├── Projects.tsx    # Projects section
│   ├── Experience.tsx  # Experience timeline
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Site footer
├── pages/              # Page components
│   ├── Home.tsx        # Home page
│   ├── AboutPage.tsx   # About page
│   ├── ProjectsPage.tsx # Projects page
│   └── ContactPage.tsx # Contact page
└── App.tsx             # Main app with routing
```

## 🎯 Key Improvements Made

### 1. Multi-Page Navigation
- Implemented React Router for smooth page transitions
- Created dedicated pages for better content organization
- Added active state indicators in navigation

### 2. Content Personalization
- Updated all content to reflect Siddharth's background as a Computer Science major at MSU
- Focused on data science and machine learning expertise
- Integrated real projects from GitHub repositories

### 3. Enhanced Project Showcase
- Created dedicated Projects page with filtering capabilities
- Added GitHub statistics (stars, forks, last updated)
- Organized projects by category (Data Science, Machine Learning, Web Development)

### 4. Improved Contact Experience
- Added quick action buttons for resume download and GitHub access
- Enhanced contact form with better UX
- Added availability status and specific interest areas

### 5. Skills & Experience Updates
- Updated skills to reflect data science focus (Python, Pandas, Scikit-learn, etc.)
- Replaced professional experience with academic projects
- Added relevant coursework and achievements

### 6. Visual Enhancements
- Added GitHub stats and activity indicators
- Improved color scheme and typography
- Enhanced mobile responsiveness

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd project

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📱 Pages Overview

### Home Page (`/`)
- Hero section with personal introduction
- Quick stats and social links
- Call-to-action buttons

### About Page (`/about`)
- Personal story and background
- Education details (MSU Computer Science)
- Technical skills breakdown
- Academic achievements

### Projects Page (`/projects`)
- Featured projects showcase
- Filterable project grid
- GitHub integration
- Project statistics and technologies

### Contact Page (`/contact`)
- Quick action buttons
- Contact information
- Interactive contact form
- Availability status

## 🎨 Design Features

- **Modern Gradient Backgrounds**: Blue to indigo gradients for hero sections
- **Card-based Layout**: Clean, organized content presentation
- **Hover Effects**: Subtle animations for better interactivity
- **Responsive Grid**: Flexible layouts for all screen sizes
- **Consistent Typography**: Professional font hierarchy

## 📊 Content Highlights

### Skills Showcase
- **Programming Languages**: Python, JavaScript, Java, C++, SQL
- **Data Science & ML**: Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn
- **Web Development**: React, Node.js, Git, REST APIs, TypeScript

### Project Categories
- **Data Science**: Capstone projects, financial analysis
- **Machine Learning**: Algorithm implementations, predictive modeling
- **Web Development**: Full-stack applications

### Academic Background
- **Institution**: Michigan State University
- **Degree**: Bachelor of Science in Computer Science
- **GPA**: 3.8/4.0
- **Focus**: Data Science and Machine Learning

## 🔧 Customization

### Adding New Projects
1. Update the `projects` array in `ProjectsPage.tsx`
2. Add project details including GitHub URL, technologies, and description
3. Update project images and statistics

### Modifying Skills
1. Edit the `skillCategories` array in `Skills.tsx`
2. Update proficiency levels and skill names
3. Add new skill categories as needed

### Updating Personal Information
1. Modify content in respective page components
2. Update contact information in `ContactPage.tsx`
3. Change social media links in `Header.tsx` and `Footer.tsx`

## 🚀 Deployment

The project is ready for deployment on:
- **Netlify**: Connect GitHub repository for automatic deployments
- **Vercel**: Import project for instant deployment
- **GitHub Pages**: Build and deploy to GitHub Pages

## 📄 License

This project is for personal use and portfolio showcase.

## 👤 Contact

- **GitHub**: [Codingbysid](https://github.com/Codingbysid)
- **Email**: siddharth.gupta@example.com
- **Location**: East Lansing, MI

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
