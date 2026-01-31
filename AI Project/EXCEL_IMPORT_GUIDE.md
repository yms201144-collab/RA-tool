# Excel Import Template Guide

## How to Prepare Your Excel File for Import

### Required Columns:
Your Excel file should contain the following columns:

| Column | Description | Example |
|--------|-------------|---------|
| **Background** | Description of the process, equipment, or scenario | "Chemical transfer operation using 50L reactor with caustic soda" |
| **Scope** | Define what aspects are being assessed | "Startup procedure, pressure relief, operator safety" |
| **Methodology** | Assessment methodology used | "lopa", "hazid", "jsa", "hazop", "bowtie", or "riskmatrix" |
| **Results** | The assessment results or findings | "Full assessment with identified safeguards and risk levels" |
| **Date** (Optional) | Date of assessment | "2025-01-15" or "1/15/2025" |

### Example Excel File Structure:

```
| Background | Scope | Methodology | Results | Date |
|------------|-------|-------------|---------|------|
| Reactor cooling system with glycol coolant at 80°C | Evaluate temperature control failure scenario | lopa | Hazard: Temperature rise above 90°C. Likelihood: 3. Severity: 4. Risk: 12 - HIGH. Safeguards: Temperature sensor, alarm, manual cooling valve. | 2025-01-20 |
| Pump maintenance on pressurized line | Assess lockout/tagout procedures | jsa | Step 1: Isolate pump - requires energy isolation and verification | 2025-01-18 |
| Storage tank drain operation | Identify all hazards and controls | hazid | Hazard 1: Spillage of flammable liquid. Safeguards: Secondary containment, absorbent pads. | 2025-01-17 |
```

### Column Name Variations:
The system accepts these column name variations (case-insensitive):
- Background, background, BACKGROUND
- Scope, scope, SCOPE
- Methodology, methodology, METHODOLOGY
- Results, results, RESULTS
- Date, date, DATE

### How to Create and Use:

#### **Step 1: Prepare Your Data**
1. Open Excel or Google Sheets
2. Create columns: Background, Scope, Methodology, Results, Date
3. Enter one assessment per row
4. Save as .xlsx or .xls file

#### **Step 2: Upload to System**
1. In the application, click "📊 Import Historical Data from Excel"
2. Click or drag Excel files into the upload area
3. Click "✅ Import Data"
4. System will process and learn from your data

#### **Step 3: System Learns**
- All imported assessments are added to the history
- Patterns are automatically extracted
- System uses this knowledge for future assessments

### What the System Learns:

✅ **Successful Safeguards** - Identifies which controls are most effective
✅ **Common Hazards** - Recognizes recurring risks across assessments
✅ **Best Practices** - Builds knowledge of effective risk management
✅ **Methodology Patterns** - Learns what methodologies work best for different scenarios

### Tips for Best Results:

- **Detailed Descriptions** - More detailed background helps pattern recognition
- **Complete Results** - Include full assessment results, not just summaries
- **Consistent Methodology** - Use consistent naming for methodologies
- **Clear Safeguards** - Explicitly mention safeguards in the Results column
- **Quantity** - More assessments = better learning. Aim for 10+ for meaningful patterns

### Troubleshooting:

| Issue | Solution |
|-------|----------|
| File not being recognized | Ensure file is .xlsx, .xls, or .csv format |
| No data being imported | Check that Background column exists and has values |
| Wrong data being imported | Verify column names match the required format |
| Missing date | System will use current date if Date column is empty |

### Sample File Download:

Create a file named `sample-assessments.xlsx` with this structure:

```
Background,Scope,Methodology,Results,Date
"Crude oil distillation column operation at 100-200°C","Evaluate temperature control and pressure relief","lopa","Scenario: Temperature rise to 220°C. Likelihood: 2. Severity: 5. Risk: 10 (MEDIUM). Safeguards: Temperature sensor, alarm system, pressure relief valve, emergency cooling water.",2025-01-20
"Pump maintenance on caustic soda transfer line","Assess lockout/tagout and energy isolation procedures","jsa","Step 1: Isolate pump - Hazard: Pressurized line. Safeguard: Manual isolation valve and bleed. Step 2: Remove bolts - Hazard: Chemical exposure. PPE: Full body suit + respirator.",2025-01-19
"Hydrogen generation process safety assessment","Identify all hazards related to hydrogen accumulation and handling","hazid","Hazard 1: Hydrogen gas accumulation. Consequence: Explosion risk. Safeguards: Ventilation system, grounding, spark detection. Hazard 2: High pressure (5 bar). Consequence: Rupture. Safeguards: Pressure relief valve, pressure gauge.",2025-01-18
```

Once imported, the system will have comprehensive historical data to learn from and provide better recommendations for future assessments!
