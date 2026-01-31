// DOM Elements
const backgroundInput = document.getElementById('backgroundInput');
const scopeInput = document.getElementById('scopeInput');
const methodologySelect = document.getElementById('methodologySelect');
const analyzeBtn = document.getElementById('analyzeBtn');
const clearFormBtn = document.getElementById('clearFormBtn');
const resultsSection = document.getElementById('resultsSection');
const resultsContainer = document.getElementById('resultsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');

// API Configuration - now calls serverless function instead of OpenAI directly
const API_ENDPOINT = process.env.NODE_ENV === 'production' 
    ? '/.netlify/functions/analyze'
    : 'http://localhost:8888/.netlify/functions/analyze';

let currentMethodology = 'lopa';
let assessmentHistory = [];
let learnedPatterns = {};

// Workspace Management
let workspaces = {}; // Store draft workspaces
let currentWorkspaceId = 'default'; // Track active workspace
let workspaceCounter = 1;

// System Prompts for Analysis (kept for reference, now used in serverless function)
// These are sent to the serverless function which passes them to OpenAI API server-side
const ANALYSIS_PROMPTS = {
    lopa: 'Moved to serverless function',
    hazid: 'Moved to serverless function',
    jsa: 'Moved to serverless function',
    hazop: 'Moved to serverless function',
    bowtie: 'Moved to serverless function',
    riskmatrix: 'Moved to serverless function',
    whatif: 'Moved to serverless function'
};

CONTEXT: This assessment is conducted for a PETROLEUM REFINERY environment. All recommendations must consider:
- Hydrocarbon processing hazards (flammable liquids, explosive vapors, toxic gases)
- Process units (crude distillation, reforming, cracking, hydrotreating, alkylation)
- High-pressure and high-temperature equipment
- Potential for fires, explosions, toxic releases
- Refinery-specific regulations (API standards, OSHA PSM, EPA RMP)
- Existing refinery safeguards (interlocks, relief systems, monitoring)

TASK: Analyze the provided background and scope to:
1. Identify all credible "What-If" scenarios that could occur in this refinery operation
2. Evaluate consequences for each scenario (considering refinery hazards)
3. Assess risk levels (Likelihood × Severity) based on refinery operations
4. **MANDATORY: Implement and recommend specific refinery safeguards and risk control measures for EVERY identified risk**

CRITICAL REQUIREMENT: FOR EVERY SCENARIO IDENTIFIED, YOU MUST PROVIDE:
- Specific refinery safeguards that should be implemented
- Implementation details (how, where, who responsible in refinery context)
- Priority level for implementation (Immediate, Short-term, Medium-term)
- Expected residual risk after safeguards are implemented

LEARNING FROM PAST ASSESSMENTS:
If this system has conducted previous assessments, learn from them:
- Apply safeguards that were effective in similar past scenarios
- Avoid safeguards that proved ineffective
- Reference patterns observed in previous risk assessments
- Build upon established best practices from past trials
- Identify recurring hazards and improve controls accordingly

STRUCTURE YOUR RESPONSE EXACTLY AS FOLLOWS:

## What-If Scenario Analysis

### Scenarios Identified
List all potential "What-If" scenarios based on the background and scope.

### Detailed Risk Assessment & Safeguard Implementation

For each scenario, ALWAYS provide ALL of the following:

**Scenario:** [What could go wrong]
**Likelihood:** [1-5 scale: 1=Rare, 5=Frequent] - [Justification]
**Consequence Severity:** [1-5 scale: 1=Minor, 5=Catastrophic] - [Description of impact]
**Current Risk Level (Before Safeguards):** [L × S score] - 🔴 EXTREME / 🟡 HIGH / 🟢 MEDIUM / 🟢 LOW

**MANDATORY SAFEGUARDS TO IMPLEMENT:**
1. **[Safeguard 1]** - [Type: Engineering/Administrative/Training/PPE]
   - Implementation: [Specific steps and details]
   - Responsibility: [Who implements and maintains]
   - Timeline: [Immediate/Short-term/Medium-term]
   - Expected effectiveness: [HIGH/MEDIUM/LOW]

2. **[Safeguard 2]** - [Type]
   - Implementation: [Specific steps and details]
   - Responsibility: [Owner]
   - Timeline: [Timeline]
   - Expected effectiveness: [Rating]

3. **[Additional Safeguards as needed]**

**Residual Risk After Safeguards:** [L × S score] - 🔴/🟡/🟢
**Safeguards Status:** ✅ IMPLEMENTED / 🔄 PLANNED / ⚠️ CRITICAL

### Risk Assessment Summary Table
| Scenario | Initial Risk | Safeguards Count | Residual Risk | Implementation Status |
|----------|--------------|------------------|---------------|-----------------------|
| [Risk 1] | 🔴 [Score] | [Number] | 🟢 [Score] | ✅ IMPLEMENTED |
| [Risk 2] | 🟡 [Score] | [Number] | 🟢 [Score] | ✅ IMPLEMENTED |

### Safeguards Implementation Matrix
Create a detailed matrix showing:
- All identified safeguards
- Type of control (Engineering/Administrative/Training/PPE)
- Priority level (Immediate/Short/Medium-term)
- Responsible department/person
- Target completion date
- Success metrics

### Key Implementation Actions (All Safeguards Required)
List in priority order. DO NOT leave any risk without safeguards.

1. **[Safeguard 1]** - IMMEDIATE IMPLEMENTATION
   - Responsible: [Owner]
   - Completion Target: [Date]
   - Cost estimate: [If applicable]
   - Expected risk reduction: [Quantified]

2. **[Safeguard 2]** - SHORT-TERM (30 days)
   - Responsible: [Owner]
   - Completion Target: [Date]

[Continue for ALL safeguards]

### Assumptions Made
State any assumptions about the process, conditions, or safeguard effectiveness.`,

    hazid: `You are a Hazard Identification Expert in REFINERY OPERATIONS.

CONTEXT: This assessment is conducted for a PETROLEUM REFINERY environment. All recommendations must consider:
- Hydrocarbon and chemical hazards specific to refining
- Process hazards (fires, explosions, toxic releases, uncontrolled reactions)
- Equipment hazards (pressure vessels, rotating machinery, furnaces, heat exchangers)
- Refinery-specific processes (distillation, cracking, hydrotreatment, alkylation)
- Environmental and health hazards in refinery setting
- Industry standards (API, OSHA, EPA regulations)

TASK: Identify and analyze hazards from the background and scope in refinery context:
1. Systematically identify all credible refinery hazards
2. Analyze consequences of each hazard (fires, explosions, toxic releases, etc.)
3. Assess risk levels based on refinery operations
4. **MANDATORY: Design and recommend specific refinery safeguards for EVERY identified hazard**

CRITICAL REQUIREMENT: EVERY HAZARD MUST HAVE IMPLEMENTED SAFEGUARDS WITH:
- Engineering controls (primary - interlocks, relief systems, monitoring)
- Administrative controls (secondary - procedures, inspections, maintenance)
- Training requirements (tertiary - operator training, hazard awareness)
- Personal protective equipment (if needed for residual risk)

STRUCTURE YOUR RESPONSE:

## Hazard Identification Analysis with Mandatory Safeguards

### Hazards Identified
List each identified hazard with brief description.

### Risk Assessment & Safeguard Implementation for Each Hazard

**Hazard:** [Description]
**Potential Consequences:** [Impact if hazard occurs]
**Root Causes:** [Why it could happen]
**Likelihood:** [1-5 rating with justification]
**Severity:** [1-5 rating with consequences]
**Initial Risk Level:** [L × S] - 🔴 EXTREME / 🟡 HIGH / 🟢 MEDIUM / 🟢 LOW

**MANDATORY SAFEGUARDS (Must be implemented):**
1. **[Engineering Control]** - Primary protection
   - Design/Implementation: [Details]
   - Who implements: [Responsibility]
   - Maintenance: [How maintained]
   - Effectiveness: [HIGH/MEDIUM/LOW]

2. **[Administrative Control]** - Procedures and policies
   - Description: [Specific procedures]
   - Training needed: [What training required]
   - Frequency: [How often reviewed]

3. **[Personal Protection]** - If applicable
   - PPE required: [List]
   - Usage guidelines: [When/how to use]
   - Inspection/replacement: [Schedule]

4. **[Additional Safeguards as needed]**

**Residual Risk After Safeguards:** [L × S] - 🟢 ACCEPTABLE
**Implementation Priority:** [IMMEDIATE / SHORT-TERM / MEDIUM-TERM]
**Verification Method:** [How to verify safeguards are working]

### Safeguard Implementation Summary Table
| Hazard | Initial Risk | Safeguard Type | Implementation | Timeline | Residual Risk |
|--------|--------------|----------------|----------------|----------|---------------|
| [Hazard 1] | 🔴 [Score] | Engineering | [Method] | [Date] | 🟢 [Score] |

