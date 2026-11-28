
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Projects.css';
import ProjectModal from '../components/ProjectModal';
import spendrHomepage from '../assets/projects/spendr/login.png';
import abieraHomepage from '../assets/projects/abiera-acupuncture/homepage.png'
import clubConnectHomepage from '../assets/projects/club-connect/student-portal.png'
import spendrDemo from '../assets/projects/spendr/Spendr-demo.mp4';
import clubconnectAdminDemo from '../assets/projects/club-connect/ClubConnect_Admin-demo.mp4';
import clubconnectStudentDemo from '../assets/projects/club-connect/ClubConnect_Student-demo.mp4';
import usePageTitle from '../usePageTitle';

function Projects() {
    
    usePageTitle('My Projects | Mark Magno');

    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: 'Spendr',
            subtitle: 'Personal Expense Tracker',
            category: 'Full-Stack Development',
            description:
                'Spendr is a personal expense tracking web application designed to help users manage and monitor their finances. It allows users to record, edit, delete, search, and organize expenses by category, while providing spending summaries and visual insights into their financial activities. The application also integrates AI-powered spending forecasts to analyze expense records and generate insights that help users better understand their spending patterns and make more informed financial decisions.',
            thumbnail: spendrHomepage,
            technologies: [
                'React.js',
                'Node.js',
                'Express.js',
                'MongoDB',
                'Ollama AI',
                'OpenRouter AI'
            ],
            status: 'Deployed',
            deployedDate: 'October 30, 2026',
            video: spendrDemo,
            screenshots: [
                { title: 'Dashboard', image: null },
                { title: 'Transactions', image: null },
                { title: 'Reports', image: null }
            ],
            github: 'https://github.com/markaguilusmagno123/Spendr',
            demo: 'https://spendr-3b.vercel.app/'
        },
        {
            id: 2,
            title: 'ClubConnect',
            subtitle: 'Student Organization & Club Management System',
            category: 'Full-Stack Web Application Development',
            description:
                'ClubConnect is a MERN-based club management system consisting of two separate web applications: a Student Portal and an Admin Portal. The Student Portal allows students to explore available organizations, register for clubs, view announcements, participate in events, and interact with an AI-powered chat assistant. The Admin Portal provides management tools for creating and updating clubs, handling student registrations, publishing announcements, and organizing events. It also includes an application management workflow that allows administrators to review, approve, reject, or mark student registrations as pending.',
            thumbnail: clubConnectHomepage,
            technologies: [
                'MongoDB',
                'Express.js',
                'React.js',
                'Node.js',
                'Ollama AI',
                'OpenRouter AI'
            ],
            status: 'Deployed',
            deployedDate: 'October 30, 2026',
            video: {
                clubconnectAdminDemo,
                clubconnectStudentDemo,
            },
            screenshots: [
                { title: 'Student Portal Dashboard', image: null },
                { title: 'Club Directory', image: null },
                { title: 'Club Registration', image: null },
                { title: 'Club Announcements', image: null },
                { title: 'Club Events', image: null },
                { title: 'AI Chatbot', image: null },
                { title: 'Admin Dashboard', image: null },
                { title: 'Club Management', image: null },
                { title: 'Student Registration Management', image: null },
                { title: 'Event & Announcement Management', image: null }
            ],
            github: '',
            studentPortal: 'https://tcm-club-connect-student.vercel.app/',
            adminPortal: 'https://tcm-club-connect-admin.vercel.app/',
        },
        {
            id: 3,
            title: 'Abiera Acupuncture',
            subtitle: 'Acupuncture & Traditional Chinese Medicine Clinic Website',
            category: 'Business Website Development',
            description:
                "Abiera Acupuncture & Traditional Chinese Medicine Clinic is an ongoing website development project focused on creating an online presence for the clinic. The website is being designed with a clean, elegant, and responsive layout, featuring dedicated pages for the clinic's background, services, photo gallery, and contact information. Some sections currently contain placeholder content and design templates while the website's final details are still being discussed with the client. The project will be refined as the clinic's content, branding, and requirements are finalized.",
            thumbnail: abieraHomepage,
            technologies: [
                'HTML',
                'CSS',
                'JavaScript'
            ],
            status: 'In Progress',
            deployedDate: null,
            video: null,
            screenshots: [
                { title: 'Homepage', image: null },
                { title: 'About the Clinic', image: null },
                { title: 'Services', image: null },
                { title: 'Photo Gallery', image: null },
                { title: 'Contact Page', image: null }
            ],
            github: 'https://github.com/markaguilusmagno123/Preview-Website-for-Abiera-Acupuncture',
            demo: 'https://markaguilusmagno123.github.io/Preview-Website-for-Abiera-Acupuncture/'
        },
        
    ];

    return (
        <main className="projects-page">

            {/* SECTION 1: PAGE HEADING */}
            <section className="projects-hero">
                <div className="projects-container">

                    <p className="projects-eyebrow">
                        MY SELECTED WORK
                    </p>

                    <h1>
                        Projects I've <span>Built</span>
                    </h1>

                    <p className="projects-introduction">
                        A collection of academic, personal, and practical
                        development projects where I apply my knowledge
                        of web development, explore new technologies,
                        and turn ideas into functional digital solutions.
                    </p>

                </div>
            </section>


            {/* SECTION 2: FEATURED PROJECTS */}
            <section className="featured-projects">
                <div className="projects-container">

                    <div className="projects-section-heading">
                        <p className="projects-eyebrow">
                            FEATURED PROJECTS
                        </p>

                        <h2>
                            Things I've <span>Worked On</span>
                        </h2>

                        <p>
                            Explore some of my development projects
                            and the technologies behind them.
                        </p>
                    </div>


                    <div className="projects-grid">

                        {projects.map((project) => (

                            <div className="project-card" key={project.id}>

                                <div className="project-thumbnail">
                                    <img
                                        src={project.thumbnail}
                                        alt={project.title}
                                        className={project.id === 2 ? 'clubconnect-thumbnail' : ''}
                                    />
                                </div>

                                <div className="project-information">

                                    <p className="project-category">
                                        {project.category}
                                    </p>

                                    <h3>{project.title}</h3>

                                    <h4>{project.subtitle}</h4>

                                    <p className="project-description">
                                        {project.description}
                                    </p>

                                    <div className="project-tags">
                                        {project.technologies.map((tech) => (
                                            <span key={tech}>{tech}</span>
                                        ))}
                                    </div>

                                    <button
                                        className="project-view-button"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        View Project Details
                                        <span>→</span>
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>

            {/* DEVELOPMENT HIGHLIGHTS */}
            <section className="development-highlights-section">
                <div className="development-highlights-container">

                    <div className="development-highlights-heading">
                        <p className="section-eyebrow">
                            WHAT I BRING TO MY PROJECTS
                        </p>

                        <h2>
                            Development <span>Highlights</span>
                        </h2>

                        <p>
                            A closer look at the development practices and
                            capabilities I've explored through academic,
                            personal, and practical projects.
                        </p>
                    </div>

                    <div className="development-highlights-grid">

                        <div className="highlight-card">
                            <div className="highlight-icon">↔</div>
                            <h3>Responsive Web Design</h3>
                            <p>
                                Creating websites that adapt to different screen
                                sizes, from desktop computers to mobile devices.
                            </p>
                        </div>

                        <div className="highlight-card">
                            <div className="highlight-icon">▤</div>
                            <h3>Database & CRUD Operations</h3>
                            <p>
                                Building applications that create, retrieve,
                                update, and delete records using databases.
                            </p>
                        </div>

                        <div className="highlight-card">
                            <div className="highlight-icon">⌘</div>
                            <h3>API Integration</h3>
                            <p>
                                Connecting frontend interfaces with backend
                                services and exploring third-party API integrations.
                            </p>
                        </div>

                        <div className="highlight-card">
                            <div className="highlight-icon">✦</div>
                            <h3>AI-Assisted Development</h3>
                            <p>
                                Exploring AI integrations and language models
                                to introduce intelligent features into web applications.
                            </p>
                        </div>

                    </div>
                </div>

                {/* DEVELOPMENT HIGHLIGHTS CTA */}
                <div className="highlights-cta">
                    <p>Want to know what I can offer for your next project?</p>

                    <Link to="/services" className="highlights-cta-button">
                        Explore My Services <span>→</span>
                    </Link>
                </div>

            </section>


            {/* PROJECT MODAL */}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}

        </main>
    );
}

export default Projects;
