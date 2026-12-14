import { achievements, experienceHistory, profile, projects, skills } from './profile.ts';

export const publicApi = {
  projects: projects.map((project, index) => ({
    id: index + 1, name: project.link.split('/').pop(), title: project.title,
    description: project.description, tech: project.stack, link: project.link,
  })),
  skills: {
    languages: skills.Languages,
    generative_ai: skills['GenAI / LLM'],
    machine_learning: skills['Data Science / ML'],
    development: skills['Backend / Infrastructure'],
    math: skills.Math,
  },
  experience: experienceHistory.map((item, index) => ({
    id: index + 1, role: item.role, organization: item.organization,
    period: item.period, description: item.bullets.join(' '),
  })),
  achievements: achievements.map(([title, description]) => ({ title, description })),
  contact: { phone: profile.phone, email: profile.email, linkedin: profile.linkedin, github: profile.github },
};
