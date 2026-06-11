export interface User {
  id: string;
  email: string;
  role: string;
  isActive: boolean;
}

export interface EmployeeSkill {
  skillId: string;
  skillName: string;
  skillCategory: string;
  proficiencyLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';
  yearsOfExperience: number;
  verified: boolean;
}

export interface Employee {
  id: string;
  userId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  jobTitle: string;
  departmentId?: string;
  departmentName?: string;
  managerId?: string;
  managerName?: string;
  hireDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  skills: EmployeeSkill[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description?: string;
}

export interface AssessmentOption {
  id: string;
  optionText: string;
  isCorrect?: boolean;
}

export interface AssessmentQuestion {
  id: string;
  questionText: string;
  questionType: string;
  points: number;
  options: AssessmentOption[];
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  category: string;
  durationMinutes: number;
  passingScore: number;
  createdById?: string;
  createdByName?: string;
  questions?: AssessmentQuestion[];
}

export interface AssessmentResult {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  assessmentCategory: string;
  employeeId: string;
  employeeName: string;
  score?: number;
  maxScore: number;
  percentage?: number;
  status: 'IN_PROGRESS' | 'PASSED' | 'FAILED';
  completedAt?: string;
  createdAt: string;
}

export interface DeptPerformance {
  departmentName: string;
  employeeCount: number;
  averageScore: number;
  completionRate: number;
}

export interface RecentActivity {
  employeeName: string;
  action: string;
  result: string;
  timeAgo: string;
}

export interface SkillGap {
  skillName: string;
  departmentName: string;
  requiredCount: number;
  currentCount: number;
  gapLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface TopTalent {
  employeeName: string;
  departmentName: string;
  averageAssessmentScore: number;
  verifiedSkillsCount: number;
}

export interface DashboardStats {
  totalEmployees: number;
  totalAssessments: number;
  averageScore: number;
  completionRate: number;
  departmentPerformance: DeptPerformance[];
  skillDistribution: Record<string, number>;
  proficiencyDistribution: Record<string, number>;
  recentActivity: RecentActivity[];
  skillGaps: SkillGap[];
  topTalents: TopTalent[];
}