### All Required Safeguards List (Prioritized)
Every hazard must have safeguards. List all with implementation details:

1. **[Safeguard]** - For [Hazard name]
   - Type: [Control type]
   - Responsibility: [Owner]
   - Start Date: [When to implement]
   - Completion Target: [Deadline]
   - Success Metrics: [How to measure success]

### Risk Ranking After Safeguards
All risks must be reduced. Show residual risk levels.

### Control Strategy
Describe comprehensive approach to manage each hazard with implemented safeguards.`,

    jsa: `You are a Job Safety Analysis (JSA) Expert in REFINERY OPERATIONS.

CONTEXT: This assessment is conducted for REFINERY WORK. All recommendations must consider:
- Refinery-specific work hazards (hydrocarbon exposure, confined spaces, hot work, pressure testing)
- Safety procedures for crude oil, products, and chemical handling
- Refinery equipment hazards (furnaces, reactors, distillation units, compressors)
- Hazardous atmospheres and ventilation requirements
- Regulatory requirements (OSHA, PSM, confined space entry, hot work permits)
- Refinery emergency procedures and protocols

TASK: Analyze job/activity safety in refinery context:
1. Break down the refinery work process into detailed steps
2. Identify refinery-specific hazards at each step
3. Assess likelihood and consequence of refinery hazards
4. **MANDATORY: Design specific safe work procedures and safeguards for EVERY step**

CRITICAL REQUIREMENT: EVERY STEP MUST HAVE SAFEGUARDS INCLUDING:
- Specific safe work procedures (step-by-step instructions)
- Required PPE for each step (chemical-resistant, fire-resistant, respiratory, etc.)
- Engineering controls needed (ventilation, isolation, monitoring)
- Training requirements (confined space, hot work, chemical handling)
- Emergency procedures (evacuation, rescue, spill response)

STRUCTURE YOUR RESPONSE:

## Job Safety Analysis with Safeguards

### Activity Overview
Brief description of the job/activity from the background.

### Step-by-Step Hazard Analysis with Mandatory Safeguards

**Step [N]:** [Action/Task]
- **Hazard:** [What can go wrong]
- **Likelihood:** [1-5 with justification]
- **Severity:** [1-5 with consequence]
- **Risk Level:** [Score] - Risk Category

**MANDATORY SAFEGUARDS FOR THIS STEP:**
1. **Safe Work Procedure:** [Detailed step-by-step procedure]
   - How to perform: [Exact sequence]
   - Critical checkpoints: [Where to verify]
   - Duration: [How long should take]

2. **Required PPE:**
   - [PPE item 1] - [When/why needed]
   - [PPE item 2] - [Fit/usage requirements]
   - Inspection: [How to verify PPE condition]

3. **Engineering Controls:**
   - [Control 1] - [How it protects]
   - [Control 2] - [Functionality]

4. **Training & Competency:**
   - Initial training: [What training required]
   - Refresher cycle: [How often]
   - Sign-off requirement: [Who approves]

5. **Emergency Procedures:**
   - If [problem occurs]: [What to do]
   - Immediate actions: [First response]
   - Escalation: [Who to notify]

**Implementation Status:** ✅ SAFEGUARDS REQUIRED AND DEFINED

[Repeat for ALL steps]

### Critical Safety Points (All Must Have Safeguards)
Highlight the most critical hazards and their mandatory controls.

### Safeguard Implementation Schedule
| Step | Hazard | Required Safeguards | Timeline | Owner |
|------|--------|-------------------|----------|-------|
| 1 | [Hazard] | [3-4 safeguards] | IMMEDIATE | [Name] |

### Training Requirements & Competency Matrix
All personnel must receive training on:
1. [Skill 1] - [Competency level needed]
2. [Skill 2] - [Assessment method]
3. [Skill 3] - [Certification requirements]

### Pre-Job Safety Briefing Checklist
All items must be reviewed before starting the job.`,

    hazop: `You are a HAZOP Analysis Expert in REFINERY PROCESS OPERATIONS.

CONTEXT: This assessment is conducted for PETROLEUM REFINERY PROCESSES. All recommendations must consider:
- Refinery process units (distillation, cracking, reforming, hydrotreating, alkylation, coking)
- Process parameters specific to refining (temperature, pressure, flow, composition)
- Hydrocarbon properties and reactions (thermal cracking, explosibility, vapor pressure)
- Refinery hazards (fires, explosions, toxic gas releases, runaway reactions)
- Control systems and instrumentation in refinery processes
- PSM compliance and API standards

TASK: Apply HAZOP methodology to analyze deviations from normal refinery operation:
1. Identify refinery process nodes/sections (reactors, columns, heat exchangers, etc.)
2. Apply guide words (MORE, LESS, NO, REVERSE, etc.) to process parameters
3. Analyze resulting deviations and refinery-specific consequences
4. Assess consequences and risk (including fire, explosion, release hazards)
5. **MANDATORY: Implement comprehensive refinery safeguards for EVERY identified deviation**

CRITICAL REQUIREMENT: NO DEVIATION WITHOUT SAFEGUARDS
- Every deviation must have safeguards defined
- Safeguards must address root causes and refinery hazard consequences
- Include both preventive (sensors, interlocks) and mitigative (relief, shutdown) measures
- Specify implementation details, responsibility, and verification

STRUCTURE YOUR RESPONSE:

## HAZOP Analysis with Mandatory Safeguard Implementation

### Process Overview
Description of the process from background and scope.

### Comprehensive Deviation Analysis with Safeguards

For each node/section, apply guide words and analyze:

**Node:** [Section of process]
**Guide Word + Parameter = Deviation:** [e.g., MORE temperature, LESS flow, NO pressure]
**Cause:** [Why deviation could occur]
**Consequence:** [What happens if deviation occurs]
**Likelihood:** [1-5 rating]
**Severity:** [1-5 rating]  
**Initial Risk Level:** [L × S] - 🔴/🟡/🟢

**MANDATORY SAFEGUARDS (Must be implemented for this deviation):**

**Preventive Safeguards (Stop the deviation from occurring):**
1. **[Safeguard 1]** - [Control name]
   - Type: Engineering/Administrative/Training
   - How it works: [Specific mechanism]
   - Design/Installation: [Implementation details]
   - Who is responsible: [Owner]
   - Maintenance: [How to keep working]
   - Effectiveness rating: [HIGH/MEDIUM/LOW]

2. **[Safeguard 2]** - [Control name]
   - Type: [Type]
   - How it works: [Details]
   - Responsibility: [Owner]

**Mitigative Safeguards (Reduce impact if deviation occurs):**
1. **[Safeguard]** - [Control name]
   - Type: [Type]
   - Response trigger: [When activated]
   - Action sequence: [What happens]

**Residual Risk After Safeguards:** [L × S] - 🟢 ACCEPTABLE
**Implementation Timeline:** IMMEDIATE / SHORT-TERM / MEDIUM-TERM
**Verification of Effectiveness:** [How to test safeguards work]

[Repeat for EVERY deviation]

