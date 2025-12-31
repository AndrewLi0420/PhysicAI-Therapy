import { create } from "zustand";
import { persist } from "zustand/middleware";
import { 
  AssessmentFindings, 
  AiDiagnosisResult, 
  RecoveryPlan,
  WorkoutCompletion,
  TestResult,
  RedFlags 
} from "@/lib/models";
import { generateId } from "@/lib/utils";

/**
 * Assessment store state interface
 */
interface AssessmentState {
  // Wizard state
  currentStep: number;
  totalSteps: number;
  isComplete: boolean;

  // Assessment data (partial until complete)
  findings: Partial<AssessmentFindings>;
  
  // Diagnosis results
  diagnosisResult: AiDiagnosisResult | null;
  selectedInjuryIndex: number;
  
  // Recovery plan
  plan: RecoveryPlan | null;
  
  // Workout tracking
  completions: WorkoutCompletion[];
  currentDayId: string | null;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  
  // Update findings
  setLocation: (location: AssessmentFindings["location"]) => void;
  setMechanism: (mechanism: AssessmentFindings["mechanism"]) => void;
  setPainScale: (scale: number) => void;
  setPainQuality: (quality: AssessmentFindings["painQuality"]) => void;
  setTiming: (timing: AssessmentFindings["timing"]) => void;
  setSport: (sport: AssessmentFindings["sport"]) => void;
  addTestResult: (test: TestResult) => void;
  setRedFlags: (flags: Partial<RedFlags>) => void;
  setNotes: (notes: string) => void;
  
  // Complete assessment
  completeAssessment: () => AssessmentFindings;
  
  // Diagnosis
  setDiagnosisResult: (result: AiDiagnosisResult) => void;
  selectInjury: (index: number) => void;
  
  // Plan
  setPlan: (plan: RecoveryPlan) => void;
  
  // Workout tracking
  startWorkout: (dayId: string) => void;
  completeExercise: (dayId: string, exerciseId: string) => void;
  completeWorkout: (dayId: string, notes?: string, painLevel?: number) => void;
  getCompletionForDay: (dayId: string) => WorkoutCompletion | undefined;
  
  // Reset
  resetAssessment: () => void;
  resetAll: () => void;
}

const defaultRedFlags: RedFlags = {
  numbnessTingling: false,
  instabilityGivingWay: false,
  unableToBearWeight: false,
  fever: false,
  nightPain: false,
  bowelBladderChanges: false,
  significantSwelling: false,
  deformity: false,
};

const initialState = {
  currentStep: 0,
  totalSteps: 9,
  isComplete: false,
  findings: {
    redFlags: defaultRedFlags,
    tests: [],
  },
  diagnosisResult: null,
  selectedInjuryIndex: 0,
  plan: null,
  completions: [],
  currentDayId: null,
};

/**
 * Main assessment and recovery store
 * Persists to localStorage for continuity
 */
