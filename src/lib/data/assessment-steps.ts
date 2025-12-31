import { AssessmentStep } from "@/lib/models";

/**
 * Assessment wizard step configurations
 * Each step defines the type, content, and validation requirements
 */
export const assessmentSteps: AssessmentStep[] = [
  // Step 1: Body Location
  {
    id: "location",
    type: "single_choice",
    title: "Where is your pain or discomfort?",
    description: "Select the primary area that's bothering you",
    required: true,
    options: [
      { value: "knee", label: "Knee", icon: "🦵", description: "Front, side, or back of knee" },
      { value: "ankle", label: "Ankle & Foot", icon: "🦶", description: "Ankle, heel, or foot" },
      { value: "shoulder", label: "Shoulder", icon: "💪", description: "Shoulder or upper arm" },
      { value: "back", label: "Back", icon: "🔙", description: "Lower or upper back" },
      { value: "hip", label: "Hip", icon: "🦴", description: "Hip or groin area" },
      { value: "wrist", label: "Wrist & Hand", icon: "✋", description: "Wrist, hand, or forearm" },
    ],
  },

  // Step 2: Mechanism of Injury
  {
    id: "mechanism",
    type: "single_choice",
    title: "How did this start?",
    description: "Understanding the cause helps narrow down the issue",
    required: true,
    options: [
      { 
        value: "overuse", 
        label: "Overuse / Repetitive", 
        description: "Developed over time from repetitive activity" 
      },
      { 
        value: "acute", 
        label: "Sudden / Acute", 
        description: "Happened suddenly during activity" 
      },
      { 
        value: "impact", 
        label: "Contact / Impact", 
        description: "Direct hit, collision, or fall" 
      },
      { 
        value: "gradual", 
        label: "Gradual / Unknown", 
        description: "Came on slowly without clear cause" 
      },
    ],
  },

  // Step 3: Pain Scale
  {
    id: "pain_scale",
    type: "pain_slider",
    title: "Rate your current pain level",
    description: "0 = No pain, 10 = Worst imaginable pain",
    required: true,
  },

  // Step 4: Pain Quality
  {
    id: "pain_quality",
    type: "single_choice",
    title: "How would you describe your pain?",
    description: "Select the best description",
    required: true,
    options: [
      { value: "sharp", label: "Sharp", description: "Sudden, intense, stabbing" },
      { value: "dull", label: "Dull", description: "Deep, achy, constant" },
      { value: "burning", label: "Burning", description: "Hot, stinging sensation" },
      { value: "aching", label: "Aching", description: "Steady, throbbing discomfort" },
      { value: "throbbing", label: "Throbbing", description: "Pulsing, rhythmic pain" },
      { value: "stabbing", label: "Stabbing", description: "Sudden, piercing sensation" },
    ],
  },

  // Step 5: Pain Timing
  {
    id: "pain_timing",
    type: "single_choice",
    title: "When does your pain occur?",
    description: "Select the pattern that fits best",
    required: true,
    options: [
      { value: "constant", label: "Constant", description: "Always present" },
      { value: "intermittent", label: "Intermittent", description: "Comes and goes" },
      { value: "activity_only", label: "Activity Only", description: "Only during movement or exercise" },
      { value: "morning", label: "Morning Stiffness", description: "Worse in the morning" },
      { value: "night", label: "Night Pain", description: "Worse at night or disrupts sleep" },
      { value: "after_rest", label: "After Rest", description: "Worse after sitting or lying" },
    ],
  },

  // Step 6: Sport Context
  {
    id: "sport",
    type: "sport_select",
    title: "What activity are you trying to return to?",
    description: "This helps us tailor your recovery plan",
    required: true,
    options: [
      { value: "running", label: "Running", icon: "🏃" },
      { value: "volleyball", label: "Volleyball", icon: "🏐" },
      { value: "lifting", label: "Weightlifting", icon: "🏋️" },
      { value: "basketball", label: "Basketball", icon: "🏀" },
      { value: "soccer", label: "Soccer", icon: "⚽" },
      { value: "tennis", label: "Tennis", icon: "🎾" },
      { value: "swimming", label: "Swimming", icon: "🏊" },
      { value: "cycling", label: "Cycling", icon: "🚴" },
      { value: "crossfit", label: "CrossFit", icon: "🔥" },
      { value: "other", label: "Other", icon: "🎯" },
    ],
  },

  // Step 7-10: Movement Tests (conditional based on location)
  {
    id: "movement_test_1",
    type: "movement_test",
    title: "Movement Assessment",
    description: "Follow these instructions carefully",
    required: true,
    movementInstructions: "This test will be customized based on your injury location.",
    imageUrl: "/movement-test.svg",
  },

  // Step 11: Red Flags
  {
    id: "red_flags",
    type: "red_flags",
    title: "Important Safety Questions",
    description: "Please answer honestly - these help ensure your safety",
    required: true,
    options: [
      { 
        value: "numbnessTingling", 
        label: "Numbness or tingling", 
        description: "In arms, legs, hands, or feet" 
      },
      { 
        value: "instabilityGivingWay", 
        label: "Instability or giving way", 
        description: "Joint feels unstable or buckles" 
      },
      { 
        value: "unableToBearWeight", 
        label: "Unable to bear weight", 
        description: "Cannot put weight on affected area" 
      },
      { 
        value: "fever", 
        label: "Fever or chills", 
        description: "Associated with the pain" 
      },
      { 
        value: "nightPain", 
        label: "Severe night pain", 
        description: "Pain wakes you from sleep" 
      },
      { 
        value: "bowelBladderChanges", 
        label: "Bowel or bladder changes", 
        description: "Loss of control or changes" 
      },
      { 
        value: "significantSwelling", 
        label: "Significant swelling", 
        description: "Rapid or severe swelling" 
      },
      { 
        value: "deformity", 
        label: "Visible deformity", 
        description: "Obvious change in shape" 
      },
    ],
  },

  // Step 12: Notes
  {
    id: "notes",
    type: "notes",
    title: "Anything else we should know?",
    description: "Optional: Add any additional details about your condition",
    required: false,
  },
];

