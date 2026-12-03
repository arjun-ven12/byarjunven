export const useExpandedAthenaLanding = import.meta.env.ATHENA_EXPERIENCE === 'true';
export const showAthenaExperience = useExpandedAthenaLanding || import.meta.env.ATHENA_PROTOTYPES === 'true';
export const publicAthenaTopics = ['research', 'pricing'];
