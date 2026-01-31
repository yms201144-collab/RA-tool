# Risk Assessment Tool - Learning System Documentation

## 🧠 Learning & Memory Features

The Risk Assessment Tool now keeps comprehensive records of every assessment and uses machine learning to improve future assessments.

### Key Features:

#### 1. **Assessment History**
- Automatically saves every assessment conducted
- Includes: Background, Scope, Methodology, Results, and Timestamp
- Unique Assessment IDs for tracking
- Stored locally in browser (localStorage)

#### 2. **Pattern Recognition**
The system learns from past assessments by:
- **Identifying successful safeguards** - Learns which controls work best
- **Recognizing common hazards** - Identifies recurring risks across assessments
- **Extracting best practices** - Builds a knowledge base of effective risk controls
- **Analyzing patterns** - Groups similar assessments and finds trends

#### 3. **Intelligent Suggestions**
When conducting new assessments, the system:
- Displays "Learning Insights" showing similar past assessments
- Shows how many times a similar scenario has been analyzed before
- References learned patterns in the AI prompt for smarter recommendations
- Suggests safeguards that proved effective in similar situations

#### 4. **Statistical Insights**
Track and view:
- Total assessments conducted
- Methodology usage breakdown
- Learned patterns and their effectiveness
- Recent assessment history
- Common hazards and successful safeguards per pattern

### How the Learning Works:

```
New Assessment
    ↓
AI Analysis (considers past learnings)
    ↓
Results Generated & Displayed
    ↓
Assessment Saved to History
    ↓
Patterns Extracted & Stored
    ↓
System Learns for Future Assessments
```

### Viewing Your Learning Data:

#### **Assessment History**
1. After generating an assessment, click "📋 View Assessment History"
2. See all past assessments with:
   - Date and time
   - Methodology used
   - Background summary
   - Assessment ID

#### **Learning Insights**
1. After generating an assessment, click "🧠 View Learning Insights"
2. View:
   - Patterns the system has learned
   - Count of similar assessments
   - Successful safeguards for each pattern
   - Common hazards identified

#### **Detailed Assessment Review**
1. Click on any assessment in history to view full details
2. See original background and scope
3. Review complete assessment results
4. Compare with other similar assessments

### Data Storage:

All learning data is stored locally in your browser:
- **assessmentHistory** - Complete record of all assessments
- **learnedPatterns** - Extracted patterns and insights

Data persists between browser sessions automatically.

### Benefits:

✅ **Improved Recommendations** - AI learns what safeguards work best
✅ **Faster Assessments** - Suggests proven controls from experience
✅ **Better Risk Management** - Identifies recurring hazards early
✅ **Institutional Knowledge** - Captures expertise over time
✅ **Compliance Tracking** - Complete audit trail of all assessments
✅ **Performance Improvement** - System gets smarter with each use

### Example Workflow:

1. **First Assessment**: Analyze reactor cooling failure
   - System identifies safeguards
   - Results are saved
   - Pattern created

2. **Similar Assessment**: Analyze another reactor issue
   - System recognizes as similar to past assessment
   - Shows "This is similar to 1 previous assessment"
   - Suggests proven safeguards from first assessment
   - Adds to learned pattern

3. **View Insights**: Check what you've learned
   - See 2 reactor-related assessments conducted
   - View safeguards that worked best
   - Identify common hazards in reactor systems
   - Use this knowledge for future assessments

### Reset/Clear Data:

To clear all learning data (browser console):
```javascript
localStorage.clear();
location.reload();
```

---

## 📊 Excel Import Feature

### Import Historical Assessments

The system can now learn from Excel files containing past assessment data:

**Step 1: Prepare Excel File**
Create a file with these columns:
- Background: Process/scenario description
- Scope: Assessment scope
- Methodology: lopa, hazid, jsa, hazop, bowtie, or riskmatrix
- Results: Assessment results/findings
- Date: Assessment date (optional)

**Step 2: Import Files**
1. Click "📊 Import Historical Data from Excel"
2. Drag Excel files or click to select
3. Click "✅ Import Data"
4. System processes and learns instantly

**Step 3: System Learns**
- All imported assessments added to history
- Patterns extracted automatically
- Knowledge applied to future assessments

**Benefits:**
✅ Instantly load years of historical assessments
✅ Build comprehensive knowledge base
✅ Improve recommendations based on past data
✅ Track assessment trends over time
✅ Maintain audit trail of all assessments

See [EXCEL_IMPORT_GUIDE.md](EXCEL_IMPORT_GUIDE.md) for detailed instructions and examples.

**Note:** All data is stored locally in your browser. Clear your browser data/cache to reset the learning system.
