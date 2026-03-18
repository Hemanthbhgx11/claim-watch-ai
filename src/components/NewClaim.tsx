import React, { useState } from 'react';
import { UploadCloud, FileImage, X, Loader2 } from 'lucide-react';
import { Claim } from '../types';

interface NewClaimProps {
  onSubmit: (claim: Omit<Claim, 'id' | 'status'>) => void;
  isAnalyzing: boolean;
}

export function NewClaim({ onSubmit, isAnalyzing }: NewClaimProps) {
  const [formData, setFormData] = useState({
    policyholderName: '',
    policyNumber: '',
    incidentDate: '',
    claimAmount: '',
    incidentDescription: '',
  });
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file as Blob);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      claimAmount: Number(formData.claimAmount),
      images,
    });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">New Claim Analysis</h1>
        <p className="text-slate-500 mt-2">Submit claim details and evidence for AI fraud detection analysis.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Policyholder Name</label>
            <input
              required
              type="text"
              value={formData.policyholderName}
              onChange={(e) => setFormData({ ...formData, policyholderName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Policy Number</label>
            <input
              required
              type="text"
              value={formData.policyNumber}
              onChange={(e) => setFormData({ ...formData, policyNumber: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder="POL-123456789"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Incident Date</label>
            <input
              required
              type="date"
              value={formData.incidentDate}
              onChange={(e) => setFormData({ ...formData, incidentDate: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Claim Amount ($)</label>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={formData.claimAmount}
              onChange={(e) => setFormData({ ...formData, claimAmount: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder="5000.00"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Incident Description</label>
          <textarea
            required
            rows={4}
            value={formData.incidentDescription}
            onChange={(e) => setFormData({ ...formData, incidentDescription: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
            placeholder="Describe how the incident occurred in detail..."
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-700">Evidence Images</label>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200">
                <img src={img} alt={`Evidence ${idx + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            
            <label className="aspect-square rounded-xl border-2 border-dashed border-slate-300 hover:border-emerald-500 hover:bg-emerald-50 transition-all cursor-pointer flex flex-col items-center justify-center gap-2 text-slate-500 hover:text-emerald-600">
              <UploadCloud className="w-8 h-8" />
              <span className="text-sm font-medium">Upload Image</span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={isAnalyzing}
            className="px-8 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors disabled:opacity-70 flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Claim...
              </>
            ) : (
              'Run Fraud Analysis'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