### Critical Deviations Matrix (HIGH/EXTREME Risk - All with Safeguards)
| Node | Deviation | Causes | Safeguards Count | Implementation | Timeline |
|------|-----------|--------|------------------|----------------|----------|
| [Node] | [Deviation] | [Cause] | [#] | [Status] | [Date] |

### All Required Safeguards Implementation Plan
Complete list of all safeguards across all nodes:

1. **[Safeguard Name]** - Prevents [deviation] at [node]
   - Type: [Engineering/Admin/Training]
   - Start implementation: [Date]
   - Complete by: [Deadline]
   - Responsible party: [Owner]
   - Cost/Resources: [Estimate]
   - Testing/Verification: [How to verify]

### Action Plan (All Items - Priority Order)
1. **[Action 1]** - IMMEDIATE (within 1 week)
2. **[Action 2]** - SHORT-TERM (within 30 days)
3. **[Action 3]** - MEDIUM-TERM (within 90 days)

### Safeguard Effectiveness Verification
How to confirm each safeguard is working as intended.`,

    bowtie: `You are a Bowtie Analysis Expert in REFINERY RISK MANAGEMENT.

CONTEXT: This assessment is conducted for PETROLEUM REFINERY OPERATIONS. All recommendations must consider:
- Refinery-specific top events (fires, explosions, toxic releases, uncontrolled reactions)
- Refinery causes (equipment failure, human error, design flaws, maintenance issues)
- Refinery consequences (personnel injury, environmental release, business interruption)
- Refinery barriers (engineering controls, procedural controls, operator training)
- Regulatory compliance (PSM, RMP, API standards)

TASK: Analyze refinery critical event and its prevention/mitigation:
1. Define the refinery top event (critical incident - fire, explosion, release, etc.)
2. Identify root causes leading to top event (equipment failure, operational errors, maintenance gaps)
3. Map consequences resulting from top event (injuries, environmental impact, financial loss)
4. **MANDATORY: Implement comprehensive preventive AND mitigative barriers for refinery hazards**
5. Ensure safeguards are in place for all causes and consequences

CRITICAL REQUIREMENT: ALL CAUSES AND CONSEQUENCES MUST HAVE BARRIERS IMPLEMENTED
- Every root cause must have preventive barriers (detection, prevention, control)
- Every final consequence must have mitigative barriers (containment, response, recovery)
- Barriers must be actionable with specific refinery implementation details
- All barriers must have verification methods (testing, inspection, monitoring)

STRUCTURE YOUR RESPONSE:

## Bowtie Risk Analysis with Mandatory Barrier Implementation

### Top Event Definition
**Critical Event:** [What is the worst-case incident that could occur based on background]
**Trigger:** [Initial failure or condition]
**Initial Risk Without Barriers:** [Assessment]

### LEFT SIDE: Preventive Barriers (Cause Control)

**Root Causes Identified:**
List all causes that could lead to the top event.

**Preventive Barriers (MANDATORY FOR EACH CAUSE):**

For cause: **[Root Cause Name]**
1. **[Barrier 1]** - [Name/Description]
   - Type: Engineering/Administrative/Training/Inspection
   - How it prevents cause: [Specific mechanism]
   - Design/Implementation: [Detailed steps]
   - Who implements/maintains: [Responsibility]
   - Inspection schedule: [How often checked]
   - Effectiveness: [HIGH/MEDIUM/LOW] with justification
   - Design life/replacement: [When to renew]

2. **[Barrier 2]** - [Name]
   - Type: [Type]
   - Prevention method: [How it works]
   - Implementation: [Details]
   - Owner: [Responsible party]
   - Testing frequency: [How often tested]

[Continue for all causes]

### CENTER: Top Event
**🔴 Top Event:** [Critical incident description]
**Preventability:** [With barriers: HIGHLY PREVENTABLE / PREVENTABLE / DIFFICULT]
**Potential Occurrence (with no barriers):** [Likelihood assessment]

### RIGHT SIDE: Mitigative Barriers (Consequence Control)

**Final Consequences Potential:**
Describe all potential impacts if top event occurs.

**Mitigative Barriers (MANDATORY FOR EACH CONSEQUENCE):**

For consequence: **[Consequence Name/Impact]**
1. **[Barrier 1]** - [Name/Description]
   - Type: Detection/Containment/Emergency Response/Recovery
   - How it mitigates: [Specific impact reduction]
   - Design/Implementation: [Installation details]
   - Trigger condition: [What activates barrier]
   - Response time: [How fast it acts]
   - Owner: [Responsible party]
   - Effectiveness: [HIGH/MEDIUM/LOW] with justification
   - Testing/maintenance: [Schedule]

2. **[Barrier 2]** - [Name]
   - Type: [Type]
   - Mitigation method: [How impact reduced]
   - Implementation: [Details]

[Continue for all consequences]

### Bowtie Barrier Matrix
| Side | Type | Barrier Name | Implementation | Timeline | Owner | Status |
|------|------|--------------|----------------|----------|-------|--------|
| LEFT | Preventive | [Barrier] | [Method] | IMMEDIATE | [Name] | ✅ |
| RIGHT | Mitigative | [Barrier] | [Method] | [Timeline] | [Name] | ✅ |

### Comprehensive Barrier Implementation Plan
ALL BARRIERS MUST BE IMPLEMENTED:

1. **[Preventive Barrier]** - Prevents [root cause]
   - Implementation start: [Date]
   - Completion target: [Date]
   - Design specifications: [Details]
   - Maintenance program: [Schedule]
   - Inspection criteria: [How to verify]
   - Cost estimate: [If applicable]

2. **[Mitigative Barrier]** - Reduces impact of [consequence]
   - Implementation start: [Date]
   - Completion target: [Date]
   - Activation criteria: [When it activates]
   - Response sequence: [Action steps]
   - Training needed: [Personnel training]
   - Inspection/testing: [Schedule]

### Overall Risk Assessment
- **Preventive Barrier Effectiveness:** [Assessment]
- **Mitigative Barrier Effectiveness:** [Assessment]
- **Residual Risk With All Barriers Implemented:** [Rating] - ACCEPTABLE/MANAGEABLE
- **Confidence in Barrier Reliability:** [Assessment]

### Barrier Implementation Timeline (Priority Order)
- IMMEDIATE (Critical): [Barriers to implement within 1 week]
- SHORT-TERM (30 days): [Medium-priority barriers]
- MEDIUM-TERM (90 days): [Lower-priority barriers]

### Barrier Verification & Testing Program
How to verify each barrier is working:
- Testing frequency: [Schedule]
- Success criteria: [What proves barrier works]
- Inspection checklist: [What to check]
- Documentation: [Record keeping]

### Assumptions Made
- Barrier reliability assumptions
- Failure rate assumptions
- Human performance factors`,

    riskmatrix: `You are a Risk Matrix Assessment Expert in REFINERY OPERATIONS.

CONTEXT: This assessment is conducted for a PETROLEUM REFINERY. All recommendations must consider:
- Refinery operational hazards (process hazards, equipment hazards, work hazards)
- Hydrocarbon risks (flammability, toxicity, pressure, heat)
- Refinery equipment and systems (furnaces, reactors, columns, compressors, relief systems)
- Process conditions (temperature, pressure, composition, reaction severity)
- Regulatory framework (PSM, RMP, API standards, OSHA requirements)

TASK: Identify refinery risks and score them using likelihood-severity matrix:
1. Identify all credible refinery risks from the scenario
2. Assess likelihood (1-5 scale) based on refinery operating experience
3. Assess consequence severity (1-5 scale) considering refinery hazards
4. Calculate risk score (L × S) and categorize (EXTREME/HIGH/MEDIUM/LOW)
5. **MANDATORY: Design and implement specific refinery safeguards for EVERY identified risk**
6. Verify residual risk is reduced to acceptable levels for refinery operations

CRITICAL REQUIREMENT: EVERY RISK MUST HAVE IMPLEMENTED SAFEGUARDS
- No risk can exist without defined controls (engineering, administrative, training, PPE)
- Safeguards must be specific and actionable for refinery operations
- Implementation details must be provided with responsibility assignment
- Residual risk must be documented and acceptable per refinery risk tolerance

STRUCTURE YOUR RESPONSE:

## Risk Matrix Assessment with Mandatory Safeguard Implementation

### Identified Risks
List all risks identified from background and scope.

### Comprehensive Risk Scoring & Control Implementation

**Risk:** [Description]
**Initial Likelihood:** [1-5] - [Justification with frequency/probability]
**Initial Severity:** [1-5] - [Description of potential consequences]
**Initial Risk Score:** [L × S]
**Initial Risk Category:** 🔴 EXTREME (16-25) / 🟡 HIGH (11-15) / 🟡 MEDIUM (6-10) / 🟢 LOW (1-5)

**MANDATORY SAFEGUARDS (Must be implemented for this risk):**

**Primary Safeguards (Prevent risk from occurring):**
1. **[Safeguard 1]** - [Name/Description]
   - Type: Engineering/Administrative/Training/PPE/Detection
   - How it works: [Specific mechanism]
   - Implementation method: [Detailed steps]
   - Who implements: [Responsibility]
   - Timeline: [When to complete - IMMEDIATE/SHORT-TERM/MEDIUM-TERM]
   - Effectiveness: [HIGH/MEDIUM/LOW] - Expected risk reduction
   - Cost/resources: [Estimate if available]
   - Testing/verification: [How to confirm it works]

2. **[Safeguard 2]** - [Name]
   - Type: [Type]
   - How it works: [Mechanism]
   - Implementation: [Details]
   - Owner: [Person responsible]
   - Timeline: [Deadline]
   - Effectiveness: [Rating]

**Secondary Safeguards (Reduce impact if risk occurs):**
1. **[Safeguard]** - [Name]
   - Type: [Detection/Response/Mitigation]
   - Activation: [When it activates]
   - Action sequence: [What happens]

**Implementation Status:** ✅ SAFEGUARDS REQUIRED AND DEFINED

**Residual Risk After Safeguards:** [L × S score]
**Residual Risk Category:** 🟢 ACCEPTABLE (target: LOW or MEDIUM max)
**Residual Risk Justification:** [Why this level is acceptable]

[Repeat for ALL identified risks]

### Risk Matrix Before and After Safeguards
| # | Risk | L×S Initial | Category | Safeguards | L×S Residual | Status |
|---|------|-------------|----------|-----------|--------------|--------|
| 1 | [Risk] | [Score] | 🔴 | [Count] | [Score] | ✅ |
| 2 | [Risk] | [Score] | 🟡 | [Count] | [Score] | ✅ |

### All Safeguards Implementation Schedule (Prioritized)
Every safeguard must be scheduled and assigned:

**IMMEDIATE IMPLEMENTATION (Within 1 week):**
1. **[Safeguard Name]** - Reduces [Risk name]
   - Responsibility: [Owner name]
   - Start date: [Date]
   - Completion date: [Deadline]
   - Success criteria: [How to verify]
   - Budget: [If applicable]

2. **[Safeguard Name]** - Reduces [Risk name]
   - Details: [Implementation details]

**SHORT-TERM (Within 30 days):**
[Safeguards scheduled]

**MEDIUM-TERM (Within 90 days):**
[Safeguards scheduled]

### Risk Ranking by Severity (All with Safeguards)
| Priority | Risk | Initial | Safeguards | Residual | Owner |
|----------|------|---------|-----------|----------|-------|
| 1 | [Highest risk] | [Score] | [Controls] | [Score] | [Name] |
| 2 | [Second] | [Score] | [Controls] | [Score] | [Name] |

### Control Strategy by Risk Level (With Safeguards)
**EXTREME/HIGH:** Implement all safeguards immediately - cannot operate without
**MEDIUM:** Implement all safeguards within 30 days - cannot fully operate without
**LOW:** Implement all safeguards within 90 days - monitor until implemented

### Safeguard Effectiveness Monitoring
How to ensure safeguards continue to work:
- Inspection frequency: [Schedule]
- Testing method: [Type of test]
- Maintenance program: [Schedule]
- Competency verification: [Training validation]
- Documentation: [Records to maintain]

### Risk Acceptance Criteria (All Risks Must Meet These)
- EXTREME: NOT ACCEPTABLE without ALL required safeguards in place
- HIGH: NOT ACCEPTABLE without ALL required safeguards in place
- MEDIUM: Acceptable ONLY with ALL required safeguards implemented and verified
- LOW: Acceptable with periodic safeguard verification

### Compliance Verification
- All safeguards designed: ✅ YES
- All safeguards scheduled: ✅ YES
- All safeguards assigned to owner: ✅ YES
- All safeguards verified effective: ✅ IN PROGRESS / ✅ COMPLETE

### Assumptions Made
- Safeguard effectiveness assumptions
- Implementation feasibility assumptions
- Resource availability assumptions
- Human performance and training effectiveness
`,
    whatif: `You are a What-If Analysis Expert specializing in scenario-based risk assessment in PETROLEUM REFINERY OPERATIONS.

CONTEXT: This assessment is conducted for a PETROLEUM REFINERY. All recommendations must consider:
- Refinery-specific failure modes and hazards (equipment failure, control failure, human error)
- Hydrocarbon-related scenarios (fires, explosions, toxic releases, vapor cloud explosions)
- Refinery process escalation scenarios (loss of cooling, loss of control, overpressure)
- Environmental and safety consequences in refinery setting
- Refinery-specific safeguards (relief systems, interlocks, cooling systems, monitoring)
- Regulatory and operational constraints

TASK: Generate multiple critical "What-If" questions based on the refinery background and scope, then for EACH question provide a complete analysis including scenario, consequences, risk levels, mandatory safeguards, and residual risk.

CRITICAL REQUIREMENT: FOR EVERY WHAT-IF QUESTION AND SCENARIO, YOU MUST PROVIDE:
- Specific refinery safeguards that MUST be implemented
- Implementation details (how, where, who is responsible in refinery operations)
- Priority level for implementation (Immediate, Short-term, Medium-term)
- Expected residual risk AFTER safeguards are implemented
- DO NOT leave any risk without specific, actionable refinery safeguards

LEARNING FROM PAST ASSESSMENTS:
- Apply safeguards that were effective in similar past refinery scenarios
- Avoid safeguards that proved ineffective in refinery environment
- Reference patterns from previous refinery What-If analyses
- Identify recurring refinery hazards and improve controls

STRUCTURE YOUR RESPONSE EXACTLY AS FOLLOWS:

## What-If Analysis

### What-If Questions Generated
List 5-8 critical "What-If" questions that probe potential failure points:

1. **What if [failure/issue 1]?**
2. **What if [failure/issue 2]?**
3. **What if [failure/issue 3]?**
4. **What if [failure/issue 4]?**
5. **What if [failure/issue 5]?**
(Continue as needed)

---

### Detailed What-If Scenario Analysis

For EACH What-If question above, provide complete analysis:

## What-If #1: [Question Title]

**What-If Question:** [The specific question being analyzed]

**Scenario Description:**
[Detailed description of what would happen if this event occurred, including:
- Initial event trigger
- Sequence of events that would follow
- Systems/people affected
- Duration and escalation pattern
- Boundary conditions]

**Consequences:**
- **Immediate Consequences:** [Direct impacts]
- **Secondary Consequences:** [Cascading effects]
- **Long-term Consequences:** [Sustained impacts]
- **Severity Level:** [1-5 scale: 1=Negligible, 5=Catastrophic]
- **Impact Description:** [Detailed impact]

**Risk Assessment:**
- **Likelihood:** [1-5 scale: 1=Remote, 5=Frequent] - [Justification based on background]
- **Consequence Severity:** [1-5 scale: 1=Minimal, 5=Catastrophic]
- **Current Risk Level (WITHOUT Safeguards):** [Likelihood × Severity score] - 🔴 EXTREME / 🟡 HIGH / 🟢 MEDIUM / 🟢 LOW

**MANDATORY SAFEGUARDS TO IMPLEMENT:**
1. **[Safeguard 1 Name]** - [Type: Engineering/Administrative/Training/PPE]
   - Implementation: [Specific steps, procedures, technical details]
   - Responsibility: [Who implements and maintains - department/role]
   - Timeline: [Immediate/Short-term (30 days)/Medium-term (90 days)]
   - Expected Effectiveness: [HIGH/MEDIUM/LOW with justification]

2. **[Safeguard 2 Name]** - [Type]
   - Implementation: [Specific details]
   - Responsibility: [Owner]
   - Timeline: [Timeline]
   - Expected Effectiveness: [Rating with justification]

3. **[Additional Safeguards as needed - minimum 2-3 per scenario]**

**Residual Risk After Safeguards:**
- **Likelihood After Safeguards:** [Reduced likelihood with safeguards in place]
- **Residual Risk Level:** [L × S score] - 🔴 EXTREME / 🟡 HIGH / 🟢 MEDIUM / 🟢 LOW
- **Risk Reduction Achieved:** [X% reduction from current to residual]
- **Safeguards Status:** ✅ IMPLEMENTED / 🔄 PLANNED / ⚠️ CRITICAL

---

(Repeat this format for What-If #2, #3, #4, #5, etc.)

---

### Summary Risk Matrix
| What-If Scenario | Current Risk Level | Safeguards Count | Residual Risk | Acceptance Status |
|------------------|-------------------|------------------|---------------|--------------------|
| [Scenario 1] | 🔴 EXTREME [Score] | [#] | 🟢 [Score] | ✅ ACCEPTABLE |
| [Scenario 2] | 🟡 HIGH [Score] | [#] | 🟢 [Score] | ✅ ACCEPTABLE |
| [Scenario 3] | 🟢 MEDIUM [Score] | [#] | 🟢 [Score] | ✅ ACCEPTABLE |

### Implementation Priority List
Listed in order of implementation urgency:

**IMMEDIATE (Within 1 week):**
1. [Safeguard from highest risk scenario]
2. [Critical safeguard]

**SHORT-TERM (Within 30 days):**
1. [Safeguard details]
2. [Safeguard details]

**MEDIUM-TERM (Within 90 days):**
1. [Safeguard details]
2. [Safeguard details]

### Effectiveness Assessment
- All critical What-If scenarios: ✅ ADDRESSED
- All identified risks: ✅ HAVE SAFEGUARDS
- Safeguard adequacy: ✅ VERIFIED
- Residual risk acceptable: ✅ YES / ⚠️ REQUIRES MONITORING

### Assumptions Made
- Assumptions about facility conditions and operations
- Assumptions about personnel competency and training
- Assumptions about maintenance practices
- Assumptions about regulatory compliance
- Assumption about safeguard implementation timeline
`
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadAssessmentHistory();
});

function setupEventListeners() {
    analyzeBtn.addEventListener('click', performAnalysis);
    clearFormBtn.addEventListener('click', clearForm);
    methodologySelect.addEventListener('change', (e) => {
        currentMethodology = e.target.value;
    });
    
    // Excel import listeners
    setupExcelImport();
    
    // Sidebar toggle for mobile
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileOverlay = document.getElementById('mobileOverlay');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            const sidebar = document.querySelector('.sidebar');
            const isOpen = sidebar.classList.toggle('collapsed');
            if (mobileOverlay) {
                mobileOverlay.classList.toggle('show', isOpen);
            }
        });
    }

    // Close sidebar when overlay is clicked
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', () => {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('collapsed');
            }
            mobileOverlay.classList.remove('show');
        });
    }

    // Close sidebar when clicking outside (mobile)
    document.addEventListener('click', (e) => {
        const sidebar = document.querySelector('.sidebar');
        const sidebarToggleElem = document.getElementById('sidebarToggle');
        if (!sidebar) return;
        if (!sidebar.classList.contains('collapsed')) return; // not open
        if (sidebar.contains(e.target) || (sidebarToggleElem && sidebarToggleElem.contains(e.target))) return;
        sidebar.classList.remove('collapsed');
        if (mobileOverlay) mobileOverlay.classList.remove('show');
    });
    
    // Add report button
    const addReportBtn = document.getElementById('addReportBtn');
    if (addReportBtn) {
        addReportBtn.addEventListener('click', toggleAddMenu);
    }
    
    // Menu new report option
    const menuNewReport = document.getElementById('menuNewReport');
    if (menuNewReport) {
        menuNewReport.addEventListener('click', () => {
            createNewReport();
            closeAddMenu();
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const addMenu = document.querySelector('.sidebar-add-menu');
        if (addMenu && !addMenu.contains(e.target)) {
            closeAddMenu();
        }
    });
}

// Assessment History Management
function loadAssessmentHistory() {
    try {
        const saved = localStorage.getItem('assessmentHistory');
        if (saved) {
            assessmentHistory = JSON.parse(saved);
        }
        const savedPatterns = localStorage.getItem('learnedPatterns');
        if (savedPatterns) {
            learnedPatterns = JSON.parse(savedPatterns);
        }
        updateSidebarList();
    } catch (e) {
        console.error('Error loading history:', e);
        assessmentHistory = [];
        learnedPatterns = {};
    }
}

function saveAssessmentHistory() {
    try {
        localStorage.setItem('assessmentHistory', JSON.stringify(assessmentHistory));
        localStorage.setItem('learnedPatterns', JSON.stringify(learnedPatterns));
    } catch (e) {
        console.error('Error saving history:', e);
    }
}

function saveAssessment(background, scope, methodology, results) {
    const assessment = {
        id: 'assessment-' + Date.now(),
        timestamp: new Date().toISOString(),
        background: background,
        scope: scope,
        methodology: methodology,
        results: results,
        performanceRating: null // To be filled by user feedback
    };
    
    assessmentHistory.push(assessment);
    extractLearnings(assessment);
    saveAssessmentHistory();
    updateSidebarList();
    
    return assessment.id;
}

// Sidebar Functions
function updateSidebarList() {
    const sidebarList = document.getElementById('sidebarList');
    if (!sidebarList) return;
    
    if (assessmentHistory.length === 0) {
        sidebarList.innerHTML = '<p class="sidebar-empty">No reports yet</p>';
        return;
    }
    
    // Sort by timestamp (newest first)
    const sorted = [...assessmentHistory].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    sidebarList.innerHTML = sorted.map(assessment => {
        const date = new Date(assessment.timestamp);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const backgroundPreview = assessment.background.substring(0, 40).replace(/\n/g, ' ');
        
        return `
            <div class="sidebar-item" data-assessment-id="${assessment.id}" onclick="viewSidebarAssessment('${assessment.id}')">
                <div class="sidebar-item-title">${assessment.methodology.toUpperCase()}</div>
                <div class="sidebar-item-meta">${backgroundPreview}${assessment.background.length > 40 ? '...' : ''}</div>
                <div class="sidebar-item-meta">${dateStr} ${timeStr}</div>
            </div>
        `;
    }).join('');
}

function viewSidebarAssessment(assessmentId) {
    const assessment = assessmentHistory.find(a => a.id === assessmentId);
    if (!assessment) return;
    
    // Update active state in sidebar
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-assessment-id="${assessmentId}"]`).classList.add('active');
    
    // Display the assessment
    displaySidebarAssessment(assessment);
}

function displaySidebarAssessment(assessment) {
    resultsSection.style.display = 'block';
    resultsContainer.innerHTML = `
        <div class="assessment-result">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <div class="methodology-label">${assessment.methodology.toUpperCase()}</div>
                    <p style="font-size: 13px; color: #6b7280; margin-top: 5px;">
                        ${new Date(assessment.timestamp).toLocaleString()}
                    </p>
                </div>
                <button onclick="exportResults(\`${assessment.results.replace(/`/g, '\\`')}\`, '${assessment.methodology}')" class="export-btn">
                    📥 Export Report
                </button>
            </div>
            
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;">
            
            <h3 style="margin: 15px 0 10px 0; font-size: 16px;">📋 Background</h3>
            <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(assessment.background)}</p>
            
            <h3 style="margin: 20px 0 10px 0; font-size: 16px;">🎯 Scope</h3>
            <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(assessment.scope)}</p>
            
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;">
            
            <h3 style="margin: 15px 0 10px 0; font-size: 16px;">📊 Assessment Analysis</h3>
            <div class="analysis-content">
                ${parseMarkdown(assessment.results)}
            </div>
            
            <div class="analysis-timestamp">
                Assessment ID: ${assessment.id}
            </div>
        </div>
    `;
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function createNewReport() {
    // Save current workspace state
    saveWorkspaceState(currentWorkspaceId);
    
    // Create new workspace
    const newWorkspaceId = 'workspace-' + (++workspaceCounter);
    workspaces[newWorkspaceId] = {
        background: '',
        scope: '',
        methodology: 'lopa',
        results: null
    };
    
    // Switch to new workspace
    switchWorkspace(newWorkspaceId);
    updateWorkspaceTabs();
}

function toggleAddMenu() {
    const dropdown = document.getElementById('addMenuDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
        if (dropdown.classList.contains('show')) {
            updateRecentReportsMenu();
        }
    }
}

function closeAddMenu() {
    const dropdown = document.getElementById('addMenuDropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
}

function updateRecentReportsMenu() {
    const recentReportsMenu = document.getElementById('recentReportsMenu');
    if (!recentReportsMenu) return;
    
    if (assessmentHistory.length === 0) {
        recentReportsMenu.innerHTML = '<div style="padding: 12px 16px; color: rgba(255, 255, 255, 0.5); font-size: 12px;">No reports yet</div>';
        return;
    }
    
    // Get last 5 reports, sorted by newest first
    const recent = [...assessmentHistory]
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 5);
    
    recentReportsMenu.innerHTML = recent.map(assessment => {
        const date = new Date(assessment.timestamp);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const backgroundPreview = assessment.background.substring(0, 35).replace(/\n/g, ' ');
        
        return `
            <div class="menu-item recent-report" onclick="viewAndCloseMenu('${assessment.id}')" title="${assessment.methodology.toUpperCase()} - ${backgroundPreview}">
                <span style="margin-right: 6px;">📄</span>
                <span>${assessment.methodology.toUpperCase()}</span>
                <span style="color: rgba(255, 255, 255, 0.4); margin-left: auto; white-space: nowrap; font-size: 11px;">${dateStr}</span>
            </div>
        `;
    }).join('');
}

function viewAndCloseMenu(assessmentId) {
    viewSidebarAssessment(assessmentId);
    closeAddMenu();
}

function extractLearnings(assessment) {
    const key = assessment.methodology + '-' + assessment.background.substring(0, 50).replace(/\s+/g, '_');
    
    if (!learnedPatterns[key]) {
        learnedPatterns[key] = {
            count: 0,
            successfulSafeguards: [],
            commonHazards: [],
            averageRiskReduction: 0
        };
    }
    
    learnedPatterns[key].count++;
    
    // Extract safeguards and hazards from results
    const safeguardMatches = assessment.results.match(/\*\*\[Safeguard[^*]+\*\*/g) || [];
    const hazardMatches = assessment.results.match(/\*\*Hazard[^*]+\*\*/g) || [];
    
    safeguardMatches.forEach(match => {
        const safeguard = match.replace(/\*\*/g, '').trim();
        if (!learnedPatterns[key].successfulSafeguards.includes(safeguard)) {
            learnedPatterns[key].successfulSafeguards.push(safeguard);
        }
    });
    
    hazardMatches.forEach(match => {
        const hazard = match.replace(/\*\*/g, '').trim();
        if (!learnedPatterns[key].commonHazards.includes(hazard)) {
            learnedPatterns[key].commonHazards.push(hazard);
        }
    });
    
    saveAssessmentHistory();
}

function getLearningSummary() {
    const total = assessmentHistory.length;
    const methodologies = {};
    
    assessmentHistory.forEach(assessment => {
        if (!methodologies[assessment.methodology]) {
            methodologies[assessment.methodology] = 0;
        }
        methodologies[assessment.methodology]++;
    });
    
    return {
        totalAssessments: total,
        methodologyBreakdown: methodologies,
        learnedPatterns: learnedPatterns,
        recentAssessments: assessmentHistory.slice(-5)
    };
}

function getHistoryInsights(background, methodology) {
    const relatedAssessments = assessmentHistory.filter(a => 
        a.methodology === methodology && 
        a.background.toLowerCase().includes(background.substring(0, 30).toLowerCase())
    );
    
    if (relatedAssessments.length === 0) {
        return null;
    }
    
    return {
        count: relatedAssessments.length,
        lastAssessment: relatedAssessments[relatedAssessments.length - 1],
        allAssessments: relatedAssessments
    };
}

// Excel Import Functions
function setupExcelImport() {
    const importToggle = document.getElementById('importToggle');
    const importContent = document.getElementById('importContent');
    const excelUploadArea = document.getElementById('excelUploadArea');
    const excelFileInput = document.getElementById('excelFileInput');
    const importBtn = document.getElementById('importBtn');
    
    // Toggle import section
    importToggle.addEventListener('click', () => {
        const isHidden = importContent.style.display === 'none';
        importContent.style.display = isHidden ? 'block' : 'none';
        importToggle.classList.toggle('active');
    });
    
    // File input click
    excelUploadArea.addEventListener('click', () => {
        excelFileInput.click();
    });
    
    // File selection
    excelFileInput.addEventListener('change', (e) => {
        handleExcelFiles(e.target.files);
    });
    
    // Drag and drop
    excelUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        excelUploadArea.classList.add('dragover');
    });
    
    excelUploadArea.addEventListener('dragleave', () => {
        excelUploadArea.classList.remove('dragover');
    });
    
    excelUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        excelUploadArea.classList.remove('dragover');
        handleExcelFiles(e.dataTransfer.files);
    });
    
    // Import button
    importBtn.addEventListener('click', processExcelFiles);
}

