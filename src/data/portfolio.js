export const profile = {
  name: 'Vitor Manoel',
  role: 'Desenvolvedor Full Stack',
  tagline: 'Transformo ideias em código que funciona.',
  email: 'vitormanoeldeoliveira32@gmail.com',
  github: 'https://github.com/Vitormanoeldeoliveira',
  linkedin: 'https://linkedin.com/in/seu-usuario',
  location: 'Brasil',
}

export const roles = [
  'Desenvolvedor Full Stack',
  'Frontend Engineer',
  'Backend Developer',
  'Problem Solver',
]

export const about = `Sou desenvolvedor apaixonado por criar experiências digitais
limpas e performáticas. Trabalho com React, Node e APIs modernas,
sempre buscando código legível e arquitetura escalável.`

export const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript / TypeScript', level: 88 },
  { name: 'Node.js / Nest.js', level: 82 },
  { name: 'CSS / TailwindCSS / UI', level: 85 },
  { name: 'Git / GitHub / Docker / CI/CD', level: 80 },
  { name: 'PostgreSQL / MongoDB / MySQL', level: 75 },
]

export const projects = [
  {
    id: 1,
    title: 'Estufa',
    description:
      'Sistema de gestão e monitoramento de plantações e seus resultados financeiros.',
    tech: ['React', 'Node', 'PostgreSQL'],
    githubFrontend: 'https://github.com/Vitormanoeldeoliveira/TCC',
    githubApi: 'https://github.com/Vitormanoeldeoliveira/TCC-Infonet',
  },
  {
    id: 2,
    title: 'EtecSpot',
    description:
      'Sistema gerenciador de acessos a internet para alunos / professores de uma instituição de ensino.',
    tech: ['JavaScript', 'Windev', 'PostgreSQL'],
  },
  {
    id: 3,
    title: 'SushiApp',
    description:
      'Sistema de delivery de sushi com gerenciamento de pedidos.',
    tech: ['TypeScript', 'React Native', 'Expo', 'Firebase'],
    githubFrontend: 'https://github.com/Vitormanoeldeoliveira/sushi-app',
    githubApi: 'https://github.com/Vitormanoeldeoliveira/sushi-app-api',
  },
]

export const navLinks = [
  { id: 'home', label: 'Início' },
  { id: 'about', label: 'Sobre' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projetos' },
  { id: 'contact', label: 'Contato' },
]
