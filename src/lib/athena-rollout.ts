export const useMinimalistAthenaLanding = import.meta.env.ATHENA_MINIMALIST === 'true';
export const useExpandedAthenaLanding = import.meta.env.ATHENA_EXPERIENCE === 'true';
export const showAthenaExperience = useExpandedAthenaLanding || import.meta.env.ATHENA_PROTOTYPES === 'true';
export const useAthenaOsLanding =
  import.meta.env.ATHENA_OS === 'true' ||
  (import.meta.env.ATHENA_OS !== 'false' && !useMinimalistAthenaLanding && !showAthenaExperience);
export const publicAthenaTopics = ['research', 'pricing'];