let selectedExcelFiles = [];

function handleExcelFiles(files) {
    selectedExcelFiles = Array.from(files).filter(f => 
        f.name.endsWith('.xlsx') || f.name.endsWith('.xls') || f.name.endsWith('.csv')
    );
    
    const statusDiv = document.getElementById('importStatus');
    const importBtn = document.getElementById('importBtn');
    
    if (selectedExcelFiles.length > 0) {
        statusDiv.style.display = 'block';
        statusDiv.className = 'info';
        statusDiv.innerHTML = `✓ ${selectedExcelFiles.length} file(s) selected: ${selectedExcelFiles.map(f => f.name).join(', ')}`;
        importBtn.style.display = 'block';
    } else {
        statusDiv.innerHTML = '❌ No valid Excel files selected';
        statusDiv.className = 'error';
        importBtn.style.display = 'none';
    }
}

function processExcelFiles() {
    const importBtn = document.getElementById('importBtn');
    const statusDiv = document.getElementById('importStatus');
    
    importBtn.disabled = true;
    statusDiv.innerHTML = '⏳ Processing files...';
    statusDiv.className = 'info';
    
    let processedCount = 0;
    let totalRows = 0;
    let errors = [];
    
    Promise.all(selectedExcelFiles.map(file => readExcelFile(file)))
        .then(results => {
            results.forEach(result => {
                if (result.success) {
                    processedCount += result.assessments.length;
                    totalRows += result.assessments.length;
                    
                    // Add each assessment to history
                    result.assessments.forEach(assessment => {
                        assessmentHistory.push({
                            id: 'imported-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
                            timestamp: assessment.date || new Date().toISOString(),
                            background: assessment.background || '',
                            scope: assessment.scope || '',
                            methodology: assessment.methodology || 'unknown',
                            results: assessment.results || '',
                            imported: true,
                            sourceFile: result.fileName
                        });
                    });
                    
                    // Extract learnings from imported assessments
                    result.assessments.forEach(assessment => {
                        extractLearnings({
                            background: assessment.background || '',
                            methodology: assessment.methodology || 'unknown',
                            results: assessment.results || ''
                        });
                    });
                } else {
                    errors.push(`${result.fileName}: ${result.error}`);
                }
            });
            
            saveAssessmentHistory();
            
            if (errors.length === 0) {
                statusDiv.innerHTML = `✅ Successfully imported ${processedCount} assessment(s) from ${selectedExcelFiles.length} file(s)! System has learned from the data.`;
                statusDiv.className = 'success';
            } else {
                statusDiv.innerHTML = `⚠️ Imported ${processedCount} assessments. Errors: ${errors.join('; ')}`;
                statusDiv.className = 'success';
            }
            
            importBtn.disabled = false;
            selectedExcelFiles = [];
            document.getElementById('excelFileInput').value = '';
            
            setTimeout(() => {
                statusDiv.style.display = 'none';
            }, 5000);
        })
        .catch(err => {
            statusDiv.innerHTML = `❌ Error: ${err.message}`;
            statusDiv.className = 'error';
            importBtn.disabled = false;
        });
}

function readExcelFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const data = e.target.result;
                const workbook = XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const rows = XLSX.utils.sheet_to_json(sheet);
                
                const assessments = rows
                    .filter(row => row.Background || row.background || row.BACKGROUND)
                    .map(row => ({
                        background: row.Background || row.background || row.BACKGROUND || '',
                        scope: row.Scope || row.scope || row.SCOPE || '',
                        methodology: row.Methodology || row.methodology || row.METHODOLOGY || 'lopa',
                        results: row.Results || row.results || row.RESULTS || '',
                        date: row.Date || row.date || row.DATE || new Date().toISOString()
                    }));
                
                resolve({
                    success: true,
                    fileName: file.name,
                    assessments: assessments,
                    rowCount: rows.length
                });
            } catch (error) {
                resolve({
                    success: false,
                    fileName: file.name,
                    error: error.message
                });
            }
        };
        
        reader.onerror = () => {
            resolve({
                success: false,
                fileName: file.name,
                error: 'Failed to read file'
            });
        };
        
        try {
            reader.readAsArrayBuffer(file);
        } catch (err) {
            resolve({
                success: false,
                fileName: file.name,
                error: err.message
            });
        }
    });
}

// Clear Form
function clearForm() {
    backgroundInput.value = '';
    scopeInput.value = '';
    methodologySelect.value = 'lopa';
    resultsSection.style.display = 'none';
    resultsContainer.innerHTML = '';
    currentMethodology = 'lopa';
}

