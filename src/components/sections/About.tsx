import React from 'react';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from '@mui/icons-material/School';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import CakeOutlinedIcon from '@mui/icons-material/CakeOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import '@/assets/styles/About.scss';

interface HighlightStat {
  value: string;
  label: string;
}

const highlightStats: HighlightStat[] = [
  { value: '2.5+', label: 'Years Experience' },
  { value: '7+', label: 'Featured Projects' },
  { value: '6+', label: 'Business Domains' },
  { value: '3', label: 'Companies Worked At' },
];

const quickFacts = [
  {
    icon: <WorkOutlineIcon fontSize="small" />,
    label: 'Current Role',
    value: 'Full Stack Developer @ INFINIQ Viet Nam',
  },
  {
    icon: <SchoolIcon fontSize="small" />,
    label: 'Education',
    value: 'B.Sc. Software Engineering, FPT University',
  },
  {
    icon: <CakeOutlinedIcon fontSize="small" />,
    label: 'Birth Year',
    value: '2003',
  },
  {
    icon: <LocationOnIcon fontSize="small" />,
    label: 'Location',
    value: 'Thanh Liệt, Hà Nội',
  },
];

function About() {
  return (
    <section id="about" className="about-me-section">
      <div className="items-container">
        <h1>About Me</h1>

        <div className="about-me-grid">
          {/* Left column: Narrative bio */}
          <div className="about-me-bio">
            <p className="about-me-lead">
              I'm <strong>Nguyễn Mạnh Huy</strong>, a Full Stack Software Engineer with
              over <strong>2.5 years</strong> of hands-on experience building software
              across a wide range of domains — including{' '}
              <strong>Enterprise Software</strong>, <strong>SaaS</strong>,{' '}
              <strong>EdTech</strong>, <strong>Transportation</strong>,{' '}
              <strong>Cybersecurity</strong>, and <strong>AI-powered applications</strong>.
              Working in these different environments has shaped my ability to quickly
              adapt to new business requirements, collaborate across teams, and turn
              complex problems into reliable, production-ready systems.
            </p>
            <p>
              I focus on building end-to-end systems — from clean architecture backends
              with <strong>ASP.NET Core, C# &amp; Rust</strong> and modern frontends with{' '}
              <strong>React / Next.js</strong>, to high-concurrency data workflows with{' '}
              <strong>PostgreSQL &amp; Redis</strong>, and{' '}
              <strong>AI / RAG</strong> services ready for production. Beyond
              application code, I also take ownership of DevOps and system deployment —
              containerizing services with <strong>Docker &amp; Kubernetes</strong>,
              automating CI/CD pipelines via <strong>GitHub Actions</strong>, and
              setting up observability with{' '}
              <strong>Prometheus, Grafana &amp; Loki</strong> to keep systems reliable
              in production.
            </p>

            <div className="about-me-actions">
              <a
                href="/CV_NguyenManhHuy_FullStacks.pdf"
                target="_blank"
                rel="noreferrer"
                className="about-cv-btn"
              >
                <DescriptionOutlinedIcon fontSize="small" />
                <span>View My CV</span>
              </a>
              <a href="#contact" className="about-contact-btn">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right column: Quick info card + highlight stats */}
          <div className="about-me-side">
            <div className="about-facts-card">
              {quickFacts.map((fact) => (
                <div className="fact-item" key={fact.label}>
                  <div className="fact-icon">{fact.icon}</div>
                  <div className="fact-content">
                    <span className="fact-label">{fact.label}</span>
                    <span className="fact-value">{fact.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-stats-grid">
              {highlightStats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
