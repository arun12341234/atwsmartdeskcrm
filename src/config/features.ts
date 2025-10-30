/**
 * Feature Flags configuration file.
 * Used to conditionally enable or disable features across the application (e.g., for A/B testing, phased rollouts, or quick toggles).
 */

export const FEATURE_FLAGS = {
    // Core Application Features
    aiRecommendations: true,      // Enables the 'Next Best Action' AI panel
    workflowBuilder: true,        // Enables access to the visual workflow builder
    darkTheme: false,             // Enables the dark mode toggle (currently set to false until fully styled)
    
    // Experimental or Beta Features
    unifiedInboxV2: false,        // New experimental version of the conversation inbox UI
    customer360Preview: true,     // Enables the quick preview modal on customer hover
    
    // Administrative Features
    maintenanceMode: false,       // Display a global maintenance banner and restrict access
} as const;

export type FeatureFlagKey = keyof typeof FEATURE_FLAGS;

/**
 * Hook-like function to check if a specific feature is enabled.
 * @param key The key of the feature flag to check.
 * @returns True if the feature is enabled.
 */
export const isFeatureEnabled = (key: FeatureFlagKey): boolean => {
    return FEATURE_FLAGS[key] === true;
};
