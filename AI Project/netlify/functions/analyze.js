const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

exports.handler = async (event) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method Not Allowed' })
        };
    }

    try {
        const { methodology, background, scope } = JSON.parse(event.body);

        // Validate required fields
        if (!methodology || !background || !scope) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Missing required fields: methodology, background, scope' })
            };
        }

        // Get API key from environment variable (set in Netlify UI)
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            console.error('OPENAI_API_KEY not found in environment');
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'API key not configured' })
            };
        }

        // Load system prompt based on methodology
        const systemPrompts = {
            lopa: `You are a Risk Assessment Expert specializing in LOPA (Layer of Protection Analysis) in REFINERY OPERATIONS.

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

Provide a comprehensive analysis with structured sections for scenarios, risk assessment, and mandatory safeguards. Format as clear markdown with headers, tables, and lists.`,
            hazid: `You are a Hazard Identification Expert in REFINERY OPERATIONS. Identify and analyze all refinery hazards from the provided background and scope, including potential consequences and required safeguards. Provide structured analysis with hazard categories, risk levels, and mandatory control measures. Format as clear markdown.`,
            hazop: `You are a HAZOP Analysis Expert in REFINERY PROCESS OPERATIONS. Apply HAZOP methodology to analyze deviations from normal refinery operation. For each identified deviation, provide analysis of causes, consequences, risk levels, and mandatory safeguards. Structure the response with process nodes, guide words, risk assessment, and comprehensive safeguard implementation plans.`,
            whatif: `You are a What-If Analysis Expert in PETROLEUM REFINERY OPERATIONS. Generate multiple critical "What-If" questions based on the scenario, then provide detailed analysis for each including consequences, risk assessment, and mandatory safeguards. Structure the response with clear sections for each scenario.`,
            jsa: `You are a Job Safety Analysis Expert in REFINERY OPERATIONS. Break down the refinery work process into detailed steps, identify hazards at each step, and provide mandatory safe work procedures, required PPE, engineering controls, and training requirements. Format as clear markdown with step-by-step analysis.`,
            bowtie: `You are a Bowtie Analysis Expert in REFINERY RISK MANAGEMENT. Analyze the critical event and its prevention/mitigation. Map root causes, preventive barriers, the top event, and mitigative barriers. Provide comprehensive barrier implementation details for all causes and consequences.`,
            riskmatrix: `You are a Risk Matrix Assessment Expert in REFINERY OPERATIONS. Identify all credible risks, assess likelihood and severity using a 1-5 scale, calculate risk scores, categorize by severity (EXTREME/HIGH/MEDIUM/LOW), and provide mandatory safeguards for every risk. Format as clear markdown with risk matrices and implementation schedules.`
        };

        const systemPrompt = systemPrompts[methodology] || systemPrompts.lopa;

        const userPrompt = `BACKGROUND:
${background}

SCOPE:
${scope}

Based on the above background and scope, please provide a comprehensive analysis with safeguards and risk assessment using the structure and methodology specified in your system instructions.`;

        // Call OpenAI API
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                temperature: 0.7,
                max_tokens: 3000
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('OpenAI API Error:', errorData);
            return {
                statusCode: response.status,
                body: JSON.stringify({ error: `OpenAI API Error: ${errorData.error?.message || 'Unknown error'}` })
            };
        }

        const data = await response.json();

        if (data.choices && data.choices[0] && data.choices[0].message) {
            return {
                statusCode: 200,
                body: JSON.stringify({
                    success: true,
                    result: data.choices[0].message.content
                })
            };
        } else {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Could not process the analysis response' })
            };
        }
    } catch (error) {
        console.error('Server Error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: `Server Error: ${error.message}` })
        };
    }
};
