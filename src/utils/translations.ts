export const translations = {
    es: {
        nav: {
            home: "Home",
            about: "Acerca de",
            projects: "Proyectos",
            hobbies: "Hobbies",
            contact: "Contacto",
        },
        hero: {
            title: "Franklin Amador",
            subtitle1: "Full Stack Developer especializado en Data Engineering, Machine Learning y DevOps.",
            subtitle2: "Construyo pipelines de datos, modelos ML en producción y herramientas propias, desde un motor SQL hasta apps de escritorio y móviles.",
            buttonProjects: "Ver Proyectos",
            buttonContact: "Contactar",
        },
        about: {
            title: "Sobre mí",
            description1: "¡Hola! Soy Franklin, Ingeniero en Sistemas graduado de la Universidad Nacional Autónoma de Honduras y Full Stack Developer con enfoque en Data Engineering, Machine Learning y DevOps. Actualmente trabajo como Oficial QA en el sector bancario y tengo experiencia en gobernanza de TI, análisis de datos y desarrollo backend.",
            description2: "Me apasiona construir sistemas que extraen valor de los datos: desde pipelines ETL hasta modelos ML en producción, pasando por infraestructura cloud automatizada. También desarrollo herramientas propias, como un motor SQL en Go o una app de ajedrez con IA. Trabajo con Python, FastAPI, Docker, Kubernetes y herramientas de observabilidad como Prometheus y Grafana. Cuando no estoy programando, disfruto de la música, la naturaleza, el origami, resolver puzzles, los cubos de Rubik y los videojuegos.",
            studiesLabel: "Formación",
            studiesValue: "Ingeniería en Sistemas, UNAH",
            focusLabel: "Especialidad",
            focusValue: "Data Engineering, Machine Learning y DevOps",
            languagesLabel: "Lenguajes",
            languagesValue: "Python, Go, Rust, TypeScript y Kotlin",
            currentLabel: "Actualmente",
            currentValue: "Oficial QA en el sector bancario",
        },
        skills: {
            title: "Habilidades",
            description: "Trabajo con Python, Go, Rust, TypeScript y Kotlin según lo que pida cada proyecto. En web uso React, Astro y Next.js; en datos y ML, FastAPI, scikit-learn y ONNX; y despliego con Docker, Terraform, Vercel y Cloudflare sobre bases SQL y NoSQL.",
            groups: {
                languages: "~/lenguajes",
                web: "~/web",
                data: "~/datos-ml",
                cloud: "~/nube-devops",
            },
        },
        portfolio: {
            title: "Proyectos",
            featured: "Proyectos Destacados",
            otherProjects: "Otros Proyectos",
        },
        blog: {
            title: "Hobbies",
            description: "Un vistazo a mis intereses y proyectos personales fuera del trabajo.",
            readMore: "Leer más",
        },
        contact: {
            title: "Contacto",
            description: "¿Tienes un proyecto en mente? ¿Quieres colaborar? ¡Hablemos! Siempre me interesa conocer proyectos nuevos.",
            emailLabel: "Email",
            emailText: "Envíame un correo",
            githubLabel: "GitHub",
            linkedinLabel: "LinkedIn",
            linkedinText: "Conéctate conmigo",
            followLabel: "Sígueme en redes sociales",
        },
        buttons: {
            viewMore: "Ver más",
            github: "GitHub",
            demo: "Demo",
            repo: "Repositorio",
            viewDemo: "Ver Demo",
            prevProject: "Proyecto anterior",
            nextProject: "Siguiente proyecto",
            goToProject: "Ir al proyecto",
        },
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            projects: "Projects",
            hobbies: "Hobbies",
            contact: "Contact",
        },
        hero: {
            title: "Franklin Amador",
            subtitle1: "Full Stack Developer specialized in Data Engineering, Machine Learning and DevOps.",
            subtitle2: "I build data pipelines, production ML models and tools of my own, from a SQL engine to desktop and mobile apps.",
            buttonProjects: "View Projects",
            buttonContact: "Get in Touch",
        },
        about: {
            title: "About Me",
            description1: "Hello! I'm Franklin, a Systems Engineer who graduated from the National Autonomous University of Honduras and a Full Stack Developer focused on Data Engineering, Machine Learning and DevOps. I currently work as a QA Officer in the banking sector and have experience in IT governance, data analysis and backend development.",
            description2: "I'm passionate about building systems that extract value from data: from ETL pipelines to production ML models, through automated cloud infrastructure. I also build tools of my own, such as a SQL engine in Go and a chess app with AI. I work with Python, FastAPI, Docker, Kubernetes and observability tools like Prometheus and Grafana. When I'm not coding, I enjoy music, nature, origami, solving puzzles, Rubik's cubes and video games.",
            studiesLabel: "Education",
            studiesValue: "Systems Engineering, UNAH",
            focusLabel: "Focus",
            focusValue: "Data Engineering, Machine Learning and DevOps",
            languagesLabel: "Languages",
            languagesValue: "Python, Go, Rust, TypeScript and Kotlin",
            currentLabel: "Currently",
            currentValue: "QA Officer in the banking sector",
        },
        skills: {
            title: "Skills",
            description: "I work with Python, Go, Rust, TypeScript and Kotlin, depending on what each project needs. For the web I use React, Astro and Next.js; for data and ML, FastAPI, scikit-learn and ONNX; and I deploy with Docker, Terraform, Vercel and Cloudflare on SQL and NoSQL databases.",
            groups: {
                languages: "~/languages",
                web: "~/web",
                data: "~/data-ml",
                cloud: "~/cloud-devops",
            },
        },
        portfolio: {
            title: "Projects",
            featured: "Featured Projects",
            otherProjects: "Other Projects",
        },
        blog: {
            title: "Hobbies",
            description: "A glimpse into my interests and personal projects outside of work.",
            readMore: "Read more",
        },
        contact: {
            title: "Contact",
            description: "Do you have a project in mind? Want to collaborate? Let's talk! I'm always interested in hearing about new projects.",
            emailLabel: "Email",
            emailText: "Send me an email",
            githubLabel: "GitHub",
            linkedinLabel: "LinkedIn",
            linkedinText: "Connect with me",
            followLabel: "Follow me on social media",
        },
        buttons: {
            viewMore: "View More",
            github: "GitHub",
            demo: "Demo",
            repo: "Repository",
            viewDemo: "View Demo",
            prevProject: "Previous project",
            nextProject: "Next project",
            goToProject: "Go to project",
        },
    },
};

export function getTranslation(key: string, lang: string = "es"): string {
    const keys = key.split(".");
    let value: any = translations[lang as keyof typeof translations];

    for (const k of keys) {
        value = value?.[k];
    }

    return value || key;
}