export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Step navigation
      setStep: (step) => set({ currentStep: step }),
      
      nextStep: () => {
        const { currentStep, totalSteps } = get();
        if (currentStep < totalSteps - 1) {
          set({ currentStep: currentStep + 1 });
        }
      },
      
      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },

      // Update individual findings
      setLocation: (location) => 
        set((state) => ({ 
          findings: { ...state.findings, location } 
        })),
      
      setMechanism: (mechanism) => 
        set((state) => ({ 
          findings: { ...state.findings, mechanism } 
        })),
      
      setPainScale: (painScale) => 
        set((state) => ({ 
          findings: { ...state.findings, painScale } 
        })),
      
      setPainQuality: (painQuality) => 
        set((state) => ({ 
          findings: { ...state.findings, painQuality } 
        })),
      
      setTiming: (timing) => 
        set((state) => ({ 
          findings: { ...state.findings, timing } 
        })),
      
      setSport: (sport) => 
        set((state) => ({ 
          findings: { ...state.findings, sport } 
        })),
      
      addTestResult: (test) => 
        set((state) => ({
          findings: {
            ...state.findings,
            tests: [...(state.findings.tests || []), test],
          },
        })),
      
      setRedFlags: (flags) => 
        set((state) => ({
          findings: {
            ...state.findings,
            redFlags: { 
              ...(state.findings.redFlags || defaultRedFlags), 
              ...flags 
            },
          },
        })),
      
      setNotes: (notes) => 
        set((state) => ({ 
          findings: { ...state.findings, notes } 
        })),

      // Complete assessment and finalize findings
      completeAssessment: () => {
        const { findings } = get();
        
        const completeFindings: AssessmentFindings = {
          id: generateId(),
          createdAt: new Date().toISOString(),
          location: findings.location!,
          mechanism: findings.mechanism!,
          painScale: findings.painScale!,
          painQuality: findings.painQuality!,
          timing: findings.timing!,
          tests: findings.tests || [],
          sport: findings.sport!,
          redFlags: findings.redFlags || defaultRedFlags,
          notes: findings.notes,
        };

        set({ 
          findings: completeFindings, 
          isComplete: true 
        });
        
        return completeFindings;
      },

      // Diagnosis
      setDiagnosisResult: (diagnosisResult) => 
        set({ diagnosisResult }),
      
      selectInjury: (selectedInjuryIndex) => 
        set({ selectedInjuryIndex }),

      // Plan
      setPlan: (plan) => set({ plan }),

      // Workout tracking
      startWorkout: (dayId) => set({ currentDayId: dayId }),
      
      completeExercise: (dayId, exerciseId) => 
        set((state) => {
          const existing = state.completions.find((c) => c.dayId === dayId);
          
          if (existing) {
            // Add exercise to existing completion
            if (!existing.exercisesCompleted.includes(exerciseId)) {
              return {
                completions: state.completions.map((c) =>
                  c.dayId === dayId
                    ? { ...c, exercisesCompleted: [...c.exercisesCompleted, exerciseId] }
                    : c
                ),
              };
            }
            return state;
          }
          
          // Create new completion
          return {
            completions: [
              ...state.completions,
              {
                dayId,
                completedAt: new Date().toISOString(),
                exercisesCompleted: [exerciseId],
              },
            ],
          };
        }),
      
      completeWorkout: (dayId, notes, painLevel) =>
        set((state) => {
          const existing = state.completions.find((c) => c.dayId === dayId);
          
          if (existing) {
            return {
              completions: state.completions.map((c) =>
                c.dayId === dayId
                  ? { 
                      ...c, 
                      completedAt: new Date().toISOString(),
                      notes: notes || c.notes,
                      postSessionPain: painLevel ?? c.postSessionPain,
                    }
                  : c
              ),
              currentDayId: null,
            };
          }
          
          return {
            completions: [
              ...state.completions,
              {
                dayId,
                completedAt: new Date().toISOString(),
                exercisesCompleted: [],
                notes,
                postSessionPain: painLevel,
              },
            ],
            currentDayId: null,
          };
        }),
      
      getCompletionForDay: (dayId) => {
        return get().completions.find((c) => c.dayId === dayId);
      },

      // Reset
      resetAssessment: () => 
        set({
          currentStep: 0,
          isComplete: false,
          findings: {
            redFlags: defaultRedFlags,
            tests: [],
          },
          diagnosisResult: null,
          selectedInjuryIndex: 0,
        }),
      
      resetAll: () => set(initialState),
    }),
    {
      name: "physicai-therapy-store",
      version: 2, // Bump version to force migration and clear corrupted data
      // Handle errors gracefully - clear corrupted data
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.warn("Failed to rehydrate store, clearing localStorage:", error);
          try {
            localStorage.removeItem("physicai-therapy-store");
          } catch (e) {
            console.error("Failed to clear localStorage:", e);
          }
        }
      },
      // Migrate function to handle version changes
      migrate: (persistedState: any, version: number) => {
        // If migrating from version 1 or corrupted state, return fresh state
        if (version < 2) {
          console.log("Migrating store from version", version, "to version 2, resetting state");
          return initialState;
        }
        return persistedState;
      },
      // Skip hydration errors and use initial state
      skipHydration: false,
    }
  )
);

/**
 * Selector for getting progress percentage
 */
export const selectProgress = (state: AssessmentState) => 
  Math.round((state.currentStep / (state.totalSteps - 1)) * 100);

/**
 * Selector for checking if assessment can proceed
 */
export const selectCanProceed = (state: AssessmentState) => {
  const { currentStep, findings } = state;
  
  switch (currentStep) {
    case 0: return !!findings.location;
    case 1: return !!findings.mechanism;
    case 2: return findings.painScale !== undefined;
    case 3: return !!findings.painQuality;
    case 4: return !!findings.timing;
    case 5: return !!findings.sport;
    case 6: return true; // Movement tests are optional based on location
    case 7: return true; // Red flags - all have defaults
    case 8: return true; // Notes are optional
    default: return false;
  }
};

/**
 * Selector for workout progress stats
 */
export const selectWorkoutStats = (state: AssessmentState) => {
  const { plan, completions } = state;
  
  if (!plan) {
    return { totalWorkouts: 0, completedWorkouts: 0, currentPhase: 1 };
  }

  const totalWorkouts = plan.phases.reduce(
    (sum, phase) => sum + phase.days.length, 
    0
  );
  
  const completedWorkouts = completions.length;
  
  // Determine current phase based on completions
  let completedCount = 0;
  let currentPhase = 1;
  
  for (const phase of plan.phases) {
    const phaseCompleted = phase.days.filter(
      (day) => completions.some((c) => c.dayId === day.dayId)
    ).length;
    
    completedCount += phaseCompleted;
    
    if (phaseCompleted < phase.days.length) {
      currentPhase = phase.phase;
      break;
    }
    
    currentPhase = Math.min(phase.phase + 1, 3);
  }

  return { totalWorkouts, completedWorkouts, currentPhase };
};

