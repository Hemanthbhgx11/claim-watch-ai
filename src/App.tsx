import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { NewClaim } from './components/NewClaim';
import { ClaimsList } from './components/ClaimsList';
import { ClaimAnalysis } from './components/ClaimAnalysis';
import { Claim } from './types';
import { analyzeClaim } from './services/geminiService';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [claims, setClaims] = useState<Claim[]>([
    {
      id: 'CLM-2026-001',
      policyholderName: 'Alice Smith',
      policyNumber: 'POL-987654321',
      incidentDate: '2026-03-10',
      claimAmount: 12500,
      incidentDescription: 'Rear-ended at a stoplight. Significant bumper and trunk damage.',
      images: [],
      status: 'completed',
      analysisResult: {
        fraudProbability: 15,
        riskLevel: 'Low',
        flags: [],
        reasoning: 'The description is consistent with a typical rear-end collision. The claim amount is within expected ranges for this type of damage.',
        recommendation: 'Proceed with standard processing and approval.',
      }
    },
    {
      id: 'CLM-2026-002',
      policyholderName: 'Bob Johnson',
      policyNumber: 'POL-112233445',
      incidentDate: '2026-03-15',
      claimAmount: 45000,
      incidentDescription: 'Car was parked on the street and hit by an unknown vehicle overnight. Entire left side is destroyed.',
      images: [],
      status: 'completed',
      analysisResult: {
        fraudProbability: 82,
        riskLevel: 'High',
        flags: [
          'High claim amount for a hit-and-run without witnesses.',
          'Vague description of the incident location and time.',
          'Pattern matches common staged accident scenarios.'
        ],
        reasoning: 'The lack of witnesses, high claim amount, and vague details raise significant concerns. The damage described is unusually severe for a typical parked car hit-and-run.',
        recommendation: 'Assign to Special Investigations Unit (SIU) for immediate review. Request police report and neighborhood camera footage.',
      }
    }
  ]);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleNewClaimSubmit = async (claimData: Omit<Claim, 'id' | 'status'>) => {
    const newClaim: Claim = {
      ...claimData,
      id: `CLM-${new Date().getFullYear()}-${String(claims.length + 1).padStart(3, '0')}`,
      status: 'analyzing',
    };

    setClaims((prev) => [newClaim, ...prev]);
    setActiveTab('claims');
    setIsAnalyzing(true);

    try {
      const result = await analyzeClaim(claimData);
      setClaims((prev) => 
        prev.map((c) => 
          c.id === newClaim.id 
            ? { ...c, status: 'completed', analysisResult: result } 
            : c
        )
      );
      // Automatically select the newly analyzed claim
      setSelectedClaim({ ...newClaim, status: 'completed', analysisResult: result });
    } catch (error) {
      console.error('Failed to analyze claim:', error);
      // Handle error state (e.g., show a toast)
      setClaims((prev) => 
        prev.map((c) => 
          c.id === newClaim.id 
            ? { ...c, status: 'pending' } // Revert to pending on error
            : c
        )
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectClaim = (claim: Claim) => {
    setSelectedClaim(claim);
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        setSelectedClaim(null); // Clear selected claim when navigating
      }} />
      
      <main className="flex-1 overflow-y-auto">
        {selectedClaim ? (
          <ClaimAnalysis 
            claim={selectedClaim} 
            onBack={() => setSelectedClaim(null)} 
          />
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'new-claim' && (
              <NewClaim 
                onSubmit={handleNewClaimSubmit} 
                isAnalyzing={isAnalyzing} 
              />
            )}
            {activeTab === 'claims' && (
              <ClaimsList 
                claims={claims} 
                onSelectClaim={handleSelectClaim} 
              />
            )}
            {activeTab === 'settings' && (
              <div className="p-8 max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
                <p className="text-slate-500 mt-2">Platform configuration and preferences.</p>
                <div className="mt-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-slate-600">Settings panel coming soon.</p>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
