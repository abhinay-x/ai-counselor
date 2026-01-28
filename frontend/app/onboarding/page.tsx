'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';

export default function Onboarding() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    education_level: 'Undergraduate',
    major: '',
    grad_year: 2024,
    gpa: 3.5,
    intended_degree: 'Masters',
    field: '',
    intake_year: 2025,
    countries: ['USA'],
    budget_min: 20000,
    budget_max: 50000,
    funding_type: 'Self-funded',
    ielts_status: 'Not Started',
    gre_status: 'Not Started',
    sop_status: 'Not Started'
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCountryChange = (e: any) => {
    // Simplified: Just selecting one country, but array in backend
    setFormData(prev => ({ ...prev, countries: [e.target.value] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/onboarding/submit', formData);
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to submit profile.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-slate-900/50 p-8 rounded-xl border border-slate-800">
          <h2 className="text-2xl font-bold mb-6">Complete Your Profile</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Academic */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-blue-400">Academic Background</h3>
              <div className="grid grid-cols-2 gap-4">
                <input name="education_level" placeholder="Current Level" value={formData.education_level} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <input name="major" placeholder="Major (e.g. CS)" value={formData.major} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <input type="number" name="grad_year" placeholder="Grad Year" value={formData.grad_year} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <input type="number" step="0.1" name="gpa" placeholder="GPA" value={formData.gpa} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
              </div>
            </div>

            {/* Goals */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-blue-400">Study Goals</h3>
              <div className="grid grid-cols-2 gap-4">
                <input name="intended_degree" placeholder="Intended Degree" value={formData.intended_degree} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <input name="field" placeholder="Field of Study" value={formData.field} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <input type="number" name="intake_year" placeholder="Intake Year" value={formData.intake_year} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <select name="countries" onChange={handleCountryChange} className="bg-slate-950 border border-slate-700 p-3 rounded">
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="Canada">Canada</option>
                </select>
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-blue-400">Budget ($)</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" name="budget_min" placeholder="Min" value={formData.budget_min} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
                <input type="number" name="budget_max" placeholder="Max" value={formData.budget_max} onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded" />
              </div>
            </div>
            
            {/* Status */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-blue-400">Readiness</h3>
               <div className="grid grid-cols-3 gap-4">
                  <select name="ielts_status" onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded">
                    <option value="Not Started">IELTS: Not Started</option>
                    <option value="In Progress">IELTS: In Progress</option>
                    <option value="Completed">IELTS: Completed</option>
                  </select>
                  <select name="gre_status" onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded">
                    <option value="Not Started">GRE: Not Started</option>
                    <option value="Completed">GRE: Completed</option>
                  </select>
                   <select name="sop_status" onChange={handleChange} className="bg-slate-950 border border-slate-700 p-3 rounded">
                    <option value="Not Started">SOP: Not Started</option>
                    <option value="Drafting">SOP: Drafting</option>
                    <option value="Ready">SOP: Ready</option>
                  </select>
               </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg"> Complete Profile </button>
          </form>
        </div>
      </div>
    </div>
  );
}
