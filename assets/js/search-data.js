// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Selected research and applied AI projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Public repositories with ownership and collaboration details.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Academic and professional profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-skills",
          title: "skills",
          description: "Technical strengths and research capabilities.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/skills/";
          },
        },{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-cads-context-aware-detection-of-specialized-language",
          title: 'CADS - Context-Aware Detection of Specialized Language',
          description: "Ongoing REU NLP research mentorship on detecting context-dependent slang and specialized language.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cads/";
            },},{id: "projects-omnitom-benchmarking-theory-of-mind-in-llms",
          title: 'OmniToM - Benchmarking Theory of Mind in LLMs',
          description: "NeurIPS 2026 accepted paper, project page, and benchmark release for explicit belief-structure evaluation of Theory of Mind in LLMs.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-detect-deception-tracking-through-eye-cues-technology",
          title: 'DETECT - Deception Tracking Through Eye Cues Technology',
          description: "Faculty-advised real-time deception detection platform using gaze and facial behavior signals.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-bias-101-mitigating-bias-in-ucf-101",
          title: 'BIAS-101 - Mitigating Bias in UCF-101',
          description: "Dataset-level demographic bias auditing and rebalancing pipeline for action recognition.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-clear-comparative-learning-and-evaluation-of-ai-and-traditional-denoisers",
          title: 'CLEAR - Comparative Learning and Evaluation of AI and Traditional Denoisers',
          description: "Comparative denoising study on large-scale UCF-101 video data with CV quality metrics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-rate-my-peer-mern-stack-web-and-mobile-app",
          title: 'Rate My Peer (MERN Stack Web and Mobile App)',
          description: "Cross-platform peer-review platform built by an 8-member team with rapid delivery.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-contacts-manager-lamp-stack-web-app",
          title: 'Contacts Manager (LAMP Stack Web App)',
          description: "Team-built LAMP web application with accessibility focus and production deployment.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%41%64%61%6D.%42%61%77%61%74%6E%65%68@%75%63%66.%65%64%75", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=g0KSPv8AAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0008-8866-9329", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Adam-12-0", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/adam-bawatneh-221a61290", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/abawatneh120", "_blank");
        },
      },{
        id: 'social-huggingface_username',
        title: 'Huggingface_username',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
