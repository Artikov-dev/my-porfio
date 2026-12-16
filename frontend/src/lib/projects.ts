import { api } from '@/lib/api';
import type { ProjectItem } from '@/lib/mockProjects';

// Count a project view once per session (card links, detail page)
export const trackProjectView = (id: string) => {
  try {
    if (sessionStorage.getItem(`viewed_proj_${id}`)) return;
    sessionStorage.setItem(`viewed_proj_${id}`, 'true');
  } catch {
    // storage blocked — still count it
  }
  api.post(`/projects/${id}/view`).catch(() => {});
};

export const projectText = (project: ProjectItem, field: 'title' | 'description' | 'content', language: string) => {
  const value = project[field];
  if (!value) return '';
  return value[language] || value.en || '';
};
