import axios from 'axios';

/**
 * Context for milestone generation
 */
export interface MilestoneContext {
  serviceName?: string;
  serviceId?: string;
  totalBudget: number;
  duration: number; // in days
  startDate?: Date;
  
  // General properties
  propertyType?: string;
  area?: string;
  scope?: string;
  requirements?: string;
  complexity?: string;
  
  // Service-specific properties
  projectType?: string;
  floors?: string;
  installationType?: string;
  capacity?: string;
  gridType?: string;
  developmentType?: string;
  scale?: string;
  units?: string;
  consultingType?: string;
  engagementModel?: string;
  deliverables?: string;
  industryType?: string;
  productionCapacity?: string;
  cropType?: string;
  soilType?: string;
  automationLevel?: string;
  eventType?: string;
  attendees?: string;
  venue?: string;
  
  // Legacy properties for backward compatibility
  projectDetails?: string;
  questions?: Array<{ question: string; answer: string }>;
  location?: any;
  estimatedScope?: string;
  inspectionNotes?: Array<{ question: string; answer: string }>;
  milestonesCount?: number;
  endDate?: Date;
  
  // Any additional properties
  [key: string]: any;
}

/**
 * Generated milestone structure
 */
export interface GeneratedMilestone {
  title: string;
  description: string;
  percentageOfTotal: number;
  estimatedDuration: number;
  completionPercentage: number;
  qualityChecks: string[];
}

/**
 * BaseAgent - Abstract base class for all service-specific AI agents
 */
export abstract class BaseAgent {
  private apiKey: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || '';
    // Using streamGenerateContent endpoint as shown in Postman
    this.apiUrl = 'https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash-lite:streamGenerateContent';
    
    if (!this.apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not set');
    }
  }

  /**
   * Call Gemini API directly - matching Postman format
   */
  private async callGeminiAPI(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        `${this.apiUrl}?key=${this.apiKey}`,
        {
          contents: [{
            role: "user",
            parts: [{
              text: prompt
            }]
          }]
        },
        {
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );

      // Extract text from the response (streaming API may return array or single object)
      let fullText = '';
      
      if (Array.isArray(response.data)) {
        // Handle array of chunks
        for (const chunk of response.data) {
          const text = chunk?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            fullText += text;
          }
        }
      } else {
        // Handle single response object
        fullText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      }

      if (!fullText) {
        console.error('Full API Response:', JSON.stringify(response.data, null, 2));
        throw new Error('No content in API response');
      }
      
      return fullText;
    } catch (error: any) {
      console.error('Gemini API Error:', error.response?.data || error.message);
      throw new Error(`Failed to generate content: ${error.message}`);
    }
  }

  /**
   * Returns a standardized instruction to ensure all details are based on the Indian context.
   */
  protected getIndiaInstruction(): string {
    return "This project is executed in India. Please ensure that all information, numbers, and values (e.g., currency in INR, dates, locations, etc.) are specific to the Indian context.";
  }

  /**
   * Extract JSON from AI response
   */
  protected extractJson = (text: string) => {
    const pattern = /```json(.*?)```/gs;
    const matches = text.match(pattern);

    try {
      return (
        matches?.map((match: string) => {
          const jsonStr = match.replace(/```json|```/g, "").trim();
          return JSON.parse(jsonStr);
        }) ?? []
      );
    } catch (error) {
      throw new Error(`Failed to parse JSON from response: ${text}`);
    }
  };

  /**
   * Generate the prompt content for milestone generation
   * Subclasses must implement this method
   */
  protected abstract getMilestonesPromptContent(context: MilestoneContext): string;

  /**
   * Generate milestones based on context using AI
   */
  async generateMilestones(context: MilestoneContext) {
    const questionsAndAnswers = context.questions
      ? context.questions.map((qa) => `Q: ${qa.question}\nA: ${qa.answer}`).join("\n\n")
      : "";

    const inspectionDetails = context.inspectionNotes
      ? `\nInspection Notes:\n${context.inspectionNotes
          .map((note) => `Q: ${note.question}\nA: ${note.answer}`)
          .join("\n\n")}`
      : "";

    const prompt = `${this.getMilestonesPromptContent(context)}
${this.getIndiaInstruction()}

Project Context:
${questionsAndAnswers}
${inspectionDetails}

Project Details:
- Total Budget: ₹${context.totalBudget.toLocaleString('en-IN')}
- Duration: ${context.duration} days
- Project Scope: ${context.estimatedScope || context.scope || 'Not specified'}
- Location: ${JSON.stringify(context.location || 'Not specified')}
${context.startDate ? `- Start Date: ${context.startDate}` : ''}
${context.endDate ? `- End Date: ${context.endDate}` : ''}
${context.milestonesCount ? `- No of milestones: ${context.milestonesCount}` : ''}
${context.requirements ? `- Requirements: ${context.requirements}` : ''}
${context.area ? `- Area: ${context.area}` : ''}`;

    const response = await this.callGeminiAPI(prompt);
    return this.extractJson(response);
  }

  async formatText(context: {
    originalText: string;
    maxCharacters: number;
    instruction: string;
  }) {
    const prompt = `As a professional text formatter, your task is to:
    1. ${context.instruction}
    2. Ensure the output is no longer than ${context.maxCharacters} characters
    3. Maintain professional tone and correct any grammar/spelling

    Original text:
    "${context.originalText}"

    Respond in JSON format:
    {
      "text": "formatted text here"
    }`;

    const response = await this.callGeminiAPI(prompt);
    const formattedResponse = this.extractJson(response)[0];

    // Validate character length
    if (formattedResponse.text.length > context.maxCharacters) {
      throw new Error(
        `Formatted text exceeds maximum length of ${context.maxCharacters} characters`
      );
    }

    return formattedResponse;
  }
}