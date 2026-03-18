import { AlertTriangle, CheckCircle2, Info, FileText, Calendar, DollarSign, ShieldAlert } from 'lucide-react';
import { Claim } from '../types';
import { cn } from '../lib/utils';

interface ClaimAnalysisProps {
  claim: Claim;
  onBack: () => void;
}

export function ClaimAnalysis({ claim, onBack }: ClaimAnalysisProps) {
  const result = claim.analysisResult;

  if (!result) return null;

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Low': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <button onClick={onBack} className="text-sm font-medium text-slate-500 hover:text-slate-900 mb-2 flex items-center gap-1 transition-colors">
            ← Back to Claims
          </button>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Analysis Result</h1>
          <p className="text-slate-500 mt-1">Claim ID: {claim.id}</p>
        </div>
        
        <div className={cn("px-6 py-3 rounded-2xl border flex items-center gap-3", getRiskColor(result.riskLevel))}>
          {result.riskLevel === 'High' ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Risk Level</p>
            <p className="text-xl font-black">{result.riskLevel}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-indigo-500" />
              AI Fraud Assessment
            </h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-700">Fraud Probability Score</span>
                  <span className="text-2xl font-black text-slate-900">{result.fraudProbability}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      result.fraudProbability > 70 ? "bg-red-500" : result.fraudProbability > 30 ? "bg-amber-500" : "bg-emerald-500"
                    )}
                    style={{ width: `${result.fraudProbability}%` }}
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Red Flags Detected</h3>
                {result.flags.length > 0 ? (
                  <ul className="space-y-3">
                    {result.flags.map((flag, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-700 bg-red-50/50 p-3 rounded-xl border border-red-100">
                        <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{flag}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-medium">No significant red flags detected in this claim.</span>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">AI Reasoning</h3>
                <p className="text-slate-700 leading-relaxed bg-slate-50 p-5 rounded-xl border border-slate-100">
                  {result.reasoning}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Recommendation</h3>
                <div className="flex items-start gap-3 bg-indigo-50 p-5 rounded-xl border border-indigo-100 text-indigo-900">
                  <Info className="w-5 h-5 shrink-0 mt-0.5 text-indigo-600" />
                  <p className="font-medium leading-relaxed">{result.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Claim Details</h3>
            <div className="space-y-4">
              <DetailRow icon={FileText} label="Policyholder" value={claim.policyholderName} />
              <DetailRow icon={FileText} label="Policy Number" value={claim.policyNumber} />
              <DetailRow icon={Calendar} label="Incident Date" value={claim.incidentDate} />
              <DetailRow icon={DollarSign} label="Claim Amount" value={`$${claim.claimAmount.toLocaleString()}`} />
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-100">
              <h4 className="text-sm font-medium text-slate-500 mb-2">Description</h4>
              <p className="text-sm text-slate-900 leading-relaxed">{claim.incidentDescription}</p>
            </div>
          </div>

          {claim.images.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Evidence</h3>
              <div className="grid grid-cols-2 gap-3">
                {claim.images.map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-slate-200">
                    <img src={img} alt={`Evidence ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
        <Icon className="w-4 h-4 text-slate-500" />
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
