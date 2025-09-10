import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Rentalin Web",
    description: "Rentalin is a simple website built to support a local business that offers PlayStation 3 and PlayStation 4 rentals.",
    image: "/projects/Project-1.png",
    tags: ["HTML", "TailwindCSS"],
    demoUrl: "https://sandika19.github.io/Rentalin./",
    githubUrl: "https://github.com/Sandika19/Rentalin.",
  },
  {
    id: 2,
    title: "TepokCeplok Web",
    description: "TepokCeplok is a website designed for a student-friendly culinary business that offers affordable and delicious meals.",
    image: "/projects/Project-2.png",
    tags: ["HTML", "TailwindCSS"],
    demoUrl: "https://sandika19.github.io/tepok-ceplok/",
    githubUrl: "https://github.com/Sandika19/tepok-ceplok",
  },
  {
    id: 3,
    title: "Portofolio Web",
    description: "This is the portfolio website currently being showcased to highlight my work and projects",
    image: "/projects/Project-3.png",
    tags: ["React", "TailwindCSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "MERN ToDo",
    description:
      "The project features a secure login and logout system with JWT authentication, along with full CRUD (Create, Read, Update, Delete) functionality to manage user data. It demonstrates the integration of frontend and backend in a complete full-stack environment.",
    image: "/projects/Project-4.png",
    tags: ["React", "TailwindCSS", "MongoDB", "Express", "NodeJS"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">Here are a few of my recent projects, each thoughtfully designed with a strong focus on detail, performance, and delivering an excellent user experience.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
              <div className="h-48 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary-foreground ">{tag}</span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className=" flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a href={project.demoUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                      <ExternalLink size={20} />
                    </a>
                    <a href={project.githubUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="cosmic-button w-fit flex items-center mx-auto gap-2" target="_blank">
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
