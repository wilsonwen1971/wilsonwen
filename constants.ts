import { Store, RegionData, Vendor, KPI, DeviceStat, AlertTask, Course, Medicine } from './types';

export const MOCK_KPI: KPI = {
  globalScore: 88.5,
  scoreTrend: -2.1,
  criticalCount: 6,
  iotOnlineRate: 94,
  iotOfflineCount: 5,
  vendorAlerts: 4
};

export const MOCK_REGIONS: RegionData[] = [
  { name: '华东区', score: 82, color: '#FF9500', storeCount: 45, criticalCount: 2 }, 
  { name: '华北区', score: 88, color: '#FF9500', storeCount: 32, criticalCount: 1 }, 
  { name: '华西区', score: 75, color: '#FF3B30', storeCount: 28, criticalCount: 2 },
  { name: '华南区', score: 65, color: '#FF3B30', storeCount: 50, criticalCount: 3 }, 
];

export const MOCK_VENDORS: Vendor[] = [
  { 
    rank: 1, name: '安洁虫控', region: '华东', score: 98.5, status: 'Excellent', iotIndex: 5,
    radarData: [
      { subject: '响应速度', A: 95, fullMark: 100 },
      { subject: 'IoT应用', A: 90, fullMark: 100 },
      { subject: '灭杀效果', A: 98, fullMark: 100 },
      { subject: '合规性', A: 100, fullMark: 100 },
      { subject: '文档质量', A: 85, fullMark: 100 },
    ],
    auditLog: []
  },
  { 
    rank: 2, name: '康威服务', region: '华北', score: 92.0, status: 'Good', iotIndex: 4,
    radarData: [
      { subject: '响应速度', A: 80, fullMark: 100 },
      { subject: 'IoT应用', A: 85, fullMark: 100 },
      { subject: '灭杀效果', A: 90, fullMark: 100 },
      { subject: '合规性', A: 95, fullMark: 100 },
      { subject: '文档质量', A: 90, fullMark: 100 },
    ],
    auditLog: []
  },
  { 
    rank: 3, name: '绿盾卫士', region: '华西', score: 89.5, status: 'Average', iotIndex: 4,
    radarData: [
      { subject: '响应速度', A: 85, fullMark: 100 },
      { subject: 'IoT应用', A: 70, fullMark: 100 },
      { subject: '灭杀效果', A: 88, fullMark: 100 },
      { subject: '合规性', A: 90, fullMark: 100 },
      { subject: '文档质量', A: 80, fullMark: 100 },
    ]
  },
  { 
    rank: 4, name: '迅洁虫控', region: '华南', score: 45.0, status: 'Critical', iotIndex: 1,
    radarData: [
      { subject: '响应速度', A: 40, fullMark: 100 },
      { subject: 'IoT应用', A: 20, fullMark: 100 },
      { subject: '灭杀效果', A: 50, fullMark: 100 },
      { subject: '合规性', A: 30, fullMark: 100 },
      { subject: '文档质量', A: 60, fullMark: 100 },
    ],
    auditLog: [
      { id: 'v1', type: 'FLASH', time: '昨日 14:00', details: '进店服务时长仅 8 分钟', vendor: '迅洁虫控', technician: '李工' },
      { id: 'v2', type: 'GHOST', time: '前日 09:30', details: 'GPS签到距离门店 > 2km', vendor: '迅洁虫控', technician: '李工' }
    ]
  },
];

// Helper for standard zones
const STD_ZONES_BOH = [
  { name: '后厨操作间', x: 25, y: 30 },
  { name: '干货仓库', x: 80, y: 25 },
  { name: '垃圾房', x: 80, y: 80 },
];
const STD_ZONES_FOH = [
  { name: '主就餐区', x: 35, y: 50 },
  { name: 'VIP包厢', x: 82, y: 20 },
  { name: '收银吧台', x: 82, y: 80 },
];

