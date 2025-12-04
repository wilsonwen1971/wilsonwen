
export interface Store {
  id: string;
  rank: number;
  name: string;
  region: string;
  manager: string;
  score: number;
  issues: Issue[]; 
  vendorName: string;
  lastServiceDuration?: number;
  reports?: ServiceReport[];
  // New fields for Layout and Score Analysis
  layoutUrl?: string; 
  layoutZones?: { name: string; x: number; y: number }[]; // Areas text
  devicePoints?: DevicePoint[];
  floors?: FloorPlan[]; // New: Multi-floor support
  scoreHistory?: { month: string; score: number }[];
  scoreBreakdown?: { category: string; score: number; max: number; reason?: string }[];
}

export interface FloorPlan {
  id: string;
  name: string; // e.g. "1F", "2F"
  layoutType: 'BOH' | 'FOH'; // Back of House (Kitchen) or Front of House (Dining) for mock rendering
  zones: { name: string; x: number; y: number }[];
  devicePoints: DevicePoint[];
}

export interface DevicePoint {
  id: string;
  type: 'Rodent' | 'Insect' | 'Camera' | 'Spray';
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  status: 'Online' | 'Offline' | 'LowBattery' | 'Alert';
  issueDescription?: string; // Specific error message
}

export interface ReportFinding {
  id: string;
  description: string;
  location: string;
  riskLevel: 'High' | 'Medium';
  status: 'Pending' | 'Urged' | 'Cancelled' | 'Fixed';
  photoUrl?: string;
}

export interface ServiceReport {
  id: string;
  date: string;
  technician: string;
  type: string; // e.g., 'Regular', 'Emergency', 'FollowUp'
  riskStats: {
    high: number;
    medium: number;
  };
  followUpStatus: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  reportUrl: string; // Mock URL
  findings?: ReportFinding[]; // New field for detailed risk points
}

export interface Issue {
  label: string;
  type: 'CRITICAL' | 'WARNING';
  category: '清洁卫生' | '日常管理' | '结构设施' | '原料携入';
  evidenceUrl: string;
  description: string;
  timestamp?: string;
  status?: 'PENDING' | 'RESOLVED' | 'VERIFIED';
}

export interface RegionData {
  name: string;
  score: number;
  color: string;
  storeCount: number;
  criticalCount: number;
}

export interface Vendor {
  rank: number;
  name: string;
  region: string;
  score: number;
  status: 'Excellent' | 'Good' | 'Average' | 'Critical';
  iotIndex: number; // 1-5 stars
  radarData?: { subject: string; A: number; fullMark: number }[];
  auditLog?: VendorIssue[];
}

export interface KPI {
  globalScore: number;
  scoreTrend: number;
  criticalCount: number;
  iotOnlineRate: number;
  iotOfflineCount: number;
  vendorAlerts: number;
}

export interface FunnelData {
  stage: string;
  count: number;
  fill: string;
}

export interface StructuralData {
  name: string;
  value: number;
  color: string;
}

export interface VendorIssue {
  id: string;
  type: 'FLASH' | 'GHOST' | 'COPYPASTE';
  time: string;
  details: string;
  vendor: string;
  technician: string;
}

export interface DeviceStat {
  id: string;
  type: 'Rodent' | 'Insect' | 'Camera' | 'Spray';
  status: 'Online' | 'Offline' | 'LowBattery';
  location: string;
  lastActive: string;
  catchCount?: number;
  tankLevel?: number; // 0-100 percentage for Spray
  batteryLevel?: number; // 0-100 percentage
  settings?: {
    frequency: string; // e.g. "每2小时"
    workTime: string; // e.g. "08:00 - 22:00"
  };
}

export interface AlertTask {
  id: string;
  title: string;
  store: string;
  priority: 'High' | 'Medium' | 'Low';
  time: string;
  assignee: string;
  status: 'New' | 'In Progress' | 'Review';
}

export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
  examScore?: number;
  coverUrl: string;
}

export interface Medicine {
  id: string;
  name: string;
  activeIngredient: string;
  registrationNo?: string; // Optional if missing
  msdsUrl?: string;       // Optional if missing
  vendor: string;
  status: 'Compliant' | 'Incomplete';
  usageArea: string; 
}
