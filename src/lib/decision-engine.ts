export type Decision = 'REPLY_NOW' | 'WAIT' | 'DO_NOT_REPLY';

export interface AnalysisResult {
    tone: string;
    intent: string;
    signals: string[];
    risk_score: number;
    risk_factors: string[];
    explanation: string;
}

export interface DecisionResult {
    action: Decision;
    recommended_wait_minutes?: number;
    explanation: string[];
}

export function makeDecision(analysis: AnalysisResult, context: string): DecisionResult {
    const { tone, intent, risk_score } = analysis;

    // Default
    let action: Decision = 'REPLY_NOW';
    let waitTime = 0;
    let explanation: string[] = [];

    // High Risk Rules
    if (risk_score > 80) {
        action = 'WAIT';
        waitTime = 60 * 2; // 2 hours
        explanation.push("Risk is high. Emotions might be volatile.");
        explanation.push("Waiting allows you to cool down and them to reflect.");
    }

    // Hostile Tone
    if (tone === 'hostile' || tone === 'cold') {
        if (context === 'conflict') {
            action = 'WAIT';
            waitTime = 60;
            explanation.push("They are agitated. Don't fuel the fire immediately.");
        } else {
            explanation.push("Their tone is off. Tread carefully.");
        }
    }

    // "Chasing" Prevention
    if (intent === 'busy' || intent === 'rejecting') {
        if (risk_score > 50) {
            action = 'DO_NOT_REPLY';
            explanation.push("They are pulling away. Double-texting now will look desperate.");
        } else {
            action = 'WAIT';
            waitTime = 30; // 30 mins
            explanation.push("Give them space. Don't be too available.");
        }
    }

    // Ghosting Context
    if (context === 'ghosted') {
        action = 'DO_NOT_REPLY';
        explanation.push("If they haven't replied, sending another message rarely helps.");
        explanation.push("Exception: One 'clean slate' message after 7 days.");
    }

    // Good Vibes
    if (tone === 'warm' || tone === 'enthusiastic' || tone === 'flirty') {
        action = 'REPLY_NOW';
        explanation.push("Energy is good! Keep the momentum.");
    }

    return {
        action,
        recommended_wait_minutes: waitTime,
        explanation
    };
}
