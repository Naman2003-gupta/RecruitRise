import React, { useState, useEffect, useRef } from 'react';

// Enhanced Mock AI Service
class EnhancedAIService {
  static async parseResume(text) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const phoneMatch = text.match(/\+?\d[\d\s\-()]{7,}\d/);
    const linkedinMatch = text.match(/(linkedin\.com\/in\/[a-zA-Z0-9-]+)/i);
    const githubMatch = text.match(/(github\.com\/[a-zA-Z0-9-]+)/i);
    
    const skillPool = {
      frontend: ['react', 'vue', 'angular', 'typescript', 'javascript', 'html', 'css', 'sass', 'tailwind'],
      backend: ['node', 'python', 'java', 'spring', 'express', 'django', 'flask', 'sql', 'mongodb'],
      devops: ['aws', 'docker', 'kubernetes', 'azure', 'gcp', 'ci/cd', 'terraform'],
      mobile: ['react native', 'flutter', 'ios', 'android'],
      tools: ['git', 'webpack', 'jest', 'cypress', 'figma']
    };
    
    const skills = [];
    const lower = text.toLowerCase();
    
    Object.entries(skillPool).forEach(([category, techs]) => {
      techs.forEach(tech => {
        if (lower.includes(tech)) {
          skills.push({ name: tech, category });
        }
      });
    });
    
    const expMatch = text.match(/(\d+)\s*(?:years?|yrs?)/i);
    const yearsExp = expMatch ? parseInt(expMatch[1]) : 1;
    
    const education = [];
    if (lower.match(/bachelor|b\.?s?\.?c?|b\.?tech|be|undergraduate/i)) education.push('Bachelor');
    if (lower.match(/master|m\.?s?\.?c?|m\.?tech|me|postgraduate/i)) education.push('Master');
    if (lower.match(/phd|doctorate|doctoral/i)) education.push('PhD');
    
    return {
      name: (text.split('\n')[0]?.replace(/[^a-zA-Z\s]/g, '') || 'Unknown Candidate').trim().slice(0, 50),
      email: emailMatch ? emailMatch[0] : '',
      phone: phoneMatch ? phoneMatch[0] : '',
      linkedin: linkedinMatch ? linkedinMatch[0] : '',
      github: githubMatch ? githubMatch[0] : '',
      skills: skills.slice(0, 10),
      experience: yearsExp,
      education: education.length > 0 ? education : ['Not Specified'],
      summary: text.slice(0, 400) + (text.length > 400 ? '...' : ''),
      matchScore: 0
    };
  }

  static async screenCandidate(candidate, job) {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    let score = 30;
    const explanations = [];
    
    const jobSkills = job.requirements || [];
    const candidateSkillNames = candidate.skills.map(s => s.name);
    const matchingSkills = candidateSkillNames.filter(skill => 
      jobSkills.some(jobSkill => jobSkill.toLowerCase().includes(skill.toLowerCase()))
    );
    
    score += matchingSkills.length * 8;
    if (matchingSkills.length > 0) {
      explanations.push(`✅ ${matchingSkills.length} matching skills: ${matchingSkills.join(', ')}`);
    } else {
      explanations.push('❌ No direct skill matches found');
    }
    
    if (candidate.experience >= 3) {
      score += 15;
      explanations.push(`✅ ${candidate.experience} years of experience`);
    }
    
    if (candidate.education?.some(edu => edu !== 'Not Specified')) {
      score += 10;
      explanations.push(`✅ Education: ${candidate.education.join(', ')}`);
    }
    
    if (candidate.email) score += 8;
    if (candidate.phone) score += 5;
    if (candidate.linkedin) score += 7;
    
    if (!candidate.email) explanations.push('⚠️ No email provided');
    if (!candidate.phone) explanations.push('⚠️ No phone number provided');
    
    score = Math.min(100, Math.max(10, score));
    
    const status = score >= 80 ? 'Highly Recommended' : 
                  score >= 60 ? 'Recommended' : 
                  score >= 40 ? 'Maybe' : 'Not Recommended';
    
    return {
      score,
      status,
      explanations,
      timestamp: new Date().toISOString(),
      strengths: matchingSkills.slice(0, 3),
      improvements: job.requirements.filter(req => 
        !candidateSkillNames.some(skill => skill.toLowerCase().includes(req.toLowerCase()))
      ).slice(0, 3)
    };
  }
}

function uid(prefix = '') {
  return prefix + Math.random().toString(36).slice(2, 9);
}

function useEnhancedBroadcast(onMessage) {
  useEffect(() => {
    if (!('BroadcastChannel' in window)) return;
    
    const bc = new BroadcastChannel('smartrecruit_showcase');
    const handleMessage = (e) => onMessage?.(e.data);
    bc.addEventListener('message', handleMessage);
    
    return () => {
      bc.removeEventListener('message', handleMessage);
      bc.close();
    };
  }, [onMessage]);
}

function broadcastMessage(msg) {
  if (!('BroadcastChannel' in window)) return;
  
  try {
    const bc = new BroadcastChannel('smartrecruit_showcase');
    bc.postMessage(msg);
    setTimeout(() => bc.close(), 100);
  } catch (e) {
    console.warn('Broadcast failed:', e);
  }
}

