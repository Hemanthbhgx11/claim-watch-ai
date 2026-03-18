export interface Claim {
  id: string;
  policyholderName: string;
  policyNumber: string;
  incidentDate: string;
  claimAmount: number;
  incidentDescription: string;
  images: string[]; // Base64 encoded images
  status: 'pending' | 'analyzing' | 'completed';
  analysisResult?: FraudAnalysisResult;
}

export interface FraudAnalysisResult {
  fraudProbability: number; // 0 to 100
  riskLevel: 'Low' | 'Medium' | 'High';
  flags: string[];
  reasoning: string;
  recommendation: string;
}
