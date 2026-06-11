import React, { useEffect, useState } from 'react';
import api from '../services/api';
import type { DashboardStats } from '../types';
import { 
  Sparkles, 
  AlertTriangle, 
  Award, 
  BookMarked, 
  Activity,
  ArrowRight,
  Loader2
} from 'lucide-react';

const Insights: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await api.get('/analytics/insights');
        setStats(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to compile workforce insights.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '0.75rem' }}>
        <Loader2 className="animate-spin" size={24} color="#9C7A53" />
        <span style={{ fontSize: '1rem', color: '#A0AEC0' }}>Running machine learning diagnostics...</span>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div style={{ padding: '2rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '8px', color: '#F87171' }}>
        <p>{error || 'An unexpected error occurred.'}</p>
      </div>
    );
  }

  // Derive Department Risk Analysis
  const riskAnalysis = stats.departmentPerformance.map(d => {
    let riskLevel: 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';
    let riskReason = 'Healthy metrics';

    if (d.averageScore < 70 && d.employeeCount > 0) {
      riskLevel = 'HIGH';
      riskReason = 'Average competency rating drops below passing threshold (70%).';
    } else if (d.completionRate < 60 && d.employeeCount > 0) {
      riskLevel = 'MEDIUM';
      riskReason = 'Exam completion rates are low. Pending assessments count is high.';
    } else if (d.employeeCount === 0) {
      riskLevel = 'MEDIUM';
      riskReason = 'No active headcount assigned. Operational risk.';
    }

    return {
      name: d.departmentName,
      averageScore: d.averageScore,
      completionRate: d.completionRate,
      riskLevel,
      riskReason
    };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#9C7A53', fontWeight: 650 }}>AI Engine</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            Workforce Insights <Sparkles size={24} color="#9C7A53" />
          </h1>
        </div>
      </div>

      {/* Grid: Skill Gap Detection & Training Recommendations */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
        
        {/* Panel 1: Skill Gaps */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={20} color="#9C7A53" /> Target Skill Gaps
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.skillGaps.length > 0 ? (
              stats.skillGaps.map((gap, index) => (
                <div key={index} style={{
                  padding: '1.25rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  borderLeft: gap.gapLevel === 'HIGH' ? '4px solid #EF4444' : '4px solid #D97706',
                  borderRadius: '0 8px 8px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 750, color: '#FFFFFF' }}>{gap.skillName} Deficiency</h4>
                    <p style={{ fontSize: '0.75rem', color: '#A0AEC0', marginTop: '0.25rem' }}>Department: {gap.departmentName} ({gap.currentCount}/{gap.requiredCount} met)</p>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span style={{
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontWeight: 650,
                      backgroundColor: gap.gapLevel === 'HIGH' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(217, 119, 6, 0.1)',
                      color: gap.gapLevel === 'HIGH' ? '#EF4444' : '#D97706'
                    }}>{gap.gapLevel} Priority</span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>No critical skill gaps identified in database.</p>
            )}
          </div>
        </div>

        {/* Panel 2: Learning & Training Recommendations */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookMarked size={20} color="#9C7A53" /> Prescribed Training Tracks
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.skillGaps.length > 0 ? (
              stats.skillGaps.map((gap, index) => (
                <div key={index} style={{
                  padding: '1.25rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.02)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#9C7A53', fontWeight: 600 }}>Training recommendation</span>
                    <span style={{ fontSize: '0.75rem', color: '#A0AEC0' }}>Target: {gap.skillName}</span>
                  </div>
                  
                  <p style={{ fontSize: '0.85rem', color: '#E2E8F0', fontWeight: 550 }}>
                    In-house mentorship: Pair {gap.departmentName} members with high-proficiency experts.
                  </p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#9C7A53', fontSize: '0.8rem', marginTop: '0.75rem', cursor: 'pointer' }}>
                    <span>Launch course path</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>All skill pipelines are currently healthy.</p>
            )}
          </div>
        </div>
      </div>

      {/* Grid: Department Operational Risk & Promotional Tracks */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
        
        {/* Panel 3: Department Risk Analysis */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="#9C7A53" /> Operational Risk Audit
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {riskAnalysis.map((risk, index) => (
              <div key={index} style={{
                padding: '1.25rem',
                backgroundColor: 'rgba(10, 15, 16, 0.6)',
                border: '1px solid rgba(255,255,255,0.02)',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF' }}>{risk.name} Department</h4>
                  <p style={{ fontSize: '0.75rem', color: '#718096', marginTop: '0.25rem' }}>{risk.riskReason}</p>
                </div>
                
                <span style={{
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.7rem',
                  fontWeight: 650,
                  backgroundColor: risk.riskLevel === 'HIGH' ? 'rgba(239, 68, 68, 0.1)' : risk.riskLevel === 'MEDIUM' ? 'rgba(217, 119, 6, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                  color: risk.riskLevel === 'HIGH' ? '#EF4444' : risk.riskLevel === 'MEDIUM' ? '#D97706' : '#10B981'
                }}>{risk.riskLevel} RISK</span>
              </div>
            ))}
          </div>
        </div>

        {/* Panel 4: Top Talent Promotion Tracks */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={20} color="#9C7A53" /> Leadership & Promotional Track
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.topTalents.length > 0 ? (
              stats.topTalents.map((talent, index) => (
                <div key={index} style={{
                  padding: '1.25rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  border: '1px solid rgba(255,255,255,0.02)',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF' }}>{talent.employeeName}</h4>
                    <p style={{ fontSize: '0.75rem', color: '#A0AEC0', marginTop: '0.25rem' }}>Dept: {talent.departmentName} / score: {Math.round(talent.averageAssessmentScore)}%</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#4ADE80' }}>Promote Candidate</span>
                    <span style={{ fontSize: '0.7rem', color: '#9C7A53' }}>High competency benchmark</span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>No top talent matches ready for promotional pipelines.</p>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Insights;
