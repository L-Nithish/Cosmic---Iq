import React, { useEffect, useState } from 'react';
import api from '../services/api';
import type { Assessment, Employee, AssessmentResult } from '../types';
import { useAuth } from '../hooks/useAuth';
import { 
  Plus, 
  Trash2, 
  Play, 
  Clock, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  Send, 
  Loader2,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Assessments: React.FC = () => {
  const { user } = useAuth();
  
  // Data lists
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [history, setHistory] = useState<AssessmentResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [activeTestResultId, setActiveTestResultId] = useState<string | null>(null);
  const [activeTest, setActiveTest] = useState<Assessment | null>(null);

  // Create Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Software Engineering');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [passingScore, setPassingScore] = useState(70);
  
  // Create Questions Structure
  const [questions, setQuestions] = useState<any[]>([
    {
      questionText: '',
      questionType: 'MULTIPLE_CHOICE',
      points: 25,
      options: [
        { optionText: '', isCorrect: true },
        { optionText: '', isCorrect: false },
        { optionText: '', isCorrect: false },
        { optionText: '', isCorrect: false }
      ]
    }
  ]);

  // Assign Fields
  const [selectedAssessmentId, setSelectedAssessmentId] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');

  // Active Test Execution State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({}); // questionId -> optionId
  const [timeLeft, setTimeLeft] = useState(0); // seconds
  const [testCompletedResult, setTestCompletedResult] = useState<AssessmentResult | null>(null);

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const testQuestions = activeTest?.questions || [];

  const fetchAssessments = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/assessments');
      setAssessments(res.data.content);
      
      if (user?.employeeId) {
        const historyRes = await api.get(`/assessments/history/${user.employeeId}`);
        setHistory(historyRes.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees', { params: { size: 100 } });
      setEmployees(res.data.content);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAssessments();
    if (user?.role === 'ROLE_ADMIN' || user?.role === 'ROLE_MANAGER') {
      fetchEmployees();
    }
  }, [user]);

  // Countdown timer handler for active test taking
  useEffect(() => {
    if (activeTestResultId && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (activeTestResultId && timeLeft === 0) {
      // Auto-submit when timer hits zero
      handleTestSubmit();
    }
  }, [timeLeft, activeTestResultId]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    
    // Simple validation
    if (questions.some(q => !q.questionText.trim() || q.options.some((o: any) => !o.optionText.trim()))) {
      setFormError('All question texts and option texts must be filled out.');
      return;
    }

    try {
      await api.post('/assessments', {
        title,
        description,
        category,
        durationMinutes,
        passingScore,
        questions
      });
      setFormSuccess('Assessment successfully created!');
      setTimeout(() => {
        setIsCreateOpen(false);
        resetCreateForm();
        fetchAssessments();
      }, 1500);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Failed to create assessment.');
    }
  };

  const handleAssignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    try {
      await api.post('/assessments/assign', {
        assessmentId: selectedAssessmentId,
        employeeId: selectedEmployeeId
      });
      setFormSuccess('Assessment assigned successfully!');
      setTimeout(() => {
        setIsAssignOpen(false);
        setSelectedAssessmentId('');
        setSelectedEmployeeId('');
        setFormSuccess('');
        fetchAssessments();
      }, 1500);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Failed to assign assessment.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this assessment? This action is permanent.')) return;
    try {
      await api.delete(`/assessments/${id}`);
      fetchAssessments();
    } catch (err) {
      console.error(err);
    }
  };

  // Start taking an assessment
  const handleStartTest = async (assessment: Assessment, resultId: string) => {
    try {
      // Fetch full questions list from backend (answers hidden)
      const res = await api.get(`/assessments/${assessment.id}`);
      setActiveTest(res.data);
      setActiveTestResultId(resultId);
      setCurrentQuestionIdx(0);
      setSelectedAnswers({});
      setTimeLeft(assessment.durationMinutes * 60);
      setTestCompletedResult(null);
    } catch (err) {
      console.error(err);
      alert('Failed to load test questions.');
    }
  };

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleTestSubmit = async () => {
    if (!activeTestResultId || !activeTest) return;
    
    // Map selectedAnswers map to the expected Answers DTO format
    const answersList = Object.entries(selectedAnswers).map(([qId, oId]) => ({
      questionId: qId,
      selectedOptionId: oId
    }));

    try {
      const res = await api.post(`/assessments/submit/${activeTestResultId}`, {
        employeeId: user?.employeeId,
        answers: answersList
      });
      setTestCompletedResult(res.data);
      setActiveTestResultId(null); // Stop timer
      fetchAssessments(); // Refresh lists and history
    } catch (err) {
      console.error(err);
      alert('Error grading assessment.');
    }
  };

  // Question editing helpers in Create form
  const addQuestionField = () => {
    setQuestions(prev => [
      ...prev,
      {
        questionText: '',
        questionType: 'MULTIPLE_CHOICE',
        points: 25,
        options: [
          { optionText: '', isCorrect: true },
          { optionText: '', isCorrect: false },
          { optionText: '', isCorrect: false },
          { optionText: '', isCorrect: false }
        ]
      }
    ]);
  };

  const removeQuestionField = (idx: number) => {
    setQuestions(prev => prev.filter((_, i) => i !== idx));
  };

  const updateQuestionText = (idx: number, text: string) => {
    setQuestions(prev => {
      const next = [...prev];
      next[idx].questionText = text;
      return next;
    });
  };

  const updateOptionText = (qIdx: number, oIdx: number, text: string) => {
    setQuestions(prev => {
      const next = [...prev];
      next[qIdx].options[oIdx].optionText = text;
      return next;
    });
  };

  const setCorrectOption = (qIdx: number, oIdx: number) => {
    setQuestions(prev => {
      const next = [...prev];
      next[qIdx].options = next[qIdx].options.map((opt: any, idx: number) => ({
        ...opt,
        isCorrect: idx === oIdx
      }));
      return next;
    });
  };

  const resetCreateForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Software Engineering');
    setDurationMinutes(30);
    setPassingScore(70);
    setQuestions([
      {
        questionText: '',
        questionType: 'MULTIPLE_CHOICE',
        points: 25,
        options: [
          { optionText: '', isCorrect: true },
          { optionText: '', isCorrect: false },
          { optionText: '', isCorrect: false },
          { optionText: '', isCorrect: false }
        ]
      }
    ]);
    setFormError('');
    setFormSuccess('');
  };

  // Render timer
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Active Test Taking Window Overlay */}
      {activeTestResultId && activeTest && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#070C0D', zIndex: 1000, padding: '2rem', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-sans)' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '1.5rem', marginBottom: '2.5rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9C7A53', fontWeight: 650 }}>Assessment Window</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.2rem' }}>{activeTest.title}</h2>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px', color: '#F87171', fontWeight: 600 }}>
              <Clock size={16} />
              <span>{formatTime(timeLeft)} Remaining</span>
            </div>
          </div>

          {/* Test Main Area */}
          {testQuestions.length > 0 && (
            <div style={{ flex: 1, display: 'flex', gap: '3rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
              {/* Question card */}
              <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1rem', fontWeight: 600, color: '#9C7A53' }}>Question {currentQuestionIdx + 1} of {testQuestions.length}</span>
                  <span style={{ fontSize: '0.75rem', color: '#718096', padding: '0.15rem 0.5rem', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '4px' }}>
                    {testQuestions[currentQuestionIdx].points} Points
                  </span>
                </div>
                
                <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4 }}>
                  {testQuestions[currentQuestionIdx].questionText}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                  {testQuestions[currentQuestionIdx].options.map((opt) => {
                    const isSelected = selectedAnswers[testQuestions[currentQuestionIdx].id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectAnswer(testQuestions[currentQuestionIdx].id, opt.id)}
                        style={{
                          padding: '1.25rem 1.5rem',
                          backgroundColor: isSelected ? 'rgba(156, 122, 83, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                          border: isSelected ? '1px solid rgba(156, 122, 83, 0.4)' : '1px solid rgba(255, 255, 255, 0.05)',
                          borderRadius: '8px',
                          color: isSelected ? '#FFFFFF' : '#E2E8F0',
                          textAlign: 'left',
                          fontSize: '0.95rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            border: '2px solid',
                            borderColor: isSelected ? '#9C7A53' : 'rgba(255,255,255,0.2)',
                            backgroundColor: isSelected ? '#9C7A53' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFFFFF' }} />}
                          </div>
                          <span>{opt.optionText}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Question navigation controls */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', borderTop: '1px solid rgba(255, 255, 255, 0.03)', paddingTop: '2rem' }}>
                  <button
                    disabled={currentQuestionIdx === 0}
                    onClick={() => setCurrentQuestionIdx(prev => prev - 1)}
                    style={{
                      padding: '0.85rem 1.5rem',
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: currentQuestionIdx === 0 ? '#4A5568' : '#E2E8F0',
                      borderRadius: '6px',
                      cursor: currentQuestionIdx === 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    Previous Question
                  </button>

                  {currentQuestionIdx < testQuestions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIdx(prev => prev + 1)}
                      style={{
                        padding: '0.85rem 1.5rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: '#FFFFFF',
                        borderRadius: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      onClick={handleTestSubmit}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.85rem 2rem',
                        backgroundColor: '#9C7A53',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: 650,
                        cursor: 'pointer'
                      }}
                    >
                      <Send size={16} />
                      <span>Submit & Grade</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Sidebar */}
              <div style={{ flex: 1, borderLeft: '1px solid rgba(255,255,255,0.03)', paddingLeft: '2.5rem' }}>
                <h4 style={{ fontSize: '0.9rem', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Test Grid</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem' }}>
                  {testQuestions.map((q, idx) => {
                    const isAnswered = !!selectedAnswers[q.id];
                    const isCurrent = idx === currentQuestionIdx;
                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIdx(idx)}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '6px',
                          border: isCurrent ? '2px solid #9C7A53' : '1px solid rgba(255, 255, 255, 0.05)',
                          backgroundColor: isCurrent ? 'rgba(156, 122, 83, 0.1)' : isAnswered ? 'rgba(30, 53, 56, 0.5)' : 'rgba(255, 255, 255, 0.01)',
                          color: isCurrent ? '#9C7A53' : isAnswered ? '#FFFFFF' : '#718096',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Test Completed Screen Modal Overlay */}
      <AnimatePresence>
        {testCompletedResult && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1.5rem' }}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: '500px',
                backgroundColor: '#0F1719',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '3rem 2.5rem',
                textAlign: 'center'
              }}
            >
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: testCompletedResult.status === 'PASSED' ? 'rgba(74, 222, 128, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                border: testCompletedResult.status === 'PASSED' ? '2px solid #4ADE80' : '2px solid #EF4444',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                {testCompletedResult.status === 'PASSED' ? (
                  <CheckCircle2 size={32} color="#4ADE80" />
                ) : (
                  <AlertTriangle size={32} color="#EF4444" />
                )}
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.25rem' }}>
                {testCompletedResult.status === 'PASSED' ? 'Assessment Passed!' : 'Assessment Failed'}
              </h2>
              <p style={{ color: '#A0AEC0', fontSize: '0.9rem', marginBottom: '2rem' }}>{testCompletedResult.assessmentTitle}</p>

              <div style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(10, 15, 16, 0.6)',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.03)',
                display: 'flex',
                justifyContent: 'space-around',
                marginBottom: '2rem'
              }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: '#718096', display: 'block' }}>Score Achieved</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>{testCompletedResult.score}/{testCompletedResult.maxScore}</span>
                </div>
                <div style={{ borderLeft: '1px solid rgba(255,255,255,0.05)' }} />
                <div>
                  <span style={{ fontSize: '0.85rem', color: '#718096', display: 'block' }}>Percentage</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: 700, color: testCompletedResult.status === 'PASSED' ? '#4ADE80' : '#EF4444' }}>
                    {Math.round(testCompletedResult.percentage || 0)}%
                  </span>
                </div>
              </div>

              <button
                onClick={() => setTestCompletedResult(null)}
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  backgroundColor: '#9C7A53',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 650,
                  cursor: 'pointer'
                }}
              >
                Return to Panel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Panel View */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#9C7A53', fontWeight: 650 }}>Assessment Engine</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF', marginTop: '0.25rem' }}>Workforce Assessments</h1>
        </div>

        <div style={{ display: 'inline-flex', gap: '0.75rem' }}>
          {user && (user.role === 'ROLE_ADMIN' || user.role === 'ROLE_MANAGER') && (
            <>
              <button 
                onClick={() => setIsAssignOpen(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.85rem 1.25rem',
                  backgroundColor: 'rgba(30, 53, 56, 0.4)',
                  color: '#9C7A53',
                  border: '1px solid rgba(30, 53, 56, 0.8)',
                  borderRadius: '6px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <Activity size={16} />
                <span>Assign Test</span>
              </button>

              <button 
                onClick={() => { resetCreateForm(); setIsCreateOpen(true); }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.85rem 1.5rem',
                  backgroundColor: '#9C7A53',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <Plus size={16} />
                <span>Create Assessment</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Split view: Assessments list & User Personal History */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        {/* Left: Assessments List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', fontFamily: 'var(--font-display)' }}>Available Exams</h3>
          
          {isLoading ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '2rem', color: '#A0AEC0' }}>
              <Loader2 className="animate-spin" size={18} />
              <span>Fetching exams list...</span>
            </div>
          ) : assessments.length > 0 ? (
            assessments.map((asm) => {
              // Check if user has an assigned test pending
              const pendingTest = history.find(h => h.assessmentId === asm.id && h.status === 'IN_PROGRESS');
              
              return (
                <div key={asm.id} style={{
                  padding: '1.5rem',
                  backgroundColor: '#0F1719',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#9C7A53', fontWeight: 600, padding: '0.15rem 0.5rem', backgroundColor: 'rgba(30, 53, 56, 0.3)', borderRadius: '4px' }}>
                        {asm.category}
                      </span>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem' }}>{asm.title}</h4>
                    </div>
                    {user && user.role === 'ROLE_ADMIN' && (
                      <button onClick={() => handleDelete(asm.id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <p style={{ fontSize: '0.85rem', color: '#A0AEC0', lineHeight: 1.5 }}>{asm.description}</p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.03)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#718096' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={14} /> {asm.durationMinutes} Mins
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Award size={14} /> Passing: {Math.round(asm.passingScore)}%
                      </span>
                    </div>

                    {pendingTest ? (
                      <button
                        onClick={() => handleStartTest(asm, pendingTest.id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.5rem 1rem',
                          backgroundColor: '#9C7A53',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        <Play size={12} fill="#FFFFFF" />
                        <span>Resume Test</span>
                      </button>
                    ) : user?.role === 'ROLE_EMPLOYEE' ? (
                      // Self-assign open capability for employee testing demonstration
                      <button
                        onClick={async () => {
                          try {
                            const assignRes = await api.post('/assessments/assign', {
                              assessmentId: asm.id,
                              employeeId: user.employeeId
                            });
                            handleStartTest(asm, assignRes.data.id);
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.5rem 1rem',
                          backgroundColor: 'rgba(156, 122, 83, 0.1)',
                          border: '1px solid rgba(156, 122, 83, 0.2)',
                          color: '#9C7A53',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        <Play size={12} fill="#9C7A53" />
                        <span>Take Exam</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })
          ) : (
            <p style={{ color: '#A0AEC0', fontSize: '0.9rem' }}>No assessments registered in database.</p>
          )}
        </div>

        {/* Right: Personal Assessment Results History */}
        {user?.role === 'ROLE_EMPLOYEE' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF', fontFamily: 'var(--font-display)' }}>Personal Grading Sheet</h3>
            
            <div style={{
              backgroundColor: '#0F1719',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              borderRadius: '12px',
              padding: '1.5rem'
            }}>
              {history.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {history.map((record) => (
                    <div key={record.id} style={{
                      padding: '1rem',
                      backgroundColor: 'rgba(10, 15, 16, 0.4)',
                      border: '1px solid rgba(255,255,255,0.02)',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 650, color: '#FFFFFF' }}>{record.assessmentTitle}</span>
                        <span style={{ fontSize: '0.75rem', color: '#718096' }}>Category: {record.assessmentCategory}</span>
                      </div>
                      
                      <div style={{ textAlign: 'right' }}>
                        {record.status === 'IN_PROGRESS' ? (
                          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#9C7A53', backgroundColor: 'rgba(156, 122, 83, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                            IN PROGRESS
                          </span>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.2rem' }}>
                            <span style={{
                              fontSize: '0.8rem',
                              fontWeight: 650,
                              color: record.status === 'PASSED' ? '#4ADE80' : '#EF4444',
                              backgroundColor: record.status === 'PASSED' ? 'rgba(74, 222, 128, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                              padding: '0.2rem 0.5rem',
                              borderRadius: '4px'
                            }}>{record.status} ({Math.round(record.percentage || 0)}%)</span>
                            <span style={{ fontSize: '0.7rem', color: '#718096' }}>Score: {record.score}/{record.maxScore}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#A0AEC0', fontSize: '0.9rem', textAlign: 'center', padding: '1.5rem' }}>No assessments completed yet.</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ASSIGN ASSESSMENT MODAL */}
      <AnimatePresence>
        {isAssignOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1.5rem' }}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: '500px',
                backgroundColor: '#0F1719',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2.5rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#FFFFFF' }}>Assign Assessment</h3>
                <button onClick={() => setIsAssignOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                  <X size={20} />
                </button>
              </div>

              {formError && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px', color: '#F87171', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formError}</div>}
              {formSuccess && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(74, 222, 128, 0.08)', border: '1px solid rgba(74, 222, 128, 0.15)', borderRadius: '6px', color: '#4ADE80', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formSuccess}</div>}

              <form onSubmit={handleAssignSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Choose Assessment</label>
                  <select required value={selectedAssessmentId} onChange={(e) => setSelectedAssessmentId(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                    <option value="">Select Test...</option>
                    {assessments.map((a) => (
                      <option key={a.id} value={a.id}>{a.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Choose Employee</label>
                  <select required value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                    <option value="">Select Employee...</option>
                    {employees.map((e) => (
                      <option key={e.id} value={e.id}>{e.firstName} {e.lastName} ({e.jobTitle})</option>
                    ))}
                  </select>
                </div>

                <button type="submit" style={{ padding: '0.9rem', backgroundColor: '#9C7A53', color: '#FFFFFF', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginTop: '0.5rem' }}>
                  Assign to Employee
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CREATE ASSESSMENT MODAL */}
      <AnimatePresence>
        {isCreateOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1.5rem' }}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: '750px',
                backgroundColor: '#0F1719',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2.5rem',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#FFFFFF' }}>Create New Assessment</h3>
                <button onClick={() => setIsCreateOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                  <X size={20} />
                </button>
              </div>

              {formError && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px', color: '#F87171', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formError}</div>}
              {formSuccess && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(74, 222, 128, 0.08)', border: '1px solid rgba(74, 222, 128, 0.15)', borderRadius: '6px', color: '#4ADE80', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formSuccess}</div>}

              <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Assessment Title</label>
                  <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Advanced System Architecture" style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Description</label>
                  <textarea required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide high-level testing scope..." style={{ width: '100%', height: '70px', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF', resize: 'none' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: '#9C7A53', marginBottom: '0.4rem' }}>Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                      <option value="Software Engineering">Software Engineering</option>
                      <option value="Management">Management</option>
                      <option value="Soft Skills">Soft Skills</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: '#9C7A53', marginBottom: '0.4rem' }}>Duration (Mins)</label>
                    <input type="number" required min="5" value={durationMinutes} onChange={(e) => setDurationMinutes(parseInt(e.target.value))} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: '#9C7A53', marginBottom: '0.4rem' }}>Passing Score (%)</label>
                    <input type="number" required min="30" max="100" value={passingScore} onChange={(e) => setPassingScore(parseInt(e.target.value))} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                </div>

                {/* Questions editor */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem', marginTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#FFFFFF' }}>Exam Questions ({questions.length})</h4>
                    <button type="button" onClick={addQuestionField} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', backgroundColor: 'rgba(30, 53, 56, 0.4)', color: '#9C7A53', border: '1px solid rgba(30, 53, 56, 0.8)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>
                      <Plus size={12} /> Add Question
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {questions.map((q, qIdx) => (
                      <div key={qIdx} style={{ padding: '1.25rem', backgroundColor: 'rgba(10, 15, 16, 0.3)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 650, color: '#9C7A53' }}>Question {qIdx + 1}</span>
                          {questions.length > 1 && (
                            <button type="button" onClick={() => removeQuestionField(qIdx)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontSize: '0.75rem' }}>
                              Remove
                            </button>
                          )}
                        </div>

                        <div>
                          <input type="text" required placeholder="Type question text..." value={q.questionText} onChange={(e) => updateQuestionText(qIdx, e.target.value)} style={{ width: '100%', padding: '0.6rem', backgroundColor: 'rgba(10, 15, 16, 0.8)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF', fontSize: '0.85rem' }} />
                        </div>

                        {/* Options editor */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                          {q.options.map((opt: any, oIdx: number) => (
                            <div key={oIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(10, 15, 16, 0.5)', padding: '0.4rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.02)' }}>
                              <input type="radio" name={`correct-opt-${qIdx}`} checked={opt.isCorrect} onChange={() => setCorrectOption(qIdx, oIdx)} style={{ cursor: 'pointer' }} />
                              <input type="text" required placeholder={`Option ${oIdx + 1}`} value={opt.optionText} onChange={(e) => updateOptionText(qIdx, oIdx, e.target.value)} style={{ flex: 1, background: 'none', border: 'none', color: '#E2E8F0', outline: 'none', fontSize: '0.8rem' }} />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" style={{ padding: '1rem', backgroundColor: '#9C7A53', color: '#FFFFFF', border: 'none', borderRadius: '8px', fontWeight: 650, cursor: 'pointer', transition: 'all 0.2s', marginTop: '1rem' }}>
                  Submit Assessment Blueprint
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Assessments;
