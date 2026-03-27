// TypeScript interfaces and enums for the user story

export interface NavigationDesign {
  primaryColor: string; // Hex color code
  secondaryColor: string; // Hex color code
  typography: string; // Font family name
}

export interface FunctionalCriteria {
  minimumTouchArea: number; // Minimum touch area in pixels
  contrastLevel: string; // Contrast level, e.g., 'AA'
}

export interface TechnicalCriteria {
  framework: string; // Framework name
  standaloneComponents: boolean; // Whether standalone components are used
  stateManagement: string; // State management strategy
  httpClient: string; // HTTP client used
  authMethod: string; // Authentication method
  endpoints: string[]; // List of endpoints
  needsMock: boolean; // Whether mocking is needed
}

export interface UserStory {
  role: string; // User role
  goal: string; // User goal
  reason: string; // Reason for the goal
  functionalCriteria: FunctionalCriteria; // Functional criteria
  technicalCriteria: TechnicalCriteria; // Technical criteria
  design: NavigationDesign; // Design specifications
}