export const MOCK_STORES: Store[] = [
  // --- 华南区 (South) - 6 Stores ---
  {
    id: 'S1',
    rank: 1,
    name: '广州天河旗舰店',
    region: '华南区',
    manager: '王五',
    score: 55,
    vendorName: '迅洁虫控',
    issues: [
      { label: '活鼠目击 (IoT)', type: 'CRITICAL', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?q=80&w=600&auto=format&fit=crop', description: 'IoT 捕鼠器昨晚 23:00 触发报警', timestamp: '23:00' },
      { label: '服务商失联', type: 'WARNING', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=600&auto=format&fit=crop', description: '报警后超过 12h 未响应', timestamp: '11:00' },
      { label: '结构整改逾期', type: 'WARNING', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop', description: '后厨排水沟挡板缺失', timestamp: '3天前' }
    ],
    reports: [
      { 
        id: 'RP-20231024', date: '2023-10-24', technician: '李工', type: '例行服务', riskStats: { high: 2, medium: 1 }, followUpStatus: 'NOT_STARTED', reportUrl: '#',
        findings: [
          { id: 'f1', description: '后厨天花板发现活体小鼠活动迹象', location: '后厨', riskLevel: 'High', status: 'Pending' },
          { id: 'f2', description: '干货仓库门缝间隙大于6mm', location: '仓库', riskLevel: 'High', status: 'Pending' },
          { id: 'f3', description: '灭蝇灯粘虫纸使用率超过80%', location: '大堂', riskLevel: 'Medium', status: 'Pending' },
        ]
      },
    ],
    // Multi-floor structure
    floors: [
      {
        id: 'f1',
        name: '1F 后厨/仓库',
        layoutType: 'BOH',
        zones: STD_ZONES_BOH,
        devicePoints: [
          { id: 'IOT-01', type: 'Rodent', x: 22, y: 32, status: 'Alert', issueDescription: '频繁触发 (3次/小时) 且未复位' }, 
          { id: 'IOT-02', type: 'Rodent', x: 28, y: 32, status: 'Alert', issueDescription: '捕获报警超时 4h 未响应' }, 
          { id: 'IOT-SP-01', type: 'Spray', x: 82, y: 78, status: 'Online' }, 
        ]
      },
      {
        id: 'f2',
        name: '2F 就餐大堂',
        layoutType: 'FOH',
        zones: STD_ZONES_FOH,
        devicePoints: [
          { id: 'IOT-04', type: 'Insect', x: 35, y: 45, status: 'LowBattery', issueDescription: '电池电量低于 10%' }, 
          { id: 'IOT-05', type: 'Insect', x: 82, y: 20, status: 'Online' }, 
          { id: 'IOT-06', type: 'Camera', x: 82, y: 75, status: 'Online' }, 
        ]
      }
    ],
    scoreHistory: [
      { month: '5月', score: 88 }, { month: '6月', score: 85 }, { month: '7月', score: 72 },
      { month: '8月', score: 65 }, { month: '9月', score: 58 }, { month: '10月', score: 55 },
    ],
    scoreBreakdown: [
      { category: '鼠害活动 (IoT)', score: 0, max: 20, reason: '24h内捕获3次，且未及时清理' },
      { category: '结构防御', score: 10, max: 20, reason: '后厨存在>6mm孔洞未封堵' },
      { category: '清洁卫生', score: 15, max: 20, reason: '垃圾房地面有积水油污' },
    ]
  },
  {
    id: 'S2',
    rank: 2,
    name: '深圳福田店',
    region: '华南区',
    manager: '李四',
    score: 58,
    vendorName: '迅洁虫控',
    issues: [
      { label: '灭蝇灯满溢', type: 'WARNING', category: '清洁卫生', evidenceUrl: 'https://images.unsplash.com/photo-1621961458348-f013d219b50c?q=80&w=600&auto=format&fit=crop', description: 'AI 识别灭蝇灯粘纸覆盖率 > 90%' },
      { label: 'GPS签到异常', type: 'WARNING', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=600&auto=format&fit=crop', description: '服务商签到地点偏移 2km' },
      { label: '后门缝隙', type: 'CRITICAL', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1605218427368-35b016df2e6e?q=80&w=600&auto=format&fit=crop', description: '后门底部防鼠设施损坏' }
    ],
    reports: [
      { 
        id: 'RP-20231022', date: '2023-10-22', technician: '王强', type: '例行服务', riskStats: { high: 1, medium: 1 }, followUpStatus: 'IN_PROGRESS', reportUrl: '#',
        findings: [
          { id: 'f6', description: '吧台下方发现蟑螂尸体', location: '吧台', riskLevel: 'High', status: 'Urged' },
        ]
      },
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'D1', type: 'Insect', x: 25, y: 30, status: 'Alert', issueDescription: '捕获数激增 (50+)' },
      { id: 'D2', type: 'Rodent', x: 80, y: 80, status: 'Online' },
      { id: 'D3', type: 'Camera', x: 80, y: 25, status: 'Offline', issueDescription: '设备离线 > 24h' }
    ],
    scoreHistory: [{ month: '8月', score: 65 }, { month: '9月', score: 60 }, { month: '10月', score: 58 }],
    scoreBreakdown: [
      { category: '清洁卫生', score: 10, max: 20, reason: '灭蝇灯满溢未更换' },
      { category: '日常管理', score: 15, max: 30, reason: '服务商签到异常' }
    ]
  },
  {
    id: 'S3',
    rank: 3,
    name: '佛山顺德店',
    region: '华南区',
    manager: '张伟',
    score: 65,
    vendorName: '迅洁虫控',
    issues: [
       { label: '清洁卫生较差', type: 'WARNING', category: '清洁卫生', evidenceUrl: 'https://images.unsplash.com/photo-1581578731117-104f8a3d46a8?q=80&w=600&auto=format&fit=crop', description: '后厨地面大量积水，易孳生蠓虫' },
       { label: '垃圾桶未盖', type: 'WARNING', category: '清洁卫生', evidenceUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=600&auto=format&fit=crop', description: '垃圾房所有垃圾桶均未加盖' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'D1', type: 'Rodent', x: 25, y: 30, status: 'Online' },
      { id: 'D2', type: 'Spray', x: 80, y: 80, status: 'LowBattery', issueDescription: '电量 < 15%' }
    ],
    reports: [],
    scoreHistory: [{ month: '9月', score: 68 }, { month: '10月', score: 65 }],
    scoreBreakdown: [{ category: '清洁卫生', score: 12, max: 20, reason: '垃圾管理不规范' }]
  },
  {
    id: 'S4',
    rank: 4,
    name: '厦门中山路店',
    region: '华南区',
    manager: '陈勇',
    score: 72,
    vendorName: '迅洁虫控',
    issues: [
       { label: '设施老化', type: 'WARNING', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop', description: '仓库门底胶条破损，存在缝隙' }
    ],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [
      { id: 'D1', type: 'Insect', x: 35, y: 50, status: 'Online' },
      { id: 'D2', type: 'Camera', x: 82, y: 80, status: 'Online' }
    ],
    reports: [],
    scoreHistory: [{ month: '9月', score: 75 }, { month: '10月', score: 72 }],
    scoreBreakdown: [{ category: '结构设施', score: 15, max: 20, reason: '门底胶条破损' }]
  },
  {
    id: 'S5',
    rank: 5,
    name: '东莞松山湖店',
    region: '华南区',
    manager: '刘敏',
    score: 85,
    vendorName: '安洁虫控',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'D1', type: 'Rodent', x: 25, y: 30, status: 'Online' },
      { id: 'D2', type: 'Rodent', x: 80, y: 25, status: 'Online' },
      { id: 'D3', type: 'Insect', x: 80, y: 80, status: 'Online' }
    ],
    scoreHistory: [{ month: '9月', score: 82 }, { month: '10月', score: 85 }],
    scoreBreakdown: []
  },
  {
    id: 'S6',
    rank: 6,
    name: '珠海情侣路店',
    region: '华南区',
    manager: '赵强',
    score: 92,
    vendorName: '安洁虫控',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [
      { id: 'D1', type: 'Insect', x: 35, y: 50, status: 'Online' },
      { id: 'D2', type: 'Spray', x: 82, y: 20, status: 'Online' }
    ],
    scoreHistory: [{ month: '9月', score: 90 }, { month: '10月', score: 92 }],
    scoreBreakdown: []
  },

  // --- 华东区 (East) - 6 Stores ---
  {
    id: 'E1',
    rank: 7,
    name: '南京新街口店',
    region: '华东区',
    manager: '周杰',
    score: 48,
    vendorName: '安洁虫控',
    issues: [
      { label: '严重鼠害', type: 'CRITICAL', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?q=80&w=600&auto=format&fit=crop', description: '仓库内发现活体老鼠及大量鼠粪' },
      { label: '原料污染风险', type: 'CRITICAL', category: '原料携入', evidenceUrl: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=600&auto=format&fit=crop', description: '面粉袋有被咬破痕迹' },
      { label: '天花板漏洞', type: 'WARNING', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1594498653385-d51756488619?q=80&w=600&auto=format&fit=crop', description: '仓库上方管线洞口未封堵' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'E-D1', type: 'Rodent', x: 80, y: 25, status: 'Alert', issueDescription: '连续捕获报警' },
      { id: 'E-D2', type: 'Camera', x: 80, y: 80, status: 'Offline' },
      { id: 'E-D3', type: 'Rodent', x: 25, y: 30, status: 'Alert' }
    ],
    reports: [],
    scoreHistory: [{ month: '8月', score: 60 }, { month: '9月', score: 55 }, { month: '10月', score: 48 }],
    scoreBreakdown: [
       { category: '鼠害活动', score: 0, max: 20, reason: '严重鼠患爆发' },
       { category: '原料管理', score: 5, max: 20, reason: '发现受损原料' }
    ]
  },
  {
    id: 'E2',
    rank: 8,
    name: '上海人民广场店',
    region: '华东区',
    manager: '张三',
    score: 62,
    vendorName: '安洁虫控',
    issues: [
      { label: '后门结构缝隙', type: 'WARNING', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1605218427368-35b016df2e6e?q=80&w=600&auto=format&fit=crop', description: '后门底部缝隙 > 6mm，存在入侵风险' },
      { label: '灭蝇灯故障', type: 'WARNING', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=600&auto=format&fit=crop', description: '大堂灭蝇灯灯管损坏未更换' }
    ],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [
      { id: 'E-D4', type: 'Insect', x: 35, y: 50, status: 'Offline', issueDescription: '设备故障' },
      { id: 'E-D5', type: 'Spray', x: 82, y: 80, status: 'Online' }
    ],
    reports: [],
    scoreHistory: [{ month: '10月', score: 62 }],
    scoreBreakdown: [{ category: '设备维护', score: 5, max: 10, reason: '灭蝇灯损坏' }]
  },
  {
    id: 'E3',
    rank: 9,
    name: '合肥天鹅湖店',
    region: '华东区',
    manager: '孙红',
    score: 75,
    vendorName: '绿盾卫士',
    issues: [
       { label: '文档缺失', type: 'WARNING', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop', description: '上月消杀服务单未签字存档' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'E-D6', type: 'Rodent', x: 25, y: 30, status: 'Online' },
      { id: 'E-D7', type: 'Rodent', x: 80, y: 25, status: 'Online' }
    ],
    reports: [],
    scoreHistory: [{ month: '10月', score: 75 }],
    scoreBreakdown: [{ category: '文档管理', score: 5, max: 10, reason: '服务单缺失' }]
  },
  {
    id: 'E4',
    rank: 10,
    name: '苏州中心店',
    region: '华东区',
    manager: '吴伟',
    score: 88,
    vendorName: '安洁虫控',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [{ id: 'E-D8', type: 'Insect', x: 35, y: 50, status: 'Online' }],
    scoreHistory: [{ month: '10月', score: 88 }],
    scoreBreakdown: []
  },
  {
    id: 'E5',
    rank: 11,
    name: '宁波老外滩店',
    region: '华东区',
    manager: '郑华',
    score: 90,
    vendorName: '安洁虫控',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [{ id: 'E-D9', type: 'Rodent', x: 25, y: 30, status: 'Online' }],
    scoreHistory: [{ month: '10月', score: 90 }],
    scoreBreakdown: []
  },
  {
    id: 'E6',
    rank: 12,
    name: '杭州西湖店',
    region: '华东区',
    manager: '周八',
    score: 95,
    vendorName: '安洁虫控',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [{ id: 'E-D10', type: 'Insect', x: 35, y: 50, status: 'Online' }],
    scoreHistory: [{ month: '10月', score: 95 }],
    scoreBreakdown: []
  },

  // --- 华北区 (North) - 5 Stores ---
  {
    id: 'N1',
    rank: 13,
    name: '天津滨海店',
    region: '华北区',
    manager: '冯亮',
    score: 55,
    vendorName: '康威服务',
    issues: [
       { label: '排水沟堵塞', type: 'CRITICAL', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1594498653385-d51756488619?q=80&w=600&auto=format&fit=crop', description: '后厨排水沟严重堵塞，滋生大量蠓虫' },
       { label: '天花板漏水', type: 'WARNING', category: '结构设施', evidenceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop', description: '仓库天花板漏水，导致墙面霉变' },
       { label: '垃圾房脏乱', type: 'WARNING', category: '清洁卫生', evidenceUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=600&auto=format&fit=crop', description: '垃圾房地面油污堆积' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'N-D1', type: 'Spray', x: 25, y: 30, status: 'LowBattery', issueDescription: '电量不足' },
      { id: 'N-D2', type: 'Rodent', x: 80, y: 80, status: 'Alert', issueDescription: '误报率高' }
    ],
    reports: [],
    scoreHistory: [{ month: '10月', score: 55 }],
    scoreBreakdown: [{ category: '结构设施', score: 5, max: 20, reason: '排水沟堵塞/漏水' }]
  },
  {
    id: 'N2',
    rank: 14,
    name: '大连星海广场店',
    region: '华北区',
    manager: '韩梅',
    score: 68,
    vendorName: '康威服务',
    issues: [
       { label: '垃圾未及时清理', type: 'WARNING', category: '清洁卫生', evidenceUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=600&auto=format&fit=crop', description: '垃圾房堆积过夜，异味严重' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'N-D3', type: 'Rodent', x: 80, y: 80, status: 'Online' }
    ],
    reports: [],
    scoreHistory: [{ month: '10月', score: 68 }],
    scoreBreakdown: [{ category: '清洁卫生', score: 10, max: 20, reason: '垃圾清理不及时' }]
  },
  {
    id: 'N3',
    rank: 15,
    name: '北京三里屯店',
    region: '华北区',
    manager: '赵六',
    score: 72,
    vendorName: '康威服务',
    issues: [
      { label: '清洁度不达标', type: 'WARNING', category: '清洁卫生', evidenceUrl: 'https://images.unsplash.com/photo-1581578731117-104f8a3d46a8?q=80&w=600&auto=format&fit=crop', description: '垃圾房地面有陈旧油污' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'N-D4', type: 'Camera', x: 80, y: 80, status: 'Offline', issueDescription: '网络中断' }
    ],
    reports: [],
    scoreHistory: [{ month: '10月', score: 72 }],
    scoreBreakdown: [{ category: '清洁卫生', score: 15, max: 20, reason: '地面油污' }]
  },
  {
    id: 'N4',
    rank: 16,
    name: '沈阳中街店',
    region: '华北区',
    manager: '杨刚',
    score: 82,
    vendorName: '康威服务',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [{ id: 'N-D5', type: 'Insect', x: 35, y: 50, status: 'Online' }],
    scoreHistory: [{ month: '10月', score: 82 }],
    scoreBreakdown: []
  },
  {
    id: 'N5',
    rank: 17,
    name: '青岛万象城店',
    region: '华北区',
    manager: '郑九',
    score: 92,
    vendorName: '康威服务',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [{ id: 'N-D6', type: 'Rodent', x: 25, y: 30, status: 'Online' }],
    scoreHistory: [{ month: '10月', score: 92 }],
    scoreBreakdown: []
  },

  // --- 华西区 (West) - 4 Stores ---
  {
    id: 'W1',
    rank: 18,
    name: '重庆解放碑店',
    region: '华西区',
    manager: '何平',
    score: 50,
    vendorName: '绿盾卫士',
    issues: [
       { label: '蟑螂爆发', type: 'CRITICAL', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1621961458348-f013d219b50c?q=80&w=600&auto=format&fit=crop', description: '洗碗间发现大量德国小蠊若虫，密度极高' },
       { label: '违规用药', type: 'CRITICAL', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?q=80&w=600&auto=format&fit=crop', description: '在食品处理区发现违规使用杀虫气雾剂' }
    ],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'W-D1', type: 'Spray', x: 25, y: 30, status: 'LowBattery', issueDescription: '药液耗尽' },
      { id: 'W-D2', type: 'Insect', x: 80, y: 25, status: 'Alert', issueDescription: '粘虫纸已满' }
    ],
    reports: [],
    scoreHistory: [{ month: '8月', score: 55 }, { month: '9月', score: 52 }, { month: '10月', score: 50 }],
    scoreBreakdown: [
       { category: '虫害控制', score: 0, max: 30, reason: '蟑螂爆发' },
       { category: '合规用药', score: 0, max: 20, reason: '违规使用气雾剂' }
    ]
  },
  {
    id: 'W2',
    rank: 19,
    name: '成都太古里店',
    region: '华西区',
    manager: '孙七',
    score: 78,
    vendorName: '绿盾卫士',
    issues: [
      { label: '设备离线', type: 'WARNING', category: '日常管理', evidenceUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop', description: '天花板红外探测器离线 > 24h' }
    ],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [
      { id: 'W-D3', type: 'Insect', x: 82, y: 20, status: 'Online' },
      { id: 'W-D4', type: 'Rodent', x: 82, y: 80, status: 'Offline', issueDescription: '无信号' }
    ],
    reports: [],
    scoreHistory: [{ month: '10月', score: 78 }],
    scoreBreakdown: [{ category: '设备维护', score: 8, max: 10, reason: '设备长期离线' }]
  },
  {
    id: 'W3',
    rank: 20,
    name: '昆明金马碧鸡坊店',
    region: '华西区',
    manager: '马龙',
    score: 85,
    vendorName: '绿盾卫士',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_BOH,
    devicePoints: [
      { id: 'W-D5', type: 'Rodent', x: 25, y: 30, status: 'Online' }
    ],
    scoreHistory: [{ month: '10月', score: 85 }],
    scoreBreakdown: []
  },
  {
    id: 'W4',
    rank: 21,
    name: '西安大唐不夜城店',
    region: '华西区',
    manager: '唐虎',
    score: 96,
    vendorName: '绿盾卫士',
    issues: [],
    reports: [],
    layoutZones: STD_ZONES_FOH,
    devicePoints: [
      { id: 'W-D6', type: 'Insect', x: 35, y: 50, status: 'Online' },
      { id: 'W-D7', type: 'Camera', x: 82, y: 20, status: 'Online' }
    ],
    scoreHistory: [{ month: '10月', score: 96 }],
    scoreBreakdown: []
  }
];

export const MOCK_DEVICES: DeviceStat[] = [
  { id: 'IOT-001', type: 'Rodent', status: 'Online', location: '华南-天河店-后厨', lastActive: '10分钟前', catchCount: 12 },
  { id: 'IOT-002', type: 'Insect', status: 'LowBattery', location: '华东-人广店-大堂', lastActive: '2小时前', catchCount: 45 },
  { id: 'IOT-003', type: 'Camera', status: 'Offline', location: '华北-三里屯-仓库', lastActive: '2天前', catchCount: 0 },
  { id: 'IOT-004', type: 'Rodent', status: 'Online', location: '华西-太古里-下水道', lastActive: '1小时前', catchCount: 8 },
  { id: 'IOT-SP-01', type: 'Spray', status: 'Online', location: '华南-天河店-垃圾房', lastActive: 'Online', tankLevel: 85, batteryLevel: 92, settings: { frequency: '每2小时', workTime: '09:00 - 21:00' } },
  { id: 'IOT-SP-02', type: 'Spray', status: 'Online', location: '华南-天河店-后门', lastActive: 'Online', tankLevel: 32, batteryLevel: 78, settings: { frequency: '每4小时', workTime: '22:00 - 06:00' } },
];

export const MOCK_ALERTS: AlertTask[] = [
  { id: 'T-101', title: '确认老鼠入侵轨迹', store: '广州天河店', priority: 'High', time: '2小时前', assignee: '王五', status: 'New' },
  { id: 'T-102', title: '审核后门挡板修复', store: '上海人广店', priority: 'Medium', time: '4小时前', assignee: '张三', status: 'Review' },
  { id: 'T-103', title: '解释服务商签到异常', store: '深圳福田店', priority: 'High', time: '1天前', assignee: '李四', status: 'In Progress' },
];

export const MOCK_COURSES: Course[] = [
  { 
    id: 'c1', 
    title: '食品安全虫害防制基础', 
    category: '基础必修', 
    duration: '45分钟', 
    progress: 100, 
    status: 'Completed', 
    examScore: 92,
    coverUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 'c2', 
    title: '夏季飞虫专项治理策略', 
    category: '季节性培训', 
    duration: '30分钟', 
    progress: 45, 
    status: 'In Progress',
    coverUrl: 'https://images.unsplash.com/photo-1472586662442-3eec04b9ed51?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 'c3', 
    title: '鼠类入侵痕迹识别与勘查', 
    category: '技能进阶', 
    duration: '60分钟', 
    progress: 0, 
    status: 'Not Started',
    coverUrl: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 'c4', 
    title: '门店结构漏洞封堵规范', 
    category: '工程标准', 
    duration: '25分钟', 
    progress: 88, 
    status: 'In Progress',
    coverUrl: 'https://images.unsplash.com/photo-1581094794329-cd1361ddee21?q=80&w=600&auto=format&fit=crop'
  }
];

export const MOCK_MEDICINES: Medicine[] = [
  {
    id: 'MED-001',
    name: '拜灭士杀蟑胶饵',
    activeIngredient: '2.15% 吡虫啉',
    registrationNo: 'WP20080005',
    msdsUrl: '#',
    vendor: '安洁虫控',
    status: 'Compliant',
    usageArea: '室内/后厨'
  },
  {
    id: 'MED-002',
    name: '奋斗呐滞留喷洒剂',
    activeIngredient: '5% 顺式氯氰菊酯',
    registrationNo: 'WP20090123',
    msdsUrl: '#',
    vendor: '康威服务',
    status: 'Compliant',
    usageArea: '外围/垃圾房'
  },
  {
    id: 'MED-003',
    name: '立克命老鼠药',
    activeIngredient: '0.005% 溴迪隆',
    registrationNo: '', // Missing
    msdsUrl: '', // Missing
    vendor: '迅洁虫控',
    status: 'Incomplete',
    usageArea: '外围毒饵站'
  },
  {
    id: 'MED-004',
    name: '优士悬浮剂',
    activeIngredient: '4.5% 高效氯氰菊酯',
    registrationNo: 'WP20120255',
    msdsUrl: '#',
    vendor: '绿盾卫士',
    status: 'Compliant',
    usageArea: '大堂/公共区域'
  }
];