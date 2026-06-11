import React, { useEffect, useState } from 'react';
import api from '../services/api';
import type { DashboardStats } from '../types';
import { 
  Users, 
  Award, 
  CheckCircle2, 
  TrendingUp, 
  BrainCircuit, 
  ShieldCheck, 
  Sparkles, 
  Loader2 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area 
} from 'recharts';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/analytics/dashboard');
        setStats(response.data);
      } catch (err: any) {
        console.error(err);
        setError('Failed to load dashboard metrics.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '0.75rem' }}>
        <Loader2 className="animate-spin" size={24} color="#9C7A53" />
        <span style={{ fontSize: '1rem', color: '#A0AEC0' }}>Compiling workforce intelligence...</span>
        <style>{`
          .animate-spin {
            animation: spin 1.5s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div style={{ padding: '2rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '8px', color: '#F87171' }}>
        <p>{error || 'An unexpected error occurred while compiling analytics.'}</p>
      </div>
    );
  }

  // Map department performance data for Bar Chart
  const deptPerformanceData = stats.departmentPerformance.map(d => ({
    name: d.departmentName,
    Score: Math.round(d.averageScore),
    Employees: d.employeeCount
  }));

  // Map skill distribution data for Pie Chart
  const skillDistData = Object.entries(stats.skillDistribution).map(([name, count]) => ({
    name,
    value: count
  }));

  // Map proficiency level data for Area Chart
  const proficiencyDistData = Object.entries(stats.proficiencyDistribution).map(([level, count]) => ({
    level,
    count
  }));

  const COLORS = ['#9C7A53', '#1E3538', '#2C5E43', '#D97706', '#4B5563', '#2563EB'];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
    >
      {/* Title */}
      <div>
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#9C7A53', fontWeight: 650 }}>Executive Intelligence</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF', marginTop: '0.25rem' }}>Workforce Dashboard</h1>
      </div>

      {/* Grid of Key Metrics Cards */}
      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        
        {/* Card 1: Total Employees */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#A0AEC0', fontWeight: 500 }}>Active Talent Force</span>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem' }}>{stats.totalEmployees}</h3>
            <span style={{ fontSize: '0.75rem', color: '#4ADE80', display: 'block', marginTop: '0.5rem' }}>↑ Live headcount sync</span>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(30, 53, 56, 0.4)', borderRadius: '10px', border: '1px solid rgba(30, 53, 56, 0.6)' }}>
            <Users size={22} color="#9C7A53" />
          </div>
        </div>

        {/* Card 2: Total Assessments */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#A0AEC0', fontWeight: 500 }}>Assessments Available</span>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem' }}>{stats.totalAssessments}</h3>
            <span style={{ fontSize: '0.75rem', color: '#9C7A53', display: 'block', marginTop: '0.5rem' }}>Multi-category grading</span>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(156, 122, 83, 0.1)', borderRadius: '10px', border: '1px solid rgba(156, 122, 83, 0.2)' }}>
            <Award size={22} color="#9C7A53" />
          </div>
        </div>

        {/* Card 3: Average Score */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#A0AEC0', fontWeight: 500 }}>Average Competency Score</span>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem' }}>{Math.round(stats.averageScore)}%</h3>
            <span style={{ fontSize: '0.75rem', color: '#4ADE80', display: 'block', marginTop: '0.5rem' }}>Target: 70% passing</span>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(30, 53, 56, 0.4)', borderRadius: '10px', border: '1px solid rgba(30, 53, 56, 0.6)' }}>
            <TrendingUp size={22} color="#9C7A53" />
          </div>
        </div>

        {/* Card 4: Completion Rate */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#A0AEC0', fontWeight: 500 }}>Test Completion Rate</span>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem' }}>{Math.round(stats.completionRate)}%</h3>
            <span style={{ fontSize: '0.75rem', color: '#9C7A53', display: 'block', marginTop: '0.5rem' }}>Assigned vs completed</span>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(156, 122, 83, 0.1)', borderRadius: '10px', border: '1px solid rgba(156, 122, 83, 0.2)' }}>
            <CheckCircle2 size={22} color="#9C7A53" />
          </div>
        </div>
      </motion.div>

      {/* Grid of Main Analytics Charts */}
      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
        
        {/* Chart 1: Department Performance */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Department Competency & Size</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptPerformanceData}>
                <XAxis dataKey="name" stroke="#718096" fontSize={11} tickLine={false} />
                <YAxis stroke="#718096" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F1719', borderColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '8px', color: '#FFFFFF' }}
                  itemStyle={{ color: '#9C7A53' }}
                />
                <Bar dataKey="Score" name="Avg Score (%)" fill="#9C7A53" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Employees" name="Headcount" fill="#1E3538" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Skill Competency Distribution */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Talent Skill Breakdown</h3>
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', height: '300px' }}>
            {skillDistData.length > 0 ? (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ResponsiveContainer width="50%" height="100%">
                  <PieChart>
                    <Pie
                      data={skillDistData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {skillDistData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0F1719', borderColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '8px', color: '#FFFFFF' }} />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Custom Legend */}
                <div style={{ width: '50%', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem', overflowY: 'auto', maxHeight: '250px' }}>
                  {skillDistData.map((entry, index) => (
                    <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: COLORS[index % COLORS.length] }} />
                      <span style={{ color: '#E2E8F0', fontWeight: 550 }}>{entry.name}</span>
                      <span style={{ color: '#718096' }}>({entry.value})</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>No skill registry entries found.</p>
            )}
          </div>
        </div>

        {/* Chart 3: Skill Proficiency Distribution */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '12px',
          padding: '2rem',
          gridColumn: 'span 1'
        }} className="md:col-span-2">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Skill Proficiency Progression</h3>
          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={proficiencyDistData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9C7A53" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#9C7A53" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="level" stroke="#718096" fontSize={11} tickLine={false} />
                <YAxis stroke="#718096" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0F1719', borderColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '8px', color: '#FFFFFF' }} />
                <Area type="monotone" dataKey="count" name="Verified Skills Count" stroke="#9C7A53" strokeWidth={2} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Grid of AI Insights Panel */}
      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
        
        {/* Insight Card 1: Skill Gaps */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(156, 122, 83, 0.15)', // Amber hint
          borderRadius: '12px',
          padding: '2rem',
          background: 'linear-gradient(135deg, #0F1719 0%, #121819 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <BrainCircuit size={22} color="#9C7A53" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              AI Skill Gap Analyzer <Sparkles size={16} color="#9C7A53" />
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.skillGaps.length > 0 ? (
              stats.skillGaps.map((gap, index) => (
                <div key={index} style={{
                  padding: '1rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>{gap.skillName} Gap detected</span>
                    <span style={{ fontSize: '0.75rem', color: '#A0AEC0' }}>Department: {gap.departmentName}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ fontSize: '0.8rem', textAlign: 'right' }}>
                      <p style={{ color: '#E2E8F0', fontWeight: 500 }}>Target: {gap.requiredCount}</p>
                      <p style={{ color: '#718096' }}>Current: {gap.currentCount}</p>
                    </div>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontWeight: 650,
                      backgroundColor: gap.gapLevel === 'HIGH' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(217, 119, 6, 0.1)',
                      color: gap.gapLevel === 'HIGH' ? '#EF4444' : '#D97706',
                      border: gap.gapLevel === 'HIGH' ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(217, 119, 6, 0.2)'
                    }}>{gap.gapLevel} PRIORITY</span>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.08)', borderRadius: '8px', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                <ShieldCheck size={18} />
                <span style={{ fontSize: '0.85rem' }}>All skill requirements fully satisfied across departments.</span>
              </div>
            )}
          </div>
        </div>

        {/* Insight Card 2: Top Talents */}
        <div style={{
          backgroundColor: '#0F1719',
          border: '1px solid rgba(30, 53, 56, 0.6)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Award size={22} color="#9C7A53" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', fontFamily: 'var(--font-display)' }}>High-Performing Top Talents</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {stats.topTalents.length > 0 ? (
              stats.topTalents.map((talent, index) => (
                <div key={index} style={{
                  padding: '1rem',
                  backgroundColor: 'rgba(10, 15, 16, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#FFFFFF' }}>{talent.employeeName}</span>
                    <span style={{ fontSize: '0.75rem', color: '#A0AEC0' }}>{talent.departmentName}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#4ADE80' }}>
                      {Math.round(talent.averageAssessmentScore)}% Avg Rating
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#9C7A53' }}>
                      {talent.verifiedSkillsCount} verified skills
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>No employees qualify as top talents yet. Requires &gt;80% average assessment rating.</p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Grid of Recent Actions Activity Log */}
      <motion.div variants={itemVariants} style={{
        backgroundColor: '#0F1719',
        border: '1px solid rgba(255, 255, 255, 0.04)',
        borderRadius: '12px',
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Recent System & Test Activity</h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#718096' }}>
                <th style={{ padding: '0.85rem', fontWeight: 600 }}>Employee</th>
                <th style={{ padding: '0.85rem', fontWeight: 600 }}>Action Description</th>
                <th style={{ padding: '0.85rem', fontWeight: 600 }}>Outcome / State</th>
                <th style={{ padding: '0.85rem', fontWeight: 600 }}>Time Frame</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentActivity.length > 0 ? (
                stats.recentActivity.map((activity, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.02)', color: '#E2E8F0' }}>
                    <td style={{ padding: '1rem 0.85rem', fontWeight: 650 }}>{activity.employeeName}</td>
                    <td style={{ padding: '1rem 0.85rem', color: '#A0AEC0' }}>{activity.action}</td>
                    <td style={{ padding: '1rem 0.85rem' }}>
                      <span style={{
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: activity.result.includes('PASSED') ? 'rgba(74, 222, 128, 0.08)' : activity.result.includes('FAILED') ? 'rgba(239, 68, 68, 0.08)' : 'rgba(156, 122, 83, 0.08)',
                        color: activity.result.includes('PASSED') ? '#4ADE80' : activity.result.includes('FAILED') ? '#F87171' : '#9C7A53',
                        border: activity.result.includes('PASSED') ? '1px solid rgba(74, 222, 128, 0.15)' : activity.result.includes('FAILED') ? '1px solid rgba(239, 68, 68, 0.15)' : '1px solid rgba(156, 122, 83, 0.15)'
                      }}>{activity.result}</span>
                    </td>
                    <td style={{ padding: '1rem 0.85rem', color: '#718096', fontSize: '0.8rem' }}>{activity.timeAgo}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} style={{ padding: '1.5rem', textAlign: 'center', color: '#A0AEC0' }}>No recent events recorded.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
