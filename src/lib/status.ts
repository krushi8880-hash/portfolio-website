export type Status = 'installed' | 'concept' | 'under-design' | 'visualisation' | 'plan' | 'installed-artificial';
// Built work is marked "built"; concepts, models and plans are marked "unbuilt" so they never read as installed.
export const statusInfo: Record<Status, { label: string; built: boolean }> = {
  installed: { label: 'Installed', built: true },
  'installed-artificial': { label: 'Installed, artificial planting at the client’s brief', built: true },
  plan: { label: 'Landscape plan', built: false },
  concept: { label: 'Concept', built: false },
  'under-design': { label: 'Under design', built: false },
  visualisation: { label: 'Design visualisation', built: false },
};
