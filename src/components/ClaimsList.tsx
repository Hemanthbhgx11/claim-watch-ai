import { Claim } from '../types';
import { FileText, Search, Filter, ChevronRight, AlertTriangle, CheckCircle2, Clock, Info } from 'lucide-react';
import { cn } from '../lib/utils';

interface ClaimsListProps {
  claims: Claim[];
  onSelectClaim: (claim: Claim) => void;
}

export function ClaimsList({ claims, onSelectClaim }: ClaimsListProps) {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">All Claims</h1>
          <p className="text-slate-500 mt-2">Manage and review insurance claims and their fraud analysis status.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search claims..." 
              className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none w-64 bg-white shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shadow-sm font-medium transition-colors">
            <Filter className="w-5 h-5" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-bold">
                <th className="px-6 py-4">Claim ID</th>
                <th className="px-6 py-4">Policyholder</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Risk Level</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {claims.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                    <p className="text-lg font-medium text-slate-900">No claims found</p>
                    <p className="text-sm">Submit a new claim to see it listed here.</p>
                  </td>
                </tr>
              ) : (
                claims.map((claim) => (
                  <tr 
                    key={claim.id} 
                    onClick={() => onSelectClaim(claim)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4 font-mono text-sm text-slate-600 font-medium">
                      {claim.id}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{claim.policyholderName}</p>
                      <p className="text-xs text-slate-500">{claim.policyNumber}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(claim.incidentDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      ${claim.claimAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={claim.status} />
                    </td>
                    <td className="px-6 py-4">
                      {claim.analysisResult ? (
                        <RiskBadge level={claim.analysisResult.riskLevel} />
                      ) : (
                        <span className="text-sm text-slate-400 italic">Pending</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-500 transition-colors inline-block" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Claim['status'] }) {
  const styles = {
    pending: 'bg-slate-100 text-slate-600 border-slate-200',
    analyzing: 'bg-blue-50 text-blue-600 border-blue-200 animate-pulse',
    completed: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  };

  const icons = {
    pending: Clock,
    analyzing: Clock,
    completed: CheckCircle2,
  };

  const Icon = icons[status];

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border", styles[status])}>
      <Icon className="w-3.5 h-3.5" />
      <span className="capitalize">{status}</span>
    </span>
  );
}

function RiskBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    High: 'bg-red-50 text-red-700 border-red-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  const icons: Record<string, any> = {
    High: AlertTriangle,
    Medium: AlertTriangle,
    Low: CheckCircle2,
  };

  const Icon = icons[level] || Info;

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border", styles[level] || 'bg-slate-100 text-slate-600')}>
      <Icon className="w-3.5 h-3.5" />
      {level}
    </span>
  );
}
