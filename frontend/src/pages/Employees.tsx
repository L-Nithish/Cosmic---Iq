import React, { useEffect, useState } from 'react';
import api from '../services/api';
import type { Employee, Skill } from '../types';
import { useAuth } from '../hooks/useAuth';
import { 
  Search, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  UserPlus, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  BookMarked, 
  Loader2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Employees: React.FC = () => {
  const { user } = useAuth();
  
  // Data lists
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [managers, setManagers] = useState<Employee[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  
  // Filtering & Pagination State
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Form Modals State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSkillOpen, setIsSkillOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Form Fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [managerId, setManagerId] = useState('');
  const [status, setStatus] = useState('ACTIVE');
  const [createAccount, setCreateAccount] = useState(true);
  const [password, setPassword] = useState('Password123');

  // Skill Assignment Fields
  const [skillId, setSkillId] = useState('');
  const [proficiencyLevel, setProficiencyLevel] = useState('INTERMEDIATE');
  const [yearsOfExperience, setYearsOfExperience] = useState(1);
  const [verified, setVerified] = useState(false);

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Fetch lists
  const fetchEmployees = async () => {
    setIsLoading(true);
    try {
      const params: any = {
        page: currentPage,
        size: 8,
        search: search || undefined,
        departmentId: deptFilter || undefined,
        status: statusFilter || undefined,
      };
      const response = await api.get('/employees', { params });
      setEmployees(response.data.content);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDependencies = async () => {
    try {
      const deptsRes = await api.get('/departments');
      setDepartments(deptsRes.data);
      
      const skillsRes = await api.get('/skills');
      setSkills(skillsRes.data);
      
      // Managers: all employees who are ADMIN/MANAGER or simply Engineering Director
      const managersRes = await api.get('/employees', { params: { size: 100 } });
      setManagers(managersRes.data.content);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [currentPage, search, deptFilter, statusFilter]);

  useEffect(() => {
    fetchDependencies();
  }, []);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    try {
      await api.post('/employees', {
        firstName,
        lastName,
        email,
        phone,
        jobTitle,
        departmentId: departmentId || null,
        managerId: managerId || null,
        createAccount,
        password: createAccount ? password : null,
        role: 'ROLE_EMPLOYEE'
      });
      setFormSuccess('Employee created successfully!');
      setTimeout(() => {
        setIsCreateOpen(false);
        resetForm();
        fetchEmployees();
      }, 1500);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Failed to create employee.');
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployee) return;
    setFormError('');
    setFormSuccess('');
    try {
      await api.put(`/employees/${selectedEmployee.id}`, {
        firstName,
        lastName,
        phone,
        jobTitle,
        departmentId: departmentId || null,
        managerId: managerId || null,
        status
      });
      setFormSuccess('Employee updated successfully!');
      setTimeout(() => {
        setIsEditOpen(false);
        resetForm();
        fetchEmployees();
      }, 1500);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Failed to update employee.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to soft-delete this employee? They will be marked as INACTIVE.')) return;
    try {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert('Failed to delete employee.');
    }
  };

  const handleSkillAssignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployee || !skillId) return;
    setFormError('');
    try {
      await api.post(`/employees/${selectedEmployee.id}/skills`, {
        skillId,
        proficiencyLevel,
        yearsOfExperience,
        verified
      });
      // Refresh selected employee skill list
      const refreshedEmployee = await api.get(`/employees/${selectedEmployee.id}`);
      setSelectedEmployee(refreshedEmployee.data);
      
      // Refresh main list
      fetchEmployees();
      
      // Reset assignment fields
      setSkillId('');
      setProficiencyLevel('INTERMEDIATE');
      setYearsOfExperience(1);
      setVerified(false);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Failed to assign skill.');
    }
  };

  const handleSkillRemove = async (skillIdToRemove: string) => {
    if (!selectedEmployee) return;
    try {
      await api.delete(`/employees/${selectedEmployee.id}/skills/${skillIdToRemove}`);
      const refreshedEmployee = await api.get(`/employees/${selectedEmployee.id}`);
      setSelectedEmployee(refreshedEmployee.data);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const openEdit = (emp: Employee) => {
    setSelectedEmployee(emp);
    setFirstName(emp.firstName);
    setLastName(emp.lastName);
    setEmail(emp.email);
    setPhone(emp.phone || '');
    setJobTitle(emp.jobTitle);
    setDepartmentId(emp.departmentId || '');
    setManagerId(emp.managerId || '');
    setStatus(emp.status);
    setIsEditOpen(true);
  };

  const openSkillManager = (emp: Employee) => {
    setSelectedEmployee(emp);
    setIsSkillOpen(true);
  };

  const resetForm = () => {
    setSelectedEmployee(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setJobTitle('');
    setDepartmentId('');
    setManagerId('');
    setStatus('ACTIVE');
    setCreateAccount(true);
    setPassword('Password123');
    setFormError('');
    setFormSuccess('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#9C7A53', fontWeight: 650 }}>Talent Force Management</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF', marginTop: '0.25rem' }}>Employees Registry</h1>
        </div>
        
        {user && (user.role === 'ROLE_ADMIN' || user.role === 'ROLE_MANAGER') && (
          <button 
            onClick={() => { resetForm(); setIsCreateOpen(true); }}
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
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#866743'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#9C7A53'}
          >
            <UserPlus size={16} />
            <span>Add Employee</span>
          </button>
        )}
      </div>

      {/* Filters bar */}
      <div style={{
        padding: '1.25rem',
        backgroundColor: '#0F1719',
        border: '1px solid rgba(255, 255, 255, 0.04)',
        borderRadius: '10px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        alignItems: 'center'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <Search size={16} color="#718096" style={{ position: 'absolute', left: '12px', top: '14px' }} />
          <input
            type="text"
            placeholder="Search by name, email, or job title..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(0); }}
            style={{
              width: '100%',
              padding: '0.8rem 1rem 0.8rem 2.5rem',
              backgroundColor: 'rgba(10, 15, 16, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '6px',
              color: '#FFFFFF',
              fontSize: '0.85rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Department filter */}
        <select
          value={deptFilter}
          onChange={(e) => { setDeptFilter(e.target.value); setCurrentPage(0); }}
          style={{
            padding: '0.8rem 1.25rem',
            backgroundColor: 'rgba(10, 15, 16, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '6px',
            color: '#A0AEC0',
            fontSize: '0.85rem',
            outline: 'none'
          }}
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(0); }}
          style={{
            padding: '0.8rem 1.25rem',
            backgroundColor: 'rgba(10, 15, 16, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '6px',
            color: '#A0AEC0',
            fontSize: '0.85rem',
            outline: 'none'
          }}
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="SUSPENDED">Suspended</option>
        </select>
      </div>

      {/* Main Table */}
      <div style={{
        backgroundColor: '#0F1719',
        border: '1px solid rgba(255, 255, 255, 0.04)',
        borderRadius: '12px',
        overflow: 'hidden'
      }}>
        {isLoading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem', gap: '0.5rem' }}>
            <Loader2 className="animate-spin" size={20} color="#9C7A53" />
            <span style={{ fontSize: '0.9rem', color: '#A0AEC0' }}>Syncing employee list...</span>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#718096' }}>
                  <th style={{ padding: '1rem' }}>Employee Name</th>
                  <th style={{ padding: '1rem' }}>Job Title</th>
                  <th style={{ padding: '1rem' }}>Department</th>
                  <th style={{ padding: '1rem' }}>Manager</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Skills Registered</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <tr key={emp.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.02)', color: '#E2E8F0' }}>
                      
                      {/* Name & email */}
                      <td style={{ padding: '1.25rem 1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 650, color: '#FFFFFF' }}>{emp.firstName} {emp.lastName}</span>
                          <span style={{ fontSize: '0.75rem', color: '#718096', marginTop: '0.15rem' }}>{emp.email}</span>
                        </div>
                      </td>

                      {/* Job Title */}
                      <td style={{ padding: '1.25rem 1rem', fontWeight: 500 }}>{emp.jobTitle}</td>

                      {/* Department */}
                      <td style={{ padding: '1.25rem 1rem' }}>
                        <span style={{
                          padding: '0.2rem 0.6rem',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 550,
                          backgroundColor: 'rgba(30, 53, 56, 0.4)',
                          color: '#9C7A53',
                          border: '1px solid rgba(30, 53, 56, 0.8)'
                        }}>{emp.departmentName || 'General'}</span>
                      </td>

                      {/* Manager */}
                      <td style={{ padding: '1.25rem 1rem', color: '#A0AEC0' }}>{emp.managerName || 'None'}</td>

                      {/* Status */}
                      <td style={{ padding: '1.25rem 1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: emp.status === 'ACTIVE' ? '#4ADE80' : emp.status === 'SUSPENDED' ? '#D97706' : '#EF4444'
                          }} />
                          <span style={{ fontSize: '0.8rem', fontWeight: 500, color: emp.status === 'ACTIVE' ? '#4ADE80' : '#A0AEC0' }}>{emp.status}</span>
                        </div>
                      </td>

                      {/* Skills Count */}
                      <td style={{ padding: '1.25rem 1rem' }}>
                        <button 
                          onClick={() => openSkillManager(emp)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#9C7A53',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontWeight: 600,
                            fontSize: '0.8rem'
                          }}
                        >
                          <BookMarked size={14} />
                          <span>{emp.skills?.length || 0} Registered</span>
                        </button>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '1.25rem 1rem', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                          {user && (user.role === 'ROLE_ADMIN' || user.role === 'ROLE_MANAGER') && (
                            <>
                              <button 
                                onClick={() => openEdit(emp)}
                                style={{
                                  padding: '0.4rem',
                                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                  border: '1px solid rgba(255, 255, 255, 0.05)',
                                  borderRadius: '4px',
                                  color: '#A0AEC0',
                                  cursor: 'pointer'
                                }}
                                title="Edit profile"
                              >
                                <Edit2 size={14} />
                              </button>
                              
                              {user.role === 'ROLE_ADMIN' && (
                                <button 
                                  onClick={() => handleDelete(emp.id)}
                                  style={{
                                    padding: '0.4rem',
                                    backgroundColor: 'rgba(239, 68, 68, 0.05)',
                                    border: '1px solid rgba(239, 68, 68, 0.1)',
                                    borderRadius: '4px',
                                    color: '#EF4444',
                                    cursor: 'pointer'
                                  }}
                                  title="Soft delete"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#A0AEC0' }}>No employees found matching filter requirements.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div style={{
            padding: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: '#A0AEC0'
          }}>
            <span>Showing page {currentPage + 1} of {totalPages} ({totalElements} total employees)</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                disabled={currentPage === 0}
                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                style={{
                  padding: '0.4rem 0.8rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '4px',
                  color: currentPage === 0 ? '#4A5568' : '#E2E8F0',
                  cursor: currentPage === 0 ? 'not-allowed' : 'pointer'
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button 
                disabled={currentPage >= totalPages - 1}
                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                style={{
                  padding: '0.4rem 0.8rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '4px',
                  color: currentPage >= totalPages - 1 ? '#4A5568' : '#E2E8F0',
                  cursor: currentPage >= totalPages - 1 ? 'not-allowed' : 'pointer'
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CREATE EMPLOYEE MODAL */}
      <AnimatePresence>
        {isCreateOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1.5rem' }}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: '650px',
                backgroundColor: '#0F1719',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2.5rem',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#FFFFFF' }}>Register New Employee</h3>
                <button onClick={() => setIsCreateOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                  <X size={20} />
                </button>
              </div>

              {formError && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px', color: '#F87171', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formError}</div>}
              {formSuccess && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(74, 222, 128, 0.08)', border: '1px solid rgba(74, 222, 128, 0.15)', borderRadius: '6px', color: '#4ADE80', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formSuccess}</div>}

              <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>First Name</label>
                    <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Last Name</label>
                    <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Email Address</label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Phone (Optional)</label>
                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Job Title</label>
                  <input type="text" required value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="e.g. Frontend Engineer" style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Department</label>
                    <select value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                      <option value="">Select Department</option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Reporting Manager</label>
                    <select value={managerId} onChange={(e) => setManagerId(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                      <option value="">None / Reports to CTO</option>
                      {managers.map((m) => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.jobTitle})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Account credentials */}
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: 'rgba(30, 53, 56, 0.15)',
                  border: '1px solid rgba(30, 53, 56, 0.4)',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  marginTop: '0.5rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" id="createAcct" checked={createAccount} onChange={(e) => setCreateAccount(e.target.checked)} />
                    <label htmlFor="createAcct" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#E2E8F0', cursor: 'pointer' }}>Create User Login Account</label>
                  </div>
                  
                  {createAccount && (
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: '#9C7A53', marginBottom: '0.4rem' }}>Temporary Password</label>
                      <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '0.6rem', backgroundColor: 'rgba(10, 15, 16, 0.8)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF', fontSize: '0.8rem' }} />
                    </div>
                  )}
                </div>

                <button type="submit" style={{ padding: '0.9rem', backgroundColor: '#9C7A53', color: '#FFFFFF', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginTop: '0.5rem' }}>
                  Register Employee
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* EDIT EMPLOYEE MODAL */}
      <AnimatePresence>
        {isEditOpen && selectedEmployee && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1.5rem' }}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: '650px',
                backgroundColor: '#0F1719',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2.5rem',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#FFFFFF' }}>Edit Employee Profile</h3>
                <button onClick={() => setIsEditOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                  <X size={20} />
                </button>
              </div>

              {formError && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px', color: '#F87171', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formError}</div>}
              {formSuccess && <div style={{ padding: '0.75rem', backgroundColor: 'rgba(74, 222, 128, 0.08)', border: '1px solid rgba(74, 222, 128, 0.15)', borderRadius: '6px', color: '#4ADE80', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{formSuccess}</div>}

              <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>First Name</label>
                    <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Last Name</label>
                    <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Email Address (Cannot Edit)</label>
                    <input type="email" disabled value={email} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.3)', border: '1px solid rgba(255, 255, 255, 0.02)', borderRadius: '6px', color: '#718096', cursor: 'not-allowed' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Phone (Optional)</label>
                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Job Title</label>
                  <input type="text" required value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Department</label>
                    <select value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                      <option value="">Select Department</option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Reporting Manager</label>
                    <select value={managerId} onChange={(e) => setManagerId(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                      <option value="">None / Reports to CTO</option>
                      {managers.filter(m => m.id !== selectedEmployee.id).map((m) => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9C7A53', marginBottom: '0.4rem', fontWeight: 600 }}>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: '0.75rem', backgroundColor: 'rgba(10, 15, 16, 0.6)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0' }}>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="SUSPENDED">Suspended</option>
                  </select>
                </div>

                <button type="submit" style={{ padding: '0.9rem', backgroundColor: '#9C7A53', color: '#FFFFFF', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginTop: '0.5rem' }}>
                  Save Profile Updates
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SKILL MANAGER MODAL */}
      <AnimatePresence>
        {isSkillOpen && selectedEmployee && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1.5rem' }}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{
                width: '100%',
                maxWidth: '700px',
                backgroundColor: '#0F1719',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2.5rem',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#FFFFFF' }}>
                    Skills Profile: {selectedEmployee.firstName} {selectedEmployee.lastName}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#718096', marginTop: '0.15rem' }}>{selectedEmployee.jobTitle} / {selectedEmployee.departmentName || 'General'}</p>
                </div>
                <button onClick={() => { setIsSkillOpen(false); setSelectedEmployee(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                  <X size={20} />
                </button>
              </div>

              {/* Add Skill Section */}
              {user && (user.role === 'ROLE_ADMIN' || user.role === 'ROLE_MANAGER' || user.employeeId === selectedEmployee.id) && (
                <div style={{
                  padding: '1.5rem',
                  backgroundColor: 'rgba(30, 53, 56, 0.1)',
                  border: '1px solid rgba(30, 53, 56, 0.3)',
                  borderRadius: '10px',
                  marginBottom: '2rem'
                }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1rem' }}>Assign Skill Record</h4>
                  
                  {formError && <div style={{ padding: '0.5rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px', color: '#F87171', fontSize: '0.8rem', marginBottom: '1rem' }}>{formError}</div>}

                  <form onSubmit={handleSkillAssignSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1, minWidth: '150px' }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', color: '#9C7A53', marginBottom: '0.3rem', fontWeight: 600 }}>Skill Name</label>
                      <select required value={skillId} onChange={(e) => setSkillId(e.target.value)} style={{ width: '100%', padding: '0.6rem', backgroundColor: 'rgba(10, 15, 16, 0.8)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0', fontSize: '0.85rem' }}>
                        <option value="">Choose Skill...</option>
                        {skills.filter(s => !selectedEmployee.skills?.some(es => es.skillId === s.id)).map((s) => (
                          <option key={s.id} value={s.id}>{s.name} ({s.category})</option>
                        ))}
                      </select>
                    </div>

                    <div style={{ width: '130px' }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', color: '#9C7A53', marginBottom: '0.3rem', fontWeight: 600 }}>Proficiency</label>
                      <select value={proficiencyLevel} onChange={(e) => setProficiencyLevel(e.target.value)} style={{ width: '100%', padding: '0.6rem', backgroundColor: 'rgba(10, 15, 16, 0.8)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#A0AEC0', fontSize: '0.85rem' }}>
                        <option value="BEGINNER">Beginner</option>
                        <option value="INTERMEDIATE">Intermediate</option>
                        <option value="ADVANCED">Advanced</option>
                        <option value="EXPERT">Expert</option>
                      </select>
                    </div>

                    <div style={{ width: '90px' }}>
                      <label style={{ display: 'block', fontSize: '0.7rem', color: '#9C7A53', marginBottom: '0.3rem', fontWeight: 600 }}>Exp (Yrs)</label>
                      <input type="number" step="0.5" min="0" required value={yearsOfExperience} onChange={(e) => setYearsOfExperience(parseFloat(e.target.value))} style={{ width: '100%', padding: '0.6rem', backgroundColor: 'rgba(10, 15, 16, 0.8)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '6px', color: '#FFFFFF', fontSize: '0.85rem' }} />
                    </div>

                    {user && (user.role === 'ROLE_ADMIN' || user.role === 'ROLE_MANAGER') && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', height: '38px' }}>
                        <input type="checkbox" id="verifyChk" checked={verified} onChange={(e) => setVerified(e.target.checked)} />
                        <label htmlFor="verifyChk" style={{ fontSize: '0.75rem', color: '#E2E8F0', cursor: 'pointer' }}>Verify</label>
                      </div>
                    )}

                    <button type="submit" style={{ padding: '0.65rem 1.25rem', backgroundColor: '#9C7A53', color: '#FFFFFF', border: 'none', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>Assign</button>
                  </form>
                </div>
              )}

              {/* Skills list table */}
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '1rem' }}>Registered Skills ({selectedEmployee.skills?.length || 0})</h4>
              <div style={{ border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '8px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#718096', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                      <th style={{ padding: '0.75rem' }}>Skill</th>
                      <th style={{ padding: '0.75rem' }}>Category</th>
                      <th style={{ padding: '0.75rem' }}>Proficiency</th>
                      <th style={{ padding: '0.75rem' }}>Experience</th>
                      <th style={{ padding: '0.75rem' }}>Verification</th>
                      <th style={{ padding: '0.75rem', textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedEmployee.skills && selectedEmployee.skills.length > 0 ? (
                      selectedEmployee.skills.map((s) => (
                        <tr key={s.skillId} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.01)', color: '#E2E8F0' }}>
                          <td style={{ padding: '0.85rem', fontWeight: 650 }}>{s.skillName}</td>
                          <td style={{ padding: '0.85rem', color: '#A0AEC0' }}>{s.skillCategory}</td>
                          <td style={{ padding: '0.85rem' }}>
                            <span style={{
                              padding: '0.15rem 0.4rem',
                              borderRadius: '4px',
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              backgroundColor: s.proficiencyLevel === 'EXPERT' ? 'rgba(74, 222, 128, 0.08)' : s.proficiencyLevel === 'ADVANCED' ? 'rgba(30, 53, 56, 0.4)' : 'rgba(255, 255, 255, 0.03)',
                              color: s.proficiencyLevel === 'EXPERT' ? '#4ADE80' : s.proficiencyLevel === 'ADVANCED' ? '#9C7A53' : '#E2E8F0'
                            }}>{s.proficiencyLevel}</span>
                          </td>
                          <td style={{ padding: '0.85rem' }}>{s.yearsOfExperience} Yrs</td>
                          <td style={{ padding: '0.85rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: s.verified ? '#4ADE80' : '#718096' }}>
                              {s.verified ? <CheckCircle2 size={14} /> : null}
                              <span style={{ fontSize: '0.75rem' }}>{s.verified ? 'Verified' : 'Pending'}</span>
                            </div>
                          </td>
                          <td style={{ padding: '0.85rem', textAlign: 'right' }}>
                            {user && (user.role === 'ROLE_ADMIN' || user.role === 'ROLE_MANAGER' || user.employeeId === selectedEmployee.id) && (
                              <button 
                                onClick={() => handleSkillRemove(s.skillId)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#EF4444',
                                  cursor: 'pointer'
                                }}
                                title="Remove skill"
                              >
                                <X size={14} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} style={{ padding: '1.5rem', textAlign: 'center', color: '#A0AEC0' }}>No skills registered yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Employees;