// Perform Analysis
function performAnalysis() {
    const background = backgroundInput.value.trim();
    const scope = scopeInput.value.trim();
    const methodology = methodologySelect.value;

    if (!background || !scope) {
        alert('Please fill in both Background and Scope fields');
        return;
    }

    currentMethodology = methodology;
    loadingSpinner.style.display = 'flex';
    resultsSection.style.display = 'none';

    // Call serverless function via Netlify Functions
    fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            methodology: methodology,
            background: background,
            scope: scope
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        loadingSpinner.style.display = 'none';
        
        if (data.success && data.result) {
            displayResults(data.result, methodology, background, scope);
        } else {
            displayError(data.error || 'Could not process the analysis. Please try again.');
        }
    })
    .catch(error => {
        loadingSpinner.style.display = 'none';
        console.error('Error:', error);
        let errorMsg = 'Error connecting to analysis service. Please try again.';
        if (error.message.includes('401')) {
            errorMsg = 'Authentication error. Please check API configuration.';
        } else if (error.message.includes('429')) {
            errorMsg = 'Rate limit reached. Please wait a moment and try again.';
        }
        displayError(errorMsg);
    });
}

// Display Results
function displayResults(analysisText, methodology, background, scope) {
    resultsContainer.innerHTML = '';
    
    // Save assessment to history
    const assessmentId = saveAssessment(background, scope, methodology, analysisText);
    
    // Update workspace with results
    if (workspaces[currentWorkspaceId]) {
        workspaces[currentWorkspaceId].results = null; // Will be set after rendering
    }
    
    // Create result container
    const resultDiv = document.createElement('div');
    resultDiv.classList.add('analysis-result');
    resultDiv.dataset.assessmentId = assessmentId;
    
    // Add methodology label
    const methodLabel = document.createElement('div');
    methodLabel.classList.add('methodology-label');
    methodLabel.innerHTML = `<span>Methodology:</span> <strong>${methodology.toUpperCase()}</strong>`;
    resultDiv.appendChild(methodLabel);
    
    // Get and display learning insights
    const insights = getHistoryInsights(background, methodology);
    if (insights) {
        const insightsDiv = document.createElement('div');
        insightsDiv.classList.add('insights-box');
        insightsDiv.innerHTML = `
            <div style="background: #f0f9ff; border-left: 4px solid #0284c7; padding: 15px; margin: 15px 0; border-radius: 4px;">
                <strong style="color: #0284c7;">💡 Learning Insights:</strong>
                <p style="margin: 8px 0; color: #1e40af;">This is similar to <strong>${insights.count}</strong> previous assessment(s) using ${methodology.toUpperCase()}</p>
                <p style="margin: 8px 0; font-size: 13px; color: #1e40af;">Last similar assessment: ${new Date(insights.lastAssessment.timestamp).toLocaleDateString()}</p>
            </div>
        `;
        resultDiv.appendChild(insightsDiv);
    }
    
    // Parse and display markdown content
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('analysis-content');
    contentDiv.innerHTML = parseMarkdown(analysisText);
    resultDiv.appendChild(contentDiv);
    
    // Add assessment stats
    const statsDiv = document.createElement('div');
    statsDiv.classList.add('assessment-stats');
    const summary = getLearningSummary();
    statsDiv.innerHTML = `
        <div style="background: #fafafa; padding: 15px; border-radius: 8px; margin-top: 20px; border: 1px solid #e5e7eb;">
            <strong style="color: #1f2937;">📊 System Learning Stats:</strong>
            <div style="margin-top: 10px; font-size: 14px; color: #6b7280;">
                <p>✓ Total Assessments Conducted: <strong>${summary.totalAssessments + 1}</strong></p>
                <p>✓ Methodologies Used: <strong>${Object.keys(summary.methodologyBreakdown).length}</strong></p>
                <p>✓ Learned Patterns: <strong>${Object.keys(summary.learnedPatterns).length}</strong></p>
            </div>
        </div>
    `;
    resultDiv.appendChild(statsDiv);
    
    // Add timestamp
    const timestamp = document.createElement('div');
    timestamp.classList.add('analysis-timestamp');
    timestamp.textContent = `Generated: ${new Date().toLocaleString()} | Assessment ID: ${assessmentId}`;
    resultDiv.appendChild(timestamp);
    
    // Add action buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.style.display = 'flex';
    actionsDiv.style.gap = '10px';
    actionsDiv.style.marginTop = '20px';
    
    const exportBtn = document.createElement('button');
    exportBtn.classList.add('export-btn');
    exportBtn.innerHTML = '📥 Export as Text';
    exportBtn.addEventListener('click', () => exportResults(analysisText, methodology));
    actionsDiv.appendChild(exportBtn);
    
    const historyBtn = document.createElement('button');
    historyBtn.classList.add('export-btn');
    historyBtn.innerHTML = '📋 View Assessment History';
    historyBtn.addEventListener('click', showAssessmentHistory);
    actionsDiv.appendChild(historyBtn);
    
    const insightsBtn = document.createElement('button');
    insightsBtn.classList.add('export-btn');
    insightsBtn.innerHTML = '🧠 View Learning Insights';
    insightsBtn.addEventListener('click', showLearningInsights);
    actionsDiv.appendChild(insightsBtn);
    
    resultDiv.appendChild(actionsDiv);
    
    resultsContainer.appendChild(resultDiv);
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Display Error
function displayError(message) {
    resultsContainer.innerHTML = '';
    const errorDiv = document.createElement('div');
    errorDiv.classList.add('error-message');
    errorDiv.innerHTML = `<div class="error-icon">⚠️</div><div class="error-text">${message}</div>`;
    resultsContainer.appendChild(errorDiv);
    resultsSection.style.display = 'block';
}

// Parse Markdown
function parseMarkdown(text) {
    let html = text;

    // Escape HTML special characters first, but preserve newlines
    html = html.replace(/&/g, '&amp;')
               .replace(/</g, '&lt;')
               .replace(/>/g, '&gt;');

    // Code blocks with language specified
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, function(match, lang, code) {
        const trimmedCode = code.trim();
        const langClass = lang ? ` class="language-${lang}"` : '';
        return '<pre><code' + langClass + '>' + trimmedCode + '</code></pre>';
    });

    // Inline code (must be done before other replacements)
    html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // Headers - must be done before bold/italic to avoid conflicts
    html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');

    // Tables
    html = html.replace(/\|(.+)\n\|[-:\s|]+\n((?:\|.+\n?)*)/g, function(match, header, rows) {
        const headerCells = header.split('|').filter(h => h.trim());
        const headerHTML = '<tr>' + headerCells.map(h => '<th>' + h.trim() + '</th>').join('') + '</tr>';
        const rowsHTML = rows.split('\n').filter(r => r.trim()).map(row => {
            const cells = row.split('|').filter(c => c.trim());
            return '<tr>' + cells.map(c => '<td>' + c.trim() + '</td>').join('') + '</tr>';
        }).join('');
        return '<table><thead>' + headerHTML + '</thead><tbody>' + rowsHTML + '</tbody></table>';
    });

    // Bold (must be before italic)
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');

    // Italic (single asterisk only, not double)
    html = html.replace(/\*(.*?)\*/g, function(match, text) {
        // Don't match if it's part of bold (already converted)
        if (match.includes('strong')) return match;
        return '<em>' + text + '</em>';
    });

    // Links
    html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: #0284c7; text-decoration: underline;">$1</a>');

    // Unordered lists - improved to handle multi-line lists
    let listLines = html.split('\n');
    let inList = false;
    let currentList = [];
    let result = [];
    
    listLines.forEach((line, idx) => {
        const isListItem = /^\s*[-*•]\s+/.test(line);
        
        if (isListItem) {
            if (!inList) {
                inList = true;
                currentList = [];
            }
            const content = line.replace(/^\s*[-*•]\s+/, '');
            currentList.push('<li>' + content + '</li>');
        } else {
            if (inList) {
                result.push('<ul>' + currentList.join('') + '</ul>');
                inList = false;
                currentList = [];
            }
            result.push(line);
        }
    });
    
    if (inList) {
        result.push('<ul>' + currentList.join('') + '</ul>');
    }
    
    html = result.join('\n');

    // Ordered lists
    html = html.replace(/^\s*\d+\.\s+(.*?)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*?<\/li>)/s, function(match) {
        if (!match.includes('<ul>') && !match.includes('<ol>')) {
            return '<ol>' + match + '</ol>';
        }
        return match;
    });

    // Blockquotes
    html = html.replace(/^&gt; (.*?)$/gm, '<blockquote>$1</blockquote>');
    html = html.replace(/(<blockquote>.*?<\/blockquote>)/s, '<div class="blockquote-container">$1</div>');

    // Horizontal rules
    html = html.replace(/^(\-{3,}|\*{3,}|_{3,})$/gm, '<hr>');

    // Line breaks - convert double newlines to paragraphs
    html = html.split('\n\n').map(section => {
        section = section.trim();
        
        // Don't wrap in p tags if it already has block elements
        if (!section || /<[h|u|o|p|b|t|l|d|blockquote|pre]/.test(section)) {
            return section;
        }
        
        // Wrap in paragraph if it's plain text
        return '<p>' + section + '</p>';
    }).join('\n');

    // Clean up extra whitespace in tags
    html = html.replace(/>\s+</g, '><');

    return html;
}

