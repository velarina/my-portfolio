import { createContext, useContext, useEffect, useState } from 'react';
import {
  approachSteps as defaultApproachSteps,
  educationCredentials as defaultCredentials,
  experienceCompany as defaultExperience,
  featuredCompetitions as defaultFeaturedCompetitions,
  flagshipProjects as defaultFlagshipProjects,
  impactMetrics as defaultImpactMetrics,
  moreCompetitions as defaultMoreCompetitions,
  navLinks,
  projectArchive as defaultProjectArchive,
  projectFilters,
  siteMeta as defaultSiteMeta,
  toolkitCategories as defaultToolkitCategories,
} from '../data/portfolioData';

const defaultValue = {
  siteMeta: defaultSiteMeta,
  navLinks,
  impactMetrics: defaultImpactMetrics,
  approachSteps: defaultApproachSteps,
  projectFilters,
  flagshipProjects: defaultFlagshipProjects,
  projectArchive: defaultProjectArchive,
  toolkitCategories: defaultToolkitCategories,
  experienceCompany: defaultExperience,
  educationCredentials: defaultCredentials,
  featuredCompetitions: defaultFeaturedCompetitions,
  moreCompetitions: defaultMoreCompetitions,
  source: 'local',
};

const PortfolioContext = createContext(defaultValue);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(defaultValue);

  useEffect(() => {
    let active = true;
    const apiBase = import.meta.env.VITE_CMS_API_URL || '';

    fetch(`${apiBase}/api/portfolio`)
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (!active || !remote || !remote.siteMeta) return;
        setData((prev) => ({
          ...prev,
          siteMeta: { ...prev.siteMeta, ...remote.siteMeta },
          impactMetrics: remote.impactMetrics?.length ? remote.impactMetrics : prev.impactMetrics,
          approachSteps: remote.approachSteps?.length ? remote.approachSteps : prev.approachSteps,
          flagshipProjects: remote.flagshipProjects?.length
            ? remote.flagshipProjects
            : prev.flagshipProjects,
          projectArchive: remote.projectArchive?.length
            ? remote.projectArchive
            : prev.projectArchive,
          toolkitCategories: remote.toolkitCategories?.length
            ? remote.toolkitCategories
            : prev.toolkitCategories,
          experienceCompany: remote.experienceCompany?.organization
            ? remote.experienceCompany
            : prev.experienceCompany,
          educationCredentials: remote.educationCredentials?.length
            ? remote.educationCredentials
            : prev.educationCredentials,
          featuredCompetitions: remote.featuredCompetitions?.length
            ? remote.featuredCompetitions
            : prev.featuredCompetitions,
          moreCompetitions: remote.moreCompetitions?.length
            ? remote.moreCompetitions
            : prev.moreCompetitions,
          source: 'cms',
        }));
      })
      .catch(() => {
        // Standalone dev mode without Docker/CMS falls back silently to local portfolioData.js
      });

    return () => {
      active = false;
    };
  }, []);

  return <PortfolioContext.Provider value={data}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