/**
 * Movement tests by body location
 */
export const movementTestsByLocation: Record<string, Array<{
  testName: string;
  instructions: string;
  imageUrl: string;
}>> = {
  knee: [
    {
      testName: "squat",
      instructions: "Stand with feet shoulder-width apart. Slowly lower into a squat, going as deep as comfortable. Note any pain, clicking, or giving way.",
      imageUrl: "/tests/squat.svg",
    },
    {
      testName: "single-leg-squat",
      instructions: "Stand on one leg. Slowly lower your body by bending your knee. Go as deep as you can control. Note any pain or difficulty.",
      imageUrl: "/tests/single-leg-squat.svg",
    },
  ],
  ankle: [
    {
      testName: "calf-raise",
      instructions: "Stand on flat ground. Rise up onto your toes, then lower back down slowly. Perform 5 repetitions. Note any pain.",
      imageUrl: "/tests/calf-raise.svg",
    },
    {
      testName: "hop-test",
      instructions: "If safe to do so, perform a small hop on the affected leg. Note any pain, instability, or apprehension.",
      imageUrl: "/tests/hop-test.svg",
    },
  ],
  shoulder: [
    {
      testName: "overhead-reach",
      instructions: "Slowly raise your arm directly overhead, keeping it close to your ear. Note the range achieved and any pain.",
      imageUrl: "/tests/overhead-reach.svg",
    },
    {
      testName: "external-rotation",
      instructions: "With elbow at your side bent 90°, rotate your forearm outward. Note range of motion and pain.",
      imageUrl: "/tests/external-rotation.svg",
    },
  ],
  back: [
    {
      testName: "forward-bend",
      instructions: "Stand with feet hip-width. Slowly bend forward, reaching toward your toes. Note where pain occurs and your range.",
      imageUrl: "/tests/forward-bend.svg",
    },
    {
      testName: "sit-to-stand",
      instructions: "From a seated position, stand up without using your hands. Note any pain in your back.",
      imageUrl: "/tests/sit-to-stand.svg",
    },
  ],
  hip: [
    {
      testName: "hip-flexion",
      instructions: "Lying on your back, pull your knee toward your chest. Note range of motion and any groin or hip pain.",
      imageUrl: "/tests/hip-flexion.svg",
    },
    {
      testName: "single-leg-bridge",
      instructions: "Lying on your back with knees bent, lift hips and extend one leg. Note any pain or difficulty.",
      imageUrl: "/tests/single-leg-bridge.svg",
    },
  ],
  wrist: [
    {
      testName: "wrist-flexion-extension",
      instructions: "Move your wrist fully up and down. Note any pain, clicking, or restricted movement.",
      imageUrl: "/tests/wrist-flex-ext.svg",
    },
    {
      testName: "grip-strength",
      instructions: "Make a fist and squeeze as hard as comfortable. Note any pain or weakness.",
      imageUrl: "/tests/grip-test.svg",
    },
  ],
};

/**
 * Get movement tests for a specific body location
 */
export function getMovementTests(location: string) {
  return movementTestsByLocation[location] || [];
}

