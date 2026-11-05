import { defaultSettings, defaultProjects } from './defaultPortfolioData';

export const portfolioData = {
  ...defaultSettings,
  projects: {
    ...defaultSettings.projectsSection,
    items: defaultProjects,
  },
};