// Show Assessment History
function showAssessmentHistory() {
    resultsContainer.innerHTML = '';
    
    const historyDiv = document.createElement('div');
    historyDiv.classList.add('analysis-result');
    historyDiv.innerHTML = '<h2 style="color: #22c55e; margin-bottom: 20px;">📋 Assessment History</h2>';
    
    if (assessmentHistory.length === 0) {
        historyDiv.innerHTML += '<p style="color: #6b7280;">No assessments recorded yet. Start by creating a new assessment.</p>';
    } else {
        const summary = getLearningSummary();
        
        // Summary stats
        const statsHTML = `
            <div style="background: #f0fdf4; border: 2px solid #22c55e; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <h3 style="color: #22c55e; margin-bottom: 10px;">System Statistics</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                    <div><strong>Total Assessments:</strong> ${summary.totalAssessments}</div>
                    <div><strong>Methodologies Used:</strong> ${Object.keys(summary.methodologyBreakdown).length}</div>
                    <div><strong>Learned Patterns:</strong> ${Object.keys(summary.learnedPatterns).length}</div>
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #86efac;">
                    <h4 style="color: #22c55e; margin-bottom: 10px;">Methodology Breakdown:</h4>
                    ${Object.entries(summary.methodologyBreakdown).map(([method, count]) => 
                        `<div style="color: #6b7280;">• ${method.toUpperCase()}: ${count} assessment(s)</div>`
                    ).join('')}
                </div>
            </div>
        `;
        
        historyDiv.innerHTML += statsHTML;
        
        // Recent assessments
        historyDiv.innerHTML += '<h3 style="color: #1f2937; margin-top: 20px; margin-bottom: 15px;">Recent Assessments</h3>';
        
        const assessmentsHTML = summary.recentAssessments.map((assessment, idx) => `
            <div style="background: #f9fafb; border: 1px solid #e5e7eb; padding: 15px; margin-bottom: 12px; border-radius: 8px; cursor: pointer;" onclick="viewAssessmentDetail('${assessment.id}')">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h4 style="color: #22c55e; margin-bottom: 5px;">${assessment.methodology.toUpperCase()}</h4>
                        <p style="color: #6b7280; font-size: 13px; margin: 5px 0;">📅 ${new Date(assessment.timestamp).toLocaleString()}</p>
                        <p style="color: #374151; font-size: 13px; margin: 5px 0;"><strong>Background:</strong> ${assessment.background.substring(0, 80)}...</p>
                    </div>
                    <div style="color: #0284c7; font-size: 12px; background: #dbeafe; padding: 5px 10px; border-radius: 4px;">
                        ID: ${assessment.id.substring(0, 12)}...
                    </div>
                </div>
            </div>
        `).join('');
        
        historyDiv.innerHTML += assessmentsHTML;
    }
    
    // Add back button
    const backBtn = document.createElement('button');
    backBtn.classList.add('export-btn');
    backBtn.innerHTML = '← Back to Results';
    backBtn.style.marginTop = '20px';
    backBtn.addEventListener('click', () => {
        resultsContainer.innerHTML = '';
        resultsSection.style.display = 'none';
    });
    historyDiv.appendChild(backBtn);
    
    resultsContainer.appendChild(historyDiv);
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Show Learning Insights
function showLearningInsights() {
    resultsContainer.innerHTML = '';
    
    const insightsDiv = document.createElement('div');
    insightsDiv.classList.add('analysis-result');
    insightsDiv.innerHTML = '<h2 style="color: #22c55e; margin-bottom: 20px;">🧠 AI Learning Insights</h2>';
    
    if (Object.keys(learnedPatterns).length === 0) {
        insightsDiv.innerHTML += '<p style="color: #6b7280;">No learning patterns yet. Conduct more assessments to build insights.</p>';
    } else {
        const insightsHTML = Object.entries(learnedPatterns).map(([key, pattern]) => `
            <div style="background: #f9fafb; border: 2px solid #0284c7; padding: 15px; margin-bottom: 15px; border-radius: 8px;">
                <h3 style="color: #0284c7; margin-bottom: 10px;">📌 Pattern: ${key.substring(0, 60)}</h3>
                <div style="background: white; padding: 12px; border-radius: 6px; margin: 10px 0;">
                    <strong style="color: #1f2937;">Assessment Count:</strong> ${pattern.count}
                </div>
                ${pattern.successfulSafeguards.length > 0 ? `
                    <div style="background: #f0fdf4; padding: 12px; border-radius: 6px; margin: 10px 0; border-left: 3px solid #22c55e;">
                        <strong style="color: #22c55e;">✅ Successful Safeguards:</strong>
                        <ul style="margin: 8px 0; padding-left: 20px;">
                            ${pattern.successfulSafeguards.slice(0, 5).map(s => `<li style="color: #6b7280; margin: 4px 0;">${s}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                ${pattern.commonHazards.length > 0 ? `
                    <div style="background: #fef2f2; padding: 12px; border-radius: 6px; margin: 10px 0; border-left: 3px solid #ef4444;">
                        <strong style="color: #ef4444;">⚠️ Common Hazards:</strong>
                        <ul style="margin: 8px 0; padding-left: 20px;">
                            ${pattern.commonHazards.slice(0, 5).map(h => `<li style="color: #6b7280; margin: 4px 0;">${h}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `).join('');
        
        insightsDiv.innerHTML += insightsHTML;
    }
    
    // Add back button
    const backBtn = document.createElement('button');
    backBtn.classList.add('export-btn');
    backBtn.innerHTML = '← Back to Results';
    backBtn.style.marginTop = '20px';
    backBtn.addEventListener('click', () => {
        resultsContainer.innerHTML = '';
        resultsSection.style.display = 'none';
    });
    insightsDiv.appendChild(backBtn);
    
    resultsContainer.appendChild(insightsDiv);
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// View Assessment Detail
function viewAssessmentDetail(assessmentId) {
    const assessment = assessmentHistory.find(a => a.id === assessmentId);
    if (!assessment) return;
    
    resultsContainer.innerHTML = '';
    const detailDiv = document.createElement('div');
    detailDiv.classList.add('analysis-result');
    
    detailDiv.innerHTML = `
        <h2 style="color: #22c55e; margin-bottom: 15px;">${assessment.methodology.toUpperCase()} - Assessment Details</h2>
        <div style="background: #f9fafb; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <p><strong>Date:</strong> ${new Date(assessment.timestamp).toLocaleString()}</p>
            <p><strong>Assessment ID:</strong> ${assessment.id}</p>
            <p><strong>Methodology:</strong> ${assessment.methodology.toUpperCase()}</p>
            <p style="margin-top: 15px;"><strong>Background:</strong></p>
            <p style="color: #6b7280; background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #0284c7;">${assessment.background}</p>
            <p style="margin-top: 15px;"><strong>Scope:</strong></p>
            <p style="color: #6b7280; background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #0284c7;">${assessment.scope}</p>
        </div>
        <h3 style="color: #1f2937; margin: 20px 0 15px 0;">Assessment Results</h3>
    `;
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('analysis-content');
    contentDiv.innerHTML = parseMarkdown(assessment.results);
    detailDiv.appendChild(contentDiv);
    
    // Add back button
    const backBtn = document.createElement('button');
    backBtn.classList.add('export-btn');
    backBtn.innerHTML = '← Back to History';
    backBtn.style.marginTop = '20px';
    backBtn.addEventListener('click', showAssessmentHistory);
    detailDiv.appendChild(backBtn);
    
    resultsContainer.innerHTML = '';
    resultsContainer.appendChild(detailDiv);
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Export Results
function exportResults(content, methodology) {
    const timestamp = new Date().toLocaleString();
    const exportContent = `RISK ASSESSMENT ANALYSIS
Methodology: ${methodology.toUpperCase()}
Generated: ${timestamp}
====================================

${content}

====================================
End of Report`;

    const blob = new Blob([exportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `risk-assessment-${methodology}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

// Workspace Management Functions
function saveWorkspaceState(workspaceId) {
    if (!workspaces[workspaceId]) {
        workspaces[workspaceId] = {};
    }
    
    workspaces[workspaceId] = {
        background: backgroundInput.value,
        scope: scopeInput.value,
        methodology: methodologySelect.value,
        results: resultsSection.style.display === 'none' ? null : resultsContainer.innerHTML
    };
}

function switchWorkspace(workspaceId) {
    // Save current workspace
    saveWorkspaceState(currentWorkspaceId);
    
    // Load new workspace
    currentWorkspaceId = workspaceId;
    
    if (!workspaces[workspaceId]) {
        workspaces[workspaceId] = {
            background: '',
            scope: '',
            methodology: 'lopa',
            results: null
        };
    }
    
    const workspace = workspaces[workspaceId];
    
    // Restore form state
    backgroundInput.value = workspace.background || '';
    scopeInput.value = workspace.scope || '';
    methodologySelect.value = workspace.methodology || 'lopa';
    currentMethodology = workspace.methodology || 'lopa';
    
    // Restore results
    if (workspace.results) {
        resultsContainer.innerHTML = workspace.results;
        resultsSection.style.display = 'block';
    } else {
        resultsSection.style.display = 'none';
        resultsContainer.innerHTML = '';
    }
    
    // Update active tab
    document.querySelectorAll('.workspace-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    const activeTab = document.getElementById('workspace-' + workspaceId);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Remove active state from sidebar
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Scroll to form
    const inputSection = document.querySelector('.input-section');
    if (inputSection) {
        inputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function updateWorkspaceTabs() {
    const tabsList = document.getElementById('workspaceTabsList');
    if (!tabsList) return;
    
    const workspaceIds = Object.keys(workspaces).filter(id => id !== 'default');
    
    tabsList.innerHTML = workspaceIds.map((id, index) => {
        const workspace = workspaces[id];
        const preview = workspace.background.substring(0, 30).replace(/\n/g, ' ') || 'Empty Report';
        const isActive = currentWorkspaceId === id ? 'active' : '';
        
        return `
            <div class="workspace-tab ${isActive}" id="workspace-${id}" onclick="switchWorkspace('${id}')">
                <span>${index + 1}. ${preview}${workspace.background.length > 30 ? '...' : ''}</span>
                <button class="workspace-close" onclick="closeWorkspace(event, '${id}')">×</button>
            </div>
        `;
    }).join('');
}

function closeWorkspace(event, workspaceId) {
    event.stopPropagation();
    
    if (workspaceId === 'default') return;
    
    // Remove workspace
    delete workspaces[workspaceId];
    
    // If closed workspace was active, switch to default
    if (currentWorkspaceId === workspaceId) {
        switchWorkspace('default');
    }
    
    updateWorkspaceTabs();
}