// ULTIMATE Animated Background
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Multi-layer animated gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 animate-gradient-x"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-blue-50 via-cyan-50 to-teal-50 animate-gradient-x opacity-60" style={{animationDuration: '25s', animationDirection: 'reverse'}}></div>
      
      {/* Giant floating orbs with intense blur */}
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-600 rounded-full opacity-20 blur-[120px] animate-float"></div>
      <div className="absolute top-1/3 -right-48 w-[500px] h-[500px] bg-gradient-to-br from-purple-400 via-pink-500 to-rose-600 rounded-full opacity-25 blur-[120px] animate-float" style={{animationDelay: '7s'}}></div>
      <div className="absolute -bottom-48 left-1/4 w-[550px] h-[550px] bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-600 rounded-full opacity-20 blur-[120px] animate-float" style={{animationDelay: '14s'}}></div>
      
      {/* Animated particles field */}
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full opacity-40 animate-float blur-md"
          style={{
            width: `${Math.random() * 30 + 15}px`,
            height: `${Math.random() * 30 + 15}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${Math.random() * 25 + 20}s`
          }}
        ></div>
      ))}
      
      {/* Sophisticated grid with glow */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.06)_2px,transparent_2px),linear-gradient(90deg,rgba(99,102,241,0.06)_2px,transparent_2px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_40%,transparent)]"></div>
      
      {/* Radial spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.9),transparent_70%)]"></div>
    </div>
  );
}

// Sample Data
function createSampleJobs() {
  return [
    {
      id: 'job_fe',
      title: 'Senior Frontend Engineer',
      location: 'Remote • Global',
      type: 'Full-time',
      salary: '$120k - $160k',
      description: 'Build beautiful, performant user interfaces for our SaaS platform. Lead frontend architecture decisions and mentor junior developers.',
      requirements: ['react', 'typescript', 'javascript', 'html', 'css', 'tailwind', 'jest', 'webpack'],
      status: 'active',
      created: new Date('2024-01-15').toISOString(),
      applicants: 0
    },
    {
      id: 'job_ml',
      title: 'Machine Learning Engineer',
      location: 'San Francisco • Hybrid',
      type: 'Full-time',
      salary: '$140k - $180k',
      description: 'Design and implement ML models for our recommendation engine. Work with large datasets and deploy models to production.',
      requirements: ['python', 'tensorflow', 'pytorch', 'docker', 'kubernetes', 'aws', 'sql', 'ml'],
      status: 'active',
      created: new Date('2024-01-20').toISOString(),
      applicants: 0
    },
    {
      id: 'job_devops',
      title: 'DevOps Engineer',
      location: 'New York • Remote',
      type: 'Full-time',
      salary: '$130k - $170k',
      description: 'Build and maintain our cloud infrastructure. Implement CI/CD pipelines and ensure system reliability.',
      requirements: ['aws', 'docker', 'kubernetes', 'terraform', 'ci/cd', 'python', 'bash'],
      status: 'active',
      created: new Date('2024-01-25').toISOString(),
      applicants: 0
    }
  ];
}

function createSampleCandidates() {
  return [
    {
      id: 'cand_1',
      jobId: 'job_fe',
      name: 'Sarah Chen',
      email: 'sarah.chen@example.com',
      phone: '+1 (555) 123-4567',
      linkedin: 'linkedin.com/in/sarahchen',
      github: 'github.com/sarahchen',
      experience: 5,
      education: ['Bachelor in Computer Science'],
      skills: [
        { name: 'react', category: 'frontend' },
        { name: 'typescript', category: 'frontend' },
        { name: 'javascript', category: 'frontend' },
        { name: 'tailwind', category: 'frontend' },
        { name: 'node', category: 'backend' },
        { name: 'aws', category: 'devops' }
      ],
      summary: 'Senior frontend developer with 5 years of experience building scalable web applications. Passionate about UX and performance optimization.',
      status: 'screened',
      applied: new Date('2024-01-28').toISOString(),
      screenings: [{
        score: 87,
        status: 'Highly Recommended',
        explanations: [
          '✅ 4 matching skills: react, typescript, javascript, tailwind',
          '✅ 5 years of experience',
          '✅ Education: Bachelor in Computer Science'
        ],
        timestamp: new Date('2024-01-28').toISOString(),
        strengths: ['react', 'typescript', 'javascript'],
        improvements: ['jest', 'webpack']
      }],
      notes: []
    }
  ];
}

// Dashboard View
function DashboardView({ job, candidates, onAddCandidate, loading, onUpdateCandidate }) {
  const [resumeText, setResumeText] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const topCandidates = candidates
    .sort((a, b) => (b.screenings?.[0]?.score || 0) - (a.screenings?.[0]?.score || 0))
    .slice(0, 5);

  const stats = {
    total: candidates.length,
    screened: candidates.filter(c => c.status === 'screened').length,
    interviewing: candidates.filter(c => c.status === 'interviewing').length,
    hired: candidates.filter(c => c.status === 'hired').length,
    avgScore: candidates.length > 0 
      ? Math.round(candidates.reduce((sum, c) => sum + (c.screenings?.[0]?.score || 0), 0) / candidates.length)
      : 0
  };

  const handleAddCandidate = (jobId, text) => {
    if (!text.trim()) {
      alert('Please paste resume text');
      return;
    }
    onAddCandidate(jobId, text);
    setResumeText('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Success Animation */}
      {showSuccess && (
        <div className="fixed top-24 right-8 z-50 animate-slide-down">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur-xl opacity-50 animate-pulse-glow"></div>
            <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 p-6 flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-bounce">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <div className="font-bold text-gray-900">Candidate Added!</div>
                <div className="text-sm text-gray-600">AI screening in progress...</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ULTIMATE Hero Job Card */}
      <div className="relative overflow-hidden group animate-slide-up">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 via-purple-500/30 to-pink-500/30 rounded-[2rem] blur-3xl group-hover:blur-[100px] transition-all duration-700"></div>
        <div className="relative bg-white/70 backdrop-blur-3xl rounded-[2rem] shadow-2xl border-2 border-white/40 p-10 transform group-hover:scale-[1.01] transition-all duration-700 hover:shadow-[0_30px_90px_-15px_rgba(99,102,241,0.5)]">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="inline-block relative mb-6 group/badge cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-xl opacity-60 group-hover/badge:opacity-100 transition-opacity animate-pulse-glow"></div>
                <div className="relative px-6 py-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full text-white text-sm font-black shadow-xl transform group-hover/badge:scale-110 transition-transform">
                  <span className="animate-pulse">🔥</span> HOT OPENING
                </div>
              </div>
              <h1 className="text-5xl font-black text-gray-900 mb-4 bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent leading-tight transform group-hover:scale-[1.02] transition-transform origin-left">
                {job.title}
              </h1>
              <p className="text-gray-700 text-xl leading-relaxed mb-8 max-w-3xl">{job.description}</p>
              <div className="flex flex-wrap items-center gap-4">
                {[
                  { icon: '📍', text: job.location, gradient: 'from-blue-500 to-cyan-500' },
                  { icon: '💰', text: job.salary, gradient: 'from-green-500 to-emerald-500' },
                  { icon: '⏱️', text: job.type, gradient: 'from-purple-500 to-pink-500' }
                ].map((item, idx) => (
                  <div key={idx} className="group/tag relative overflow-hidden cursor-pointer">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl blur-lg opacity-0 group-hover/tag:opacity-40 transition-opacity`}></div>
                    <div className="relative flex items-center space-x-3 px-6 py-3 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/50 transform group-hover/tag:scale-110 group-hover/tag:-translate-y-1 transition-all duration-300">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-bold text-gray-800">{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-[2rem] blur-3xl opacity-50 animate-pulse-glow"></div>
              <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-[2rem] p-10 shadow-2xl transform hover:rotate-3 hover:scale-110 transition-all duration-500 cursor-pointer">
                <div className="text-7xl font-black text-white mb-3 animate-bounce" style={{animationDuration: '3s'}}>{stats.total}</div>
                <div className="text-white/95 font-bold text-lg">Total Applicants</div>
                <div className="mt-4 w-full h-2 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full animate-shimmer" style={{width: '70%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STUNNING Stats Grid with Staggered Animation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Screened', value: stats.screened, gradient: 'from-blue-500 via-cyan-500 to-teal-500', icon: '🔍', delay: '0ms' },
          { label: 'Interviewing', value: stats.interviewing, gradient: 'from-yellow-500 via-orange-500 to-red-500', icon: '💼', delay: '100ms' },
          { label: 'Hired', value: stats.hired, gradient: 'from-green-500 via-emerald-500 to-teal-500', icon: '✅', delay: '200ms' },
          { label: 'Avg Score', value: stats.avgScore, gradient: 'from-purple-500 via-pink-500 to-rose-500', icon: '🎯', delay: '300ms' }
        ].map((stat, idx) => (
          <div key={stat.label} className="group relative overflow-hidden animate-slide-up" style={{animationDelay: stat.delay}}>
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} rounded-3xl blur-2xl opacity-30 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500 animate-pulse-glow`}></div>
            <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl p-8 shadow-xl border-2 border-white/40 transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="text-5xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">{stat.icon}</div>
              <div className={`text-5xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                {stat.value}
              </div>
              <div className="text-sm font-bold text-gray-700 uppercase tracking-wider">{stat.label}</div>
              <div className="mt-4 w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full animate-shimmer`} style={{width: `${(stat.value / stats.total) * 100}%`}}></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* PREMIUM Resume Upload */}
        <div className="relative group animate-slide-up" style={{animationDelay: '400ms'}}>
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-[2rem] blur-2xl group-hover:blur-3xl transition-all duration-700"></div>
          <div className="relative bg-white/70 backdrop-blur-3xl rounded-[2rem] shadow-2xl border-2 border-white/40 p-8 transform group-hover:scale-[1.02] transition-all duration-500">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl blur-xl opacity-60 animate-pulse-glow"></div>
                <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl transform hover:rotate-12 transition-transform duration-300">
                  <span className="text-3xl">📄</span>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-black text-gray-900">Quick Add</h3>
                <p className="text-sm text-gray-600 font-medium">AI-Powered Resume Parser</p>
              </div>
            </div>
            <div className="relative">
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste candidate resume here for instant AI analysis...✨"
                className="w-full h-48 p-6 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none text-gray-700 font-medium placeholder:text-gray-400 shadow-inner"
              />
              {resumeText && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full animate-bounce">
                  Ready ✓
                </div>
              )}
            </div>
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => handleAddCandidate(job.id, resumeText)}
                disabled={loading}
                className="flex-1 relative group/btn bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 text-white py-5 px-8 rounded-2xl font-black text-lg hover:shadow-2xl transition-all duration-500 disabled:opacity-50 overflow-hidden transform hover:scale-105"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  {loading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      <span>Add & Screen</span>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 shimmer"></div>
              </button>
              <button
                onClick={() => setResumeText(sampleResumeText())}
                className="relative px-8 py-5 bg-white/80 backdrop-blur-sm border-2 border-gray-300 rounded-2xl font-black text-gray-700 hover:bg-white hover:border-indigo-400 hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden group/sample"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>🎲</span>
                  <span>Sample</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover/sample:opacity-100 transition-opacity"></div>
              </button>
            </div>
          </div>
        </div>

        {/* PREMIUM Top Candidates */}
        <div className="relative group animate-slide-up" style={{animationDelay: '500ms'}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-[2rem] blur-2xl group-hover:blur-3xl transition-all duration-700"></div>
          <div className="relative bg-white/70 backdrop-blur-3xl rounded-[2rem] shadow-2xl border-2 border-white/40 p-8 transform group-hover:scale-[1.02] transition-all duration-500">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl blur-xl opacity-60 animate-pulse-glow"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-2xl transform hover:rotate-12 transition-transform duration-300">
                    <span className="text-3xl">🏆</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900">Top Talent</h3>
                  <p className="text-sm text-gray-600 font-medium">Best AI Matches</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-md opacity-60 animate-pulse-glow"></div>
                <div className="relative px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-sm font-black shadow-xl">
                  Best Matches
                </div>
              </div>
            </div>
            <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
              {topCandidates.map((candidate, idx) => (
                <div key={candidate.id} className="group/card relative overflow-hidden animate-slide-up" style={{animationDelay: `${600 + idx * 100}ms`}}>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl opacity-0 group-hover/card:opacity-100 transition-all duration-500"></div>
                  <div className="relative flex items-center justify-between p-5 bg-white/80 backdrop-blur-xl border-2 border-white/60 rounded-2xl hover:border-indigo-400 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-2xl blur-lg opacity-50 group-hover/card:opacity-80 transition-opacity"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-2xl transform group-hover/card:rotate-12 group-hover/card:scale-110 transition-all duration-500">
                          {candidate.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        {idx === 0 && (
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-lg shadow-xl animate-bounce" style={{animationDuration: '2s'}}>
                            👑
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-black text-gray-900 text-xl mb-1">{candidate.name}</div>
                        <div className="text-sm text-gray-600 font-medium">{candidate.email}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="relative">
                        <div className={`absolute inset-0 blur-xl opacity-50 ${
                          candidate.screenings?.[0]?.score >= 80 ? 'bg-green-500' :
                          candidate.screenings?.[0]?.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <div className={`relative text-4xl font-black ${
                          candidate.screenings?.[0]?.score >= 80 ? 'text-green-500' :
                          candidate.screenings?.[0]?.score >= 60 ? 'text-yellow-500' : 'text-red-500'
                        } transform group-hover/card:scale-125 transition-transform duration-300`}>
                          {candidate.screenings?.[0]?.score || '—'}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-gray-600 mt-1 uppercase tracking-wider">AI Score</div>
                    </div>
                  </div>
                </div>
              ))}
              {topCandidates.length === 0 && (
                <div className="text-center py-16 animate-pulse">
                  <div className="text-8xl mb-6 opacity-20">👤</div>
                  <div className="text-gray-600 font-bold text-xl mb-2">No candidates yet</div>
                  <div className="text-sm text-gray-500">Add resumes to see top matches!</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Jobs View
function JobsView({ jobs, onAddJob, onEditJob }) {
  const [editingJob, setEditingJob] = useState(null);

  return (
    <div className="animate-slide-up">
      <div className="relative overflow-hidden group mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
        <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl shadow-2xl border-2 border-white/40 p-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-2">Job Management</h2>
              <p className="text-gray-600 font-medium">Manage all your open positions</p>
            </div>
            <button 
              onClick={() => setEditingJob('new')}
              className="relative group/btn bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:scale-110"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span className="text-2xl">+</span>
                <span>Create New Job</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {jobs.map((job, idx) => (
          <div key={job.id} className="relative group animate-slide-up" style={{animationDelay: `${idx * 100}ms`}}>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl p-8 shadow-xl border-2 border-white/40 hover:border-indigo-300 transform group-hover:scale-[1.02] transition-all duration-500">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-4">
                    <h3 className="font-black text-3xl text-gray-900">{job.title}</h3>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                      job.status === 'active' 
                        ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg' 
                        : 'bg-gray-200 text-gray-700'
                    }`}>
                      {job.status === 'active' ? '🟢 Active' : '⏸️ Paused'}
                    </span>
                  </div>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">{job.description}</p>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {[
                      { icon: '📍', text: job.location },
                      { icon: '💰', text: job.salary },
                      { icon: '⏱️', text: job.type },
                      { icon: '👥', text: `${job.applicants} applicants` }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center space-x-2 px-4 py-2 bg-white/80 rounded-full shadow-md border border-white/50">
                        <span className="text-lg">{item.icon}</span>
                        <span className="font-bold text-gray-700 text-sm">{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-lg text-sm font-bold border border-indigo-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col space-y-3 ml-8">
                  <button 
                    onClick={() => setEditingJob(job)}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl font-bold hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    onClick={() => onEditJob(job.id, { status: job.status === 'active' ? 'paused' : 'active' })}
                    className={`px-6 py-3 rounded-2xl font-bold hover:shadow-xl transform hover:scale-110 transition-all duration-300 ${
                      job.status === 'active' 
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                        : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                    }`}
                  >
                    {job.status === 'active' ? '⏸️ Pause' : '▶️ Activate'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingJob && (
        <CreateJobModal
          job={editingJob === 'new' ? null : editingJob}
          onClose={() => setEditingJob(null)}
          onCreate={onAddJob}
          onEdit={onEditJob}
        />
      )}
    </div>
  );
}

// Candidates View
function CandidatesView({ candidates, jobs, onUpdateCandidate }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredCandidates = candidates.filter(candidate => {
    const matchesFilter = filter === 'all' || candidate.status === filter;
    const matchesSearch = candidate.name.toLowerCase().includes(search.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="animate-slide-up">
      <div className="relative overflow-hidden group mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
        <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl shadow-2xl border-2 border-white/40 p-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-2">All Candidates</h2>
              <p className="text-gray-600 font-medium">{filteredCandidates.length} total candidates</p>
            </div>
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="🔍 Search candidates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-bold"
              >
                <option value="all">All Status</option>
                <option value="applied">Applied</option>
                <option value="screened">Screened</option>
                <option value="interviewing">Interviewing</option>
                <option value="hired">Hired</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {filteredCandidates.map((candidate, idx) => {
          const job = jobs.find(j => j.id === candidate.jobId);
          const screening = candidate.screenings?.[0];
          
          return (
            <div key={candidate.id} className="relative group animate-slide-up" style={{animationDelay: `${idx * 50}ms`}}>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl p-8 shadow-xl border-2 border-white/40 hover:border-indigo-300 transform group-hover:scale-[1.01] transition-all duration-500">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-6 flex-1">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl blur-xl opacity-50 animate-pulse-glow"></div>
                      <div className="relative w-20 h-20 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl transform group-hover:rotate-12 transition-transform duration-500">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-black text-2xl text-gray-900">{candidate.name}</h3>
                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                          candidate.status === 'screened' ? 'bg-blue-500 text-white' :
                          candidate.status === 'interviewing' ? 'bg-yellow-500 text-white' :
                          candidate.status === 'hired' ? 'bg-green-500 text-white' :
                          'bg-gray-300 text-gray-700'
                        }`}>
                          {candidate.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-600 font-medium mb-2">{candidate.email} • {candidate.phone}</p>
                      <p className="text-gray-700 mb-4">
                        Applied for: <span className="font-black text-indigo-600">{job?.title}</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.slice(0, 6).map(skill => (
                          <span key={skill.name} className="px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-lg text-sm font-bold">
                            {skill.name}
                          </span>
                        ))}
                        {candidate.skills.length > 6 && (
                          <span className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg text-sm font-bold">
                            +{candidate.skills.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {screening && (
                    <div className="text-center ml-8">
                      <div className="relative">
                        <div className={`absolute inset-0 blur-2xl opacity-50 ${
                          screening.score >= 80 ? 'bg-green-500' :
                          screening.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <div className={`relative text-5xl font-black ${
                          screening.score >= 80 ? 'text-green-500' :
                          screening.score >= 60 ? 'text-yellow-500' : 'text-red-500'
                        }`}>
                          {screening.score}
                        </div>
                      </div>
                      <div className="text-sm font-bold text-gray-600 mt-2">AI Score</div>
                      <div className="text-xs font-semibold text-gray-500 mt-1">{screening.status}</div>
                    </div>
                  )}
                </div>

                {screening && (
                  <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border-2 border-indigo-100">
                    <h4 className="font-black text-sm text-gray-900 mb-3 flex items-center space-x-2">
                      <span>🤖</span>
                      <span>AI Assessment:</span>
                    </h4>
                    <div className="space-y-2">
                      {screening.explanations.map((exp, idx) => (
                        <div key={idx} className="text-sm text-gray-700 font-medium">{exp}</div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 mt-6">
                  <button
                    onClick={() => onUpdateCandidate(candidate.id, { status: 'interviewing' })}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-2xl font-bold hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                  >
                    💼 Mark Interviewing
                  </button>
                  <button
                    onClick={() => onUpdateCandidate(candidate.id, { status: 'hired' })}
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-bold hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                  >
                    ✅ Mark Hired
                  </button>
                  <button
                    onClick={() => onUpdateCandidate(candidate.id, { status: 'rejected' })}
                    className="px-6 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-2xl font-bold hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                  >
                    ❌ Reject
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCandidates.length === 0 && (
        <div className="text-center py-20">
          <div className="text-9xl mb-6 opacity-20 animate-bounce">👥</div>
          <div className="text-2xl font-black text-gray-600 mb-2">No candidates found</div>
          <div className="text-gray-500">Try adjusting your search or filter criteria</div>
        </div>
      )}
    </div>
  );
}

// Analytics View
function AnalyticsView({ jobs, candidates }) {
  const stats = {
    totalJobs: jobs.length,
    totalCandidates: candidates.length,
    avgScore: Math.round(candidates.reduce((sum, c) => sum + (c.screenings?.[0]?.score || 0), 0) / candidates.length || 0),
    hireRate: candidates.length > 0 ? Math.round((candidates.filter(c => c.status === 'hired').length / candidates.length) * 100) : 0
  };

  const statusDistribution = {
    applied: candidates.filter(c => c.status === 'applied').length,
    screened: candidates.filter(c => c.status === 'screened').length,
    interviewing: candidates.filter(c => c.status === 'interviewing').length,
    hired: candidates.filter(c => c.status === 'hired').length,
    rejected: candidates.filter(c => c.status === 'rejected').length
  };

  return (
    <div className="animate-slide-up">
      <div className="relative overflow-hidden group mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
        <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl shadow-2xl border-2 border-white/40 p-8">
          <h2 className="text-4xl font-black text-gray-900 mb-2">Analytics Dashboard</h2>
          <p className="text-gray-600 font-medium">Real-time recruitment insights</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Jobs', value: stats.totalJobs, icon: '💼', gradient: 'from-blue-500 to-cyan-500' },
          { label: 'Total Candidates', value: stats.totalCandidates, icon: '👥', gradient: 'from-purple-500 to-pink-500' },
          { label: 'Average AI Score', value: stats.avgScore, icon: '🎯', gradient: 'from-green-500 to-emerald-500' },
          { label: 'Hire Rate', value: `${stats.hireRate}%`, icon: '✅', gradient: 'from-yellow-500 to-orange-500' }
        ].map((stat, idx) => (
          <div key={stat.label} className="relative group animate-slide-up" style={{animationDelay: `${idx * 100}ms`}}>
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-all duration-500`}></div>
            <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl p-8 shadow-xl border-2 border-white/40 text-center transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="text-5xl mb-4">{stat.icon}</div>
              <div className={`text-5xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>{stat.value}</div>
              <div className="text-sm font-bold text-gray-700 uppercase tracking-wider">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative group animate-slide-up" style={{animationDelay: '400ms'}}>
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl p-8 shadow-xl border-2 border-white/40">
            <h3 className="font-black text-2xl text-gray-900 mb-6">Status Distribution</h3>
            <div className="space-y-4">
              {Object.entries(statusDistribution).map(([status, count]) => (
                <div key={status} className="group/item">
                  <div className="flex items-center justify-between mb-2">
                    <span className="capitalize text-gray-700 font-bold">{status}</span>
                    <span className="text-sm font-black text-gray-900">{count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out group-hover/item:scale-105"
                      style={{ width: `${candidates.length > 0 ? (count / candidates.length) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative group animate-slide-up" style={{animationDelay: '500ms'}}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl p-8 shadow-xl border-2 border-white/40">
            <h3 className="font-black text-2xl text-gray-900 mb-6">AI Score Distribution</h3>
            <div className="space-y-4">
              {[
                { range: '90-100', color: 'from-green-500 to-emerald-500', count: candidates.filter(c => c.screenings?.[0]?.score >= 90).length },
                { range: '80-89', color: 'from-blue-500 to-cyan-500', count: candidates.filter(c => c.screenings?.[0]?.score >= 80 && c.screenings[0].score < 90).length },
                { range: '70-79', color: 'from-yellow-500 to-orange-500', count: candidates.filter(c => c.screenings?.[0]?.score >= 70 && c.screenings[0].score < 80).length },
                { range: '60-69', color: 'from-orange-500 to-red-500', count: candidates.filter(c => c.screenings?.[0]?.score >= 60 && c.screenings[0].score < 70).length },
                { range: '0-59', color: 'from-red-500 to-rose-500', count: candidates.filter(c => c.screenings?.[0]?.score < 60).length }
              ].map(item => (
                <div key={item.range} className="group/item">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-bold">{item.range}</span>
                    <span className="text-sm font-black text-gray-900">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`bg-gradient-to-r ${item.color} h-3 rounded-full transition-all duration-1000 ease-out group-hover/item:scale-105`}
                      style={{ width: `${candidates.length > 0 ? (item.count / candidates.length) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Collaboration View
function CollaborationView({ candidates, onUpdateCandidate }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [notes, setNotes] = useState({});

  useEnhancedBroadcast((data) => {
    if (data?.type === 'chat_message') {
      setMessages(prev => [data.payload, ...prev].slice(0, 100));
    }
    if (data?.type === 'candidate_note') {
      setNotes(prev => ({ ...prev, [data.payload.candidateId]: data.payload.note }));
    }
  });

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message = {
      id: uid('msg_'),
      text: newMessage,
      timestamp: new Date().toISOString(),
      user: 'You',
      type: 'chat_message'
    };
    
    setMessages(prev => [message, ...prev]);
    broadcastMessage({ type: 'chat_message', payload: message });
    setNewMessage('');
  };

  const updateNote = (candidateId, note) => {
    const updated = { ...notes, [candidateId]: note };
    setNotes(updated);
    broadcastMessage({ type: 'candidate_note', payload: { candidateId, note } });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-up">
      <div className="lg:col-span-2 space-y-6">
        <div className="relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl shadow-2xl border-2 border-white/40 p-8">
            <h3 className="font-black text-2xl text-gray-900 mb-6 flex items-center space-x-3">
              <span className="text-3xl">📝</span>
              <span>Candidate Notes</span>
            </h3>
            {candidates.map((candidate, idx) => (
              <div key={candidate.id} className="mb-6 last:mb-0 animate-slide-up" style={{animationDelay: `${idx * 100}ms`}}>
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-lg font-black shadow-xl">
                    {candidate.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-black text-gray-900">{candidate.name}</div>
                    <div className="text-sm text-gray-600">{candidate.email}</div>
                  </div>
                </div>
                <textarea
                  value={notes[candidate.id] || ''}
                  onChange={(e) => updateNote(candidate.id, e.target.value)}
                  placeholder="Add shared notes about this candidate..."
                  className="w-full h-32 p-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none text-gray-700 font-medium"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative group animate-slide-up" style={{animationDelay: '200ms'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
        <div className="relative bg-white/70 backdrop-blur-3xl rounded-3xl shadow-2xl border-2 border-white/40 p-8 h-full flex flex-col">
          <h3 className="font-black text-2xl text-gray-900 mb-6 flex items-center space-x-3">
            <span className="text-3xl">💬</span>
            <span>Team Chat</span>
          </h3>
          
          <div className="flex-1 overflow-y-auto space-y-4 mb-6 custom-scrollbar">
            {messages.map((message, idx) => (
              <div key={message.id} className="animate-slide-up" style={{animationDelay: `${idx * 50}ms`}}>
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 border-2 border-indigo-100 hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-black text-sm text-gray-900">{message.user}</span>
                    <span className="text-xs text-gray-500 font-medium">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 font-medium">{message.text}</p>
                </div>
              </div>
            ))}
            
            {messages.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4 opacity-20">💬</div>
                <div className="text-gray-600 font-bold mb-1">No messages yet</div>
                <div className="text-sm text-gray-500">Start a conversation!</div>
              </div>
            )}
          </div>

          <div className="flex space-x-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
            />
            <button
              onClick={sendMessage}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-bold hover:shadow-xl transform hover:scale-110 transition-all duration-300"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Create Job Modal
function CreateJobModal({ job, onClose, onCreate, onEdit }) {
  const [form, setForm] = useState({
    title: job?.title || '',
    location: job?.location || '',
    type: job?.type || 'Full-time',
    salary: job?.salary || '',
    description: job?.description || '',
    requirements: job?.requirements?.join(', ') || ''
  });

  const isEditing = !!job;

  const handleSubmit = () => {
    if (!form.title.trim()) {
      alert('Please enter a job title');
      return;
    }

    const jobData = {
      title: form.title,
      location: form.location,
      type: form.type,
      salary: form.salary,
      description: form.description,
      requirements: form.requirements.split(',').map(s => s.trim()).filter(Boolean)
    };

    if (isEditing) {
      onEdit(job.id, jobData);
    } else {
      onCreate(jobData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="relative w-full max-w-3xl animate-scale-up">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-[2rem] blur-2xl"></div>
        <div className="relative bg-white/90 backdrop-blur-3xl rounded-[2rem] shadow-2xl border-2 border-white/40">
          <div className="flex justify-between items-center p-8 border-b-2 border-gray-200">
            <h2 className="text-3xl font-black text-gray-900">
              {isEditing ? '✏️ Edit Job' : '✨ Create New Job'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-3xl font-bold transition-colors transform hover:scale-125 hover:rotate-90 transition-transform duration-300"
            >
              ✕
            </button>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">
                Job Title *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
                placeholder="e.g., Senior Frontend Engineer"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
                  placeholder="e.g., Remote • Global"
                />
              </div>

              <div>
                <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">
                  Job Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">
                Salary Range
              </label>
              <input
                type="text"
                value={form.salary}
                onChange={(e) => setForm(prev => ({ ...prev, salary: e.target.value }))}
                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
                placeholder="e.g., $120k - $160k"
              />
            </div>

            <div>
              <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">
                Job Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium resize-none"
                placeholder="Describe the role, responsibilities, and what you're looking for..."
              />
            </div>

            <div>
              <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">
                Requirements (comma separated)
              </label>
              <input
                type="text"
                value={form.requirements}
                onChange={(e) => setForm(prev => ({ ...prev, requirements: e.target.value }))}
                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
                placeholder="e.g., react, typescript, node.js, aws"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4 p-8 border-t-2 border-gray-200">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-white/80 border-2 border-gray-300 text-gray-700 rounded-2xl font-bold hover:bg-white hover:border-gray-400 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="relative px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 text-white rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:scale-105 group"
            >
              <span className="relative z-10">{isEditing ? '💾 Update Job' : '✨ Create Job'}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sample resume text generator
function sampleResumeText() {
  const samples = [
    `Johnathan Davis
Senior Software Engineer
Email: john.davis@example.com
Phone: +1 (555) 987-6543
LinkedIn: linkedin.com/in/johnathandavis
GitHub: github.com/johndavis

Summary:
Full-stack developer with 8 years of experience building scalable web applications. 
Expert in React, Node.js, and cloud technologies. Led teams of 5-10 developers.

Experience:
- Lead Engineer at TechCorp (2020-Present)
- Senior Developer at StartupInc (2017-2020)
- Software Engineer at WebSolutions (2015-2017)

Skills:
React, TypeScript, Node.js, Python, AWS, Docker, Kubernetes, PostgreSQL, MongoDB

Education:
Bachelor of Science in Computer Science - Stanford University`,

    `Maria Rodriguez
Machine Learning Engineer
Email: maria.rodriguez@example.com
Phone: +1 (555) 456-7890

Summary:
ML engineer with 5 years of experience in computer vision and natural language processing. 
Published researcher with focus on deep learning applications.

Technical Skills:
Python, TensorFlow, PyTorch, Scikit-learn, Docker, Kubernetes, AWS SageMaker

Experience:
- ML Engineer at AI Innovations (2021-Present)
- Data Scientist at DataCorp (2019-2021)
- Research Assistant at University AI Lab (2017-2019)

Education:
Master of Science in Artificial Intelligence - MIT
Bachelor of Science in Computer Science - UC Berkeley`,

    `Alex Thompson
DevOps Engineer
Email: alex.thompson@example.com
Phone: +1 (555) 234-5678

Summary:
Infrastructure specialist with 6 years of experience in cloud architecture and DevOps practices. 
AWS Certified Solutions Architect with expertise in containerization and CI/CD.

Skills:
AWS, Docker, Kubernetes, Terraform, Jenkins, Python, Bash, Prometheus, Grafana

Experience:
- DevOps Lead at CloudScale Inc (2020-Present)
- Infrastructure Engineer at WebServices (2018-2020)
- System Administrator at HostPro (2016-2018)

Certifications:
- AWS Certified Solutions Architect
- Kubernetes Administrator (CKA)
- Terraform Associate`
  ];

  return samples[Math.floor(Math.random() * samples.length)];
}

// Enhanced CSS animations
const styles = `
@keyframes gradient-x {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px) scale(1) rotate(0deg); }
  33% { transform: translateY(-40px) scale(1.05) rotate(5deg); }
  66% { transform: translateY(-20px) scale(0.98) rotate(-5deg); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
}

@keyframes slide-up {
  from { 
    opacity: 0;
    transform: translateY(40px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-down {
  from { 
    opacity: 0;
    transform: translateY(-40px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scale-up {
  from { 
    opacity: 0;
    transform: scale(0.9);
  }
  to { 
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.animate-gradient-x {
  background-size: 400% 400%;
  animation: gradient-x 20s ease infinite;
}

.animate-float {
  animation: float 30s ease-in-out infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}

.animate-slide-up {
  animation: slide-up 0.6s ease-out forwards;
}

.animate-slide-down {
  animation: slide-down 0.6s ease-out forwards;
}

.animate-scale-up {
  animation: scale-up 0.4s ease-out forwards;
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out forwards;
}

.shimmer {
  animation: shimmer 3s infinite;
  background: linear-gradient(
    to right,
    transparent 0%,
    rgba(255, 255, 255, 0.4) 50%,
    transparent 100%
  );
  background-size: 1000px 100%;
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #6366f1, #a855f7);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #4f46e5, #9333ea);
}
`;

const styleSheet = document.createElement('style');
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

// Main Application Component
function EnhancedSmartRecruit() {
  const [jobs, setJobs] = useState(createSampleJobs());
  const [candidates, setCandidates] = useState(createSampleCandidates());
  const [selectedJobId, setSelectedJobId] = useState(() => jobs[0]?.id || null);
  const [ui, setUi] = useState({ 
    tab: 'dashboard',
    modal: null,
    loading: false,
    notification: null
  });

  useEnhancedBroadcast((data) => {
    if (!data) return;
    
    switch (data.type) {
      case 'candidate_update':
        setCandidates(prev => prev.map(c => 
          c.id === data.payload.id ? { ...c, ...data.payload.patch } : c
        ));
        break;
      case 'new_candidate':
        setCandidates(prev => [data.payload, ...prev]);
        break;
      case 'notification':
        showNotification(data.payload.message, data.payload.type);
        break;
    }
  });

  const showNotification = (message, type = 'info') => {
    setUi(prev => ({ ...prev, notification: { message, type } }));
    setTimeout(() => {
      setUi(prev => ({ ...prev, notification: null }));
    }, 4000);
  };

  const addJob = (jobData) => {
    const newJob = {
      ...jobData,
      id: uid('job_'),
      status: 'active',
      created: new Date().toISOString(),
      applicants: 0
    };
    setJobs(prev => [newJob, ...prev]);
    setSelectedJobId(newJob.id);
    showNotification(`🎉 Job "${jobData.title}" created successfully!`, 'success');
  };

  const addCandidate = async (jobId, resumeText) => {
    setUi(prev => ({ ...prev, loading: true }));
    
    try {
      const parsed = await EnhancedAIService.parseResume(resumeText);
      const candidate = {
        ...parsed,
        id: uid('cand_'),
        jobId,
        status: 'applied',
        applied: new Date().toISOString(),
        screenings: [],
        notes: []
      };
      
      setCandidates(prev => [candidate, ...prev]);
      
      const job = jobs.find(j => j.id === jobId);
      if (job) {
        const screening = await EnhancedAIService.screenCandidate(candidate, job);
        setCandidates(prev => prev.map(c => 
          c.id === candidate.id ? { ...c, screenings: [screening], status: 'screened' } : c
        ));
        setJobs(prev => prev.map(j => 
          j.id === jobId ? { ...j, applicants: j.applicants + 1 } : j
        ));
      }
      
      showNotification(`✨ Candidate ${candidate.name} added and screened!`, 'success');
      broadcastMessage({ type: 'new_candidate', payload: candidate });
      
    } catch (error) {
      showNotification('❌ Failed to process candidate', 'error');
    } finally {
      setUi(prev => ({ ...prev, loading: false }));
    }
  };

  const updateCandidate = (candidateId, updates) => {
    setCandidates(prev => prev.map(c => 
      c.id === candidateId ? { ...c, ...updates } : c
    ));
    broadcastMessage({ 
      type: 'candidate_update', 
      payload: { id: candidateId, patch: updates } 
    });
  };

  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];
  const jobCandidates = candidates.filter(c => c.jobId === selectedJobId);

  return (
    <div className="min-h-screen bg-transparent text-gray-900">
      <AnimatedBackground />
      
      {/* Notification System */}
      {ui.notification && (
        <div className="fixed top-8 right-8 z-50 animate-slide-down">
          <div className="relative">
            <div className={`absolute inset-0 rounded-2xl blur-xl opacity-50 ${
              ui.notification.type === 'success' ? 'bg-green-500' :
              ui.notification.type === 'error' ? 'bg-red-500' :
              'bg-blue-500'
            }`}></div>
            <div className={`relative p-6 rounded-2xl shadow-2xl border-2 ${
              ui.notification.type === 'success' ? 'bg-green-50 border-green-200' :
              ui.notification.type === 'error' ? 'bg-red-50 border-red-200' :
              'bg-blue-50 border-blue-200'
            }`}>
              <div className="flex items-center space-x-4">
                <span className="text-3xl">
                  {ui.notification.type === 'success' ? '✅' :
                   ui.notification.type === 'error' ? '❌' : 'ℹ️'}
                </span>
                <span className="font-bold text-gray-900">{ui.notification.message}</span>
                <button 
                  onClick={() => setUi(prev => ({ ...prev, notification: null }))}
                  className="text-gray-500 hover:text-gray-700 font-bold text-xl transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ULTIMATE Navigation */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-3xl border-b-2 border-white/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center space-x-5 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow"></div>
                <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-3xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl">
                  <span className="text-white font-black text-3xl">S</span>
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SmartRecruit
                </h1>
                <p className="text-xs text-gray-600 font-black uppercase tracking-wider">AI-Powered Excellence</p>
              </div>
            </div>

            <nav className="hidden lg:flex items-center space-x-2 bg-white/60 backdrop-blur-xl rounded-full p-2 shadow-2xl border-2 border-white/40">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: '📊' },
                { id: 'jobs', label: 'Jobs', icon: '💼' },
                { id: 'candidates', label: 'Candidates', icon: '👥' },
                { id: 'analytics', label: 'Analytics', icon: '📈' },
                { id: 'collaboration', label: 'Team', icon: '💬' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setUi(prev => ({ ...prev, tab: tab.id }))}
                  className={`relative flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-black transition-all duration-500 ${
                    ui.tab === tab.id 
                      ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 text-white shadow-2xl scale-110' 
                      : 'text-gray-700 hover:text-gray-900 hover:bg-white/80 hover:scale-105'
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span>{tab.label}</span>
                  {ui.tab === tab.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-2xl opacity-50 -z-10 animate-pulse-glow"></div>
                  )}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <button className="relative p-3 text-gray-600 hover:text-indigo-600 transition-colors transform hover:scale-110 duration-300">
                <span className="text-2xl">🔔</span>
                <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button 
                onClick={() => setUi(prev => ({ ...prev, modal: 'create-job' }))}
                className="relative group px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 text-white rounded-full font-black overflow-hidden shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.8)] transition-all duration-500 hover:scale-110"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span className="text-xl">+</span>
                  <span>New Job</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 shimmer"></div>
              </button>
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-sm font-black text-white">JD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="space-y-8">
          {ui.tab === 'dashboard' && selectedJob && (
            <DashboardView 
              job={selectedJob}
              candidates={jobCandidates}
              onAddCandidate={addCandidate}
              loading={ui.loading}
              onUpdateCandidate={updateCandidate}
            />
          )}

          {ui.tab === 'jobs' && (
            <JobsView 
              jobs={jobs}
              onAddJob={addJob}
              onEditJob={(jobId, updates) => {
                setJobs(prev => prev.map(j => j.id === jobId ? { ...j, ...updates } : j));
                showNotification('✅ Job updated successfully!', 'success');
              }}
            />
          )}

          {ui.tab === 'candidates' && (
            <CandidatesView 
              candidates={candidates}
              jobs={jobs}
              onUpdateCandidate={updateCandidate}
            />
          )}

          {ui.tab === 'analytics' && (
            <AnalyticsView 
              jobs={jobs}
              candidates={candidates}
            />
          )}

          {ui.tab === 'collaboration' && (
            <CollaborationView 
              candidates={candidates}
              onUpdateCandidate={updateCandidate}
            />
          )}
        </div>
      </main>

      {ui.modal === 'create-job' && (
        <CreateJobModal
          onClose={() => setUi(prev => ({ ...prev, modal: null }))}
          onCreate={addJob}
        />
      )}
    </div>
  );
}

export default EnhancedSmartRecruit;