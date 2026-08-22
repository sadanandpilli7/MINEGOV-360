/**
 * MINEGOV 360 - Comprehensive Dataset Engine
 * Simulated National Coal Mining Governance Data for Hackathon Evaluation
 * Note: Statutory rules and compliance items are simulated for demonstration.
 */

const MINEGOV_DATA = {
  // Metadata
  version: "2.4.0-DEMO",
  platformStatus: "OPERATIONAL",
  lastSync: "2026-08-22 16:30:00 IST",
  
  // 42 Monitored Mines Across Key Indian Coal Basins
  mines: [
    {
      id: "M-17",
      name: "Jharia North OpenCast & Deep Pit",
      state: "Jharkhand",
      district: "Dhanbad",
      coalfield: "Jharia Coalfield",
      coordinates: [23.7485, 86.4184],
      type: "Mixed (OpenCast + Underground)",
      capacityMTPA: 4.5,
      complianceScore: 84,
      aiRiskScore: 87,
      riskLevel: "HIGH RISK",
      openViolations: 12,
      overdueActions: 5,
      lastInspectionDate: "2026-08-18",
      manager: "A. K. Sharma (Mine Mgr-024)",
      safetyOfficer: "R. K. Mishra",
      contractorCount: 14,
      workerCount: 1420,
      activeAlerts: 3,
      categories: {
        safety: 78,
        environment: 82,
        labour: 89,
        production: 92,
        contractor: 68
      },
      aiFactors: [
        { label: "Repeated safety violations (Haul Road & Ventilation)", weight: "+28" },
        { label: "Overdue corrective actions exceeding 48h SLA", weight: "+19" },
        { label: "Contractor ABC Mining compliance deterioration", weight: "+14" },
        { label: "Inspection frequency below expected DGMS schedule", weight: "+11" },
        { label: "Recent gas-monitoring sensor deviation trend detected", weight: "+15" }
      ],
      radarScores: {
        safety: 91,
        compliance: 84,
        contractor: 73,
        environment: 68,
        operational: 79
      }
    },
    {
      id: "M-08",
      name: "Talcher Deep Seam Colliery",
      state: "Odisha",
      district: "Angul",
      coalfield: "Talcher Coalfield",
      coordinates: [20.9500, 85.2167],
      type: "OpenCast",
      capacityMTPA: 8.2,
      complianceScore: 87,
      aiRiskScore: 81,
      riskLevel: "HIGH RISK",
      openViolations: 9,
      overdueActions: 3,
      lastInspectionDate: "2026-08-14",
      manager: "S. K. Mohapatra",
      safetyOfficer: "D. Nayak",
      contractorCount: 18,
      workerCount: 2150,
      activeAlerts: 2,
      categories: { safety: 82, environment: 84, labour: 91, production: 95, contractor: 74 },
      aiFactors: [
        { label: "Dust suppression sensor offline in loading zone", weight: "+24" },
        { label: "Contractor driver safety training expired", weight: "+18" },
        { label: "Overburden bench slope stability alert", weight: "+21" }
      ],
      radarScores: { safety: 86, compliance: 81, contractor: 79, environment: 75, operational: 80 }
    },
    {
      id: "M-24",
      name: "Korba West Mega Pit",
      state: "Chhattisgarh",
      district: "Korba",
      coalfield: "Korba Coalfield",
      coordinates: [22.3595, 82.7501],
      type: "OpenCast",
      capacityMTPA: 6.0,
      complianceScore: 89,
      aiRiskScore: 76,
      riskLevel: "HIGH RISK",
      openViolations: 8,
      overdueActions: 2,
      lastInspectionDate: "2026-08-16",
      manager: "R. P. Verma",
      safetyOfficer: "V. Dewangan",
      contractorCount: 12,
      workerCount: 1680,
      activeAlerts: 2,
      categories: { safety: 88, environment: 85, labour: 94, production: 96, contractor: 78 },
      aiFactors: [
        { label: "Haul road width compliance deviation", weight: "+22" },
        { label: "Effluent treatment test report delayed", weight: "+16" }
      ],
      radarScores: { safety: 79, compliance: 76, contractor: 72, environment: 70, operational: 75 }
    },
    {
      id: "M-02",
      name: "Raniganj East Underground Seam",
      state: "West Bengal",
      district: "Paschim Bardhaman",
      coalfield: "Raniganj Coalfield",
      coordinates: [23.6192, 87.1264],
      type: "Underground",
      capacityMTPA: 2.1,
      complianceScore: 92,
      aiRiskScore: 64,
      riskLevel: "ATTENTION",
      openViolations: 6,
      overdueActions: 1,
      lastInspectionDate: "2026-08-10",
      manager: "B. C. Ghosh",
      safetyOfficer: "T. Banerjee",
      contractorCount: 8,
      workerCount: 980,
      activeAlerts: 1,
      categories: { safety: 91, environment: 92, labour: 93, production: 94, contractor: 86 },
      aiFactors: [{ label: "Periodic methane sensor calibration due in 4 days", weight: "+14" }],
      radarScores: { safety: 68, compliance: 64, contractor: 58, environment: 52, operational: 62 }
    },
    {
      id: "M-11",
      name: "Bokaro Thermal Extension Block",
      state: "Jharkhand",
      district: "Bokaro",
      coalfield: "East Bokaro",
      coordinates: [23.7844, 85.9620],
      type: "OpenCast",
      capacityMTPA: 5.4,
      complianceScore: 94,
      aiRiskScore: 58,
      riskLevel: "ATTENTION",
      openViolations: 4,
      overdueActions: 1,
      lastInspectionDate: "2026-08-12",
      manager: "N. K. Singh",
      safetyOfficer: "P. Yadav",
      contractorCount: 11,
      workerCount: 1340,
      activeAlerts: 1,
      categories: { safety: 95, environment: 90, labour: 96, production: 97, contractor: 88 },
      aiFactors: [{ label: "Heavy earthmoving machinery noise level warning", weight: "+12" }],
      radarScores: { safety: 60, compliance: 58, contractor: 52, environment: 56, operational: 54 }
    },
    {
      id: "M-33",
      name: "Singrauli Superpit Sector 4",
      state: "Madhya Pradesh",
      district: "Singrauli",
      coalfield: "Singrauli Coalfield",
      coordinates: [24.1997, 82.6645],
      type: "OpenCast",
      capacityMTPA: 12.0,
      complianceScore: 95,
      aiRiskScore: 42,
      riskLevel: "COMPLIANT",
      openViolations: 3,
      overdueActions: 0,
      lastInspectionDate: "2026-08-19",
      manager: "M. L. Tiwari",
      safetyOfficer: "K. Gupta",
      contractorCount: 22,
      workerCount: 3100,
      activeAlerts: 0,
      categories: { safety: 96, environment: 94, labour: 97, production: 98, contractor: 90 },
      aiFactors: [{ label: "Minor PPE usage deviation in conveyor zone", weight: "+8" }],
      radarScores: { safety: 44, compliance: 42, contractor: 40, environment: 38, operational: 41 }
    },
    {
      id: "M-05",
      name: "Godavari Valley Sector 2",
      state: "Telangana",
      district: "Peddapalli",
      coalfield: "Godavari Valley Coalfield",
      coordinates: [18.8267, 79.5256],
      type: "Underground",
      capacityMTPA: 3.2,
      complianceScore: 97,
      aiRiskScore: 35,
      riskLevel: "COMPLIANT",
      openViolations: 1,
      overdueActions: 0,
      lastInspectionDate: "2026-08-20",
      manager: "K. Venkatesh",
      safetyOfficer: "T. Srinivas",
      contractorCount: 9,
      workerCount: 1120,
      activeAlerts: 0,
      categories: { safety: 98, environment: 96, labour: 98, production: 97, contractor: 94 },
      aiFactors: [{ label: "All statutory systems optimal", weight: "+4" }],
      radarScores: { safety: 32, compliance: 35, contractor: 30, environment: 28, operational: 34 }
    },
    {
      id: "M-31",
      name: "North Karanpura Block III",
      state: "Jharkhand",
      district: "Chatra",
      coalfield: "North Karanpura",
      coordinates: [23.8500, 85.1000],
      type: "OpenCast",
      capacityMTPA: 7.0,
      complianceScore: 88,
      aiRiskScore: 74,
      riskLevel: "HIGH RISK",
      openViolations: 7,
      overdueActions: 2,
      lastInspectionDate: "2026-08-11",
      manager: "H. N. Roy",
      safetyOfficer: "S. Soren",
      contractorCount: 15,
      workerCount: 1750,
      activeAlerts: 1,
      categories: { safety: 86, environment: 85, labour: 93, production: 95, contractor: 76 },
      aiFactors: [{ label: "Afforestation greenbelt target behind schedule", weight: "+18" }],
      radarScores: { safety: 76, compliance: 74, contractor: 71, environment: 78, operational: 70 }
    },
    {
      id: "M-14",
      name: "Ib Valley Mega Mines Unit 1",
      state: "Odisha",
      district: "Jharsuguda",
      coalfield: "Ib Valley",
      coordinates: [21.8500, 83.9200],
      type: "OpenCast",
      capacityMTPA: 9.5,
      complianceScore: 89,
      aiRiskScore: 72,
      riskLevel: "HIGH RISK",
      openViolations: 8,
      overdueActions: 2,
      lastInspectionDate: "2026-08-15",
      manager: "P. K. Pradhan",
      safetyOfficer: "A. Behera",
      contractorCount: 16,
      workerCount: 2200,
      activeAlerts: 1,
      categories: { safety: 89, environment: 86, labour: 94, production: 96, contractor: 80 },
      aiFactors: [{ label: "Contractor heavy dump truck speed telemetry spike", weight: "+20" }],
      radarScores: { safety: 74, compliance: 72, contractor: 75, environment: 69, operational: 73 }
    },
    {
      id: "M-28",
      name: "Mand Raigarh Colliery Unit B",
      state: "Chhattisgarh",
      district: "Raigarh",
      coalfield: "Mand-Raigarh",
      coordinates: [22.0500, 83.3500],
      type: "OpenCast",
      capacityMTPA: 5.8,
      complianceScore: 86,
      aiRiskScore: 78,
      riskLevel: "HIGH RISK",
      openViolations: 8,
      overdueActions: 3,
      lastInspectionDate: "2026-08-13",
      manager: "D. S. Rathore",
      safetyOfficer: "C. L. Patel",
      contractorCount: 14,
      workerCount: 1540,
      activeAlerts: 2,
      categories: { safety: 84, environment: 82, labour: 90, production: 93, contractor: 72 },
      aiFactors: [{ label: "Water sprinkling frequency sub-optimal in haulage route", weight: "+19" }],
      radarScores: { safety: 80, compliance: 78, contractor: 77, environment: 76, operational: 74 }
    }
  ],

  // Populate remaining mines up to 42 dynamically
  generateFullMineNetwork() {
    const states = [
      { state: "Jharkhand", districts: ["Dhanbad", "Ranchi", "Ramgarh", "Hazaribagh"], lat: 23.7, lng: 85.8 },
      { state: "Odisha", districts: ["Angul", "Jharsuguda", "Sundargarh"], lat: 21.5, lng: 84.8 },
      { state: "Chhattisgarh", districts: ["Korba", "Raigarh", "Surajpur"], lat: 22.5, lng: 82.8 },
      { state: "Madhya Pradesh", districts: ["Singrauli", "Shahdol", "Betul"], lat: 23.5, lng: 81.5 },
      { state: "West Bengal", districts: ["Paschim Bardhaman", "Purulia"], lat: 23.6, lng: 86.9 },
      { state: "Maharashtra", districts: ["Nagpur", "Chandrapur", "Yavatmal"], lat: 20.5, lng: 79.2 },
      { state: "Telangana", districts: ["Bhadradri Kothagudem", "Mancherial"], lat: 18.2, lng: 80.2 },
      { state: "Assam", districts: ["Tinsukia"], lat: 27.5, lng: 95.8 }
    ];

    const types = ["OpenCast", "Underground", "Mixed (OpenCast + Underground)"];
    
    while (this.mines.length < 42) {
      const idx = this.mines.length + 1;
      const id = `M-${idx < 10 ? '0' + idx : idx}`;
      const stateObj = states[idx % states.length];
      const dist = stateObj.districts[idx % stateObj.districts.length];
      const isHighRisk = idx % 7 === 0;
      const isAttention = idx % 4 === 0 && !isHighRisk;

      let score = 92 + (idx % 7);
      let riskScore = 32 + (idx % 25);
      let riskLevel = "COMPLIANT";
      let openVio = 1 + (idx % 3);
      let overdue = 0;

      if (isHighRisk) {
        score = 83 + (idx % 5);
        riskScore = 75 + (idx % 15);
        riskLevel = "HIGH RISK";
        openVio = 7 + (idx % 5);
        overdue = 2 + (idx % 3);
      } else if (isAttention) {
        score = 88 + (idx % 4);
        riskScore = 55 + (idx % 12);
        riskLevel = "ATTENTION";
        openVio = 4 + (idx % 3);
        overdue = 1;
      }

      this.mines.push({
        id: id,
        name: `${dist} Sector ${idx} Colliery`,
        state: stateObj.state,
        district: dist,
        coalfield: `${dist} Coalfield`,
        coordinates: [
          stateObj.lat + (Math.sin(idx) * 0.45),
          stateObj.lng + (Math.cos(idx) * 0.45)
        ],
        type: types[idx % types.length],
        capacityMTPA: (2.0 + (idx * 0.3) % 8).toFixed(1),
        complianceScore: score,
        aiRiskScore: riskScore,
        riskLevel: riskLevel,
        openViolations: openVio,
        overdueActions: overdue,
        lastInspectionDate: `2026-08-${10 + (idx % 11)}`,
        manager: `Er. ${['S. Sen', 'R. K. Meena', 'J. P. Rao', 'A. Biswas', 'V. K. Joshi'][idx % 5]}`,
        safetyOfficer: `Off. ${['T. Paul', 'M. Das', 'K. Murthy', 'G. Singh'][idx % 4]}`,
        contractorCount: 6 + (idx % 12),
        workerCount: 800 + (idx * 65),
        activeAlerts: isHighRisk ? 2 : (isAttention ? 1 : 0),
        categories: {
          safety: score + (idx % 3) - 1,
          environment: score - (idx % 4),
          labour: Math.min(99, score + 2),
          production: Math.min(99, score + 4),
          contractor: score - (idx % 6)
        },
        aiFactors: [
          { label: "Operational standard deviation within normal parameters", weight: "+6" }
        ],
        radarScores: {
          safety: riskScore + 5,
          compliance: riskScore,
          contractor: Math.max(30, riskScore - 8),
          environment: Math.max(25, riskScore - 12),
          operational: riskScore + 2
        }
      });
    }
  },

  // Statutory Compliance Requirements Matrix
  complianceRequirements: [
    {
      id: "COM-2026-00482",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      category: "Safety",
      statutoryAct: "Coal Mines Regulations (CMR) 2017, Regulation 104",
      requirement: "Haul Road Berm Height & Illumination Mandate (Berm height >= 3/4th tyre diameter)",
      responsibleOfficer: "Safety Manager (R. K. Mishra)",
      department: "Safety & DGMS Compliance",
      dueDate: "2026-08-25",
      status: "Non-Compliant",
      riskLevel: "HIGH RISK",
      evidence: "Inspection Report #INS-2026-0812 & Photographic Survey (Berm height deficit 0.8m)",
      lastVerified: "2026-08-18",
      correctiveActionId: "CAPA-2026-0931",
      description: "Mandatory statutory check on haul road safety infrastructure. Inspection found berms collapsed in sector 3B haul curve with insufficient luminaire coverage (under 15 lux).",
      violationsCount: 3
    },
    {
      id: "COM-2026-00483",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      category: "Environment",
      statutoryAct: "Air (Prevention and Control of Pollution) Act 1981 / MoEFCC Clearance",
      requirement: "Continuous Ambient Air Quality Monitoring Station (CAAQMS) Telemetry",
      responsibleOfficer: "Environmental Engineer (S. Chanda)",
      department: "Environment & Forest",
      dueDate: "2026-08-28",
      status: "Due Soon",
      riskLevel: "ATTENTION",
      evidence: "CPCB Live Portal Data Stream Check",
      lastVerified: "2026-08-15",
      correctiveActionId: "CAPA-2026-0842",
      description: "Sensor PM10 calibration drift noted in Node-4 station near railway siding.",
      violationsCount: 1
    },
    {
      id: "COM-2026-00484",
      mineId: "M-08",
      mineName: "Talcher Deep Seam Colliery",
      category: "Safety",
      statutoryAct: "Mines Act 1952, Section 22A",
      requirement: "Dust Suppression & Mist Cannons on Coal Handling Plant (CHP)",
      responsibleOfficer: "Colliery Engineer (D. Nayak)",
      department: "Mechanical & Safety",
      dueDate: "2026-08-24",
      status: "At Risk",
      riskLevel: "HIGH RISK",
      evidence: "Water Flow Sensor Logs & CCTV Footage",
      lastVerified: "2026-08-14",
      correctiveActionId: "CAPA-2026-0790",
      description: "High pressure atomized water mist nozzles choked in primary crusher hopper.",
      violationsCount: 2
    },
    {
      id: "COM-2026-00485",
      mineId: "M-24",
      mineName: "Korba West Mega Pit",
      category: "Contractor",
      statutoryAct: "Contract Labour (Regulation and Abolition) Act 1970",
      requirement: "Contractor Worker Mandatory Medical & VTC Vocational Training Log",
      responsibleOfficer: "Personnel Manager (V. Dewangan)",
      department: "Human Resources & Labour",
      dueDate: "2026-08-22",
      status: "Non-Compliant",
      riskLevel: "HIGH RISK",
      evidence: "VTC Bio-metric Punch Logs vs On-Roll Manifest",
      lastVerified: "2026-08-16",
      correctiveActionId: "CAPA-2026-0611",
      description: "42 contract workers of ABC Mining deployed without refresher safety training certification.",
      violationsCount: 4
    },
    {
      id: "COM-2026-00486",
      mineId: "M-02",
      mineName: "Raniganj East Underground Seam",
      category: "Safety",
      statutoryAct: "CMR 2017, Regulation 169 (Inflammable Gas Detectors)",
      requirement: "Automatic Multi-Gas Telemetry & Audible Warning Interlock",
      responsibleOfficer: "Ventilation Officer (T. Banerjee)",
      department: "Underground Safety",
      dueDate: "2026-08-30",
      status: "Compliant",
      riskLevel: "COMPLIANT",
      evidence: "SCADA Calibration Certificate #CAL-781",
      lastVerified: "2026-08-10",
      correctiveActionId: null,
      description: "All methane CH4 and carbon monoxide CO sensors operational below 0.5% statutory threshold.",
      violationsCount: 0
    },
    {
      id: "COM-2026-00487",
      mineId: "M-33",
      mineName: "Singrauli Superpit Sector 4",
      category: "Production",
      statutoryAct: "Approved Mining Plan Mandate (CIL Norms)",
      requirement: "Overburden (OB) Removal Stripping Ratio Compliance",
      responsibleOfficer: "Planning Officer (K. Gupta)",
      department: "Mining Operations",
      dueDate: "2026-09-05",
      status: "Compliant",
      riskLevel: "COMPLIANT",
      evidence: "Drone Photogrammetry Survey Report #DP-2026-Q3",
      lastVerified: "2026-08-19",
      correctiveActionId: null,
      description: "Stripping ratio 1:3.4 maintained as per approved 5-year mining scheme.",
      violationsCount: 0
    }
  ],

  // Corrective Actions (CAPA) Workflow
  correctiveActions: [
    {
      id: "CAPA-2026-0931",
      issue: "Haul road berm deficit and inadequate luminaire lux in curve 3B",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      responsibleOfficer: "Safety Manager (R. K. Mishra)",
      priority: "CRITICAL",
      deadline: "2026-08-25 (48 Hours)",
      lifecycleStage: "Action In Progress", // Stages: Violation Detected -> Risk Classified -> Action Created -> Officer Assigned -> Action In Progress -> Evidence Submitted -> Verification -> Closed
      status: "IN_PROGRESS",
      escalationLevel: "Tier 2 (Area GM Escalation Triggered)",
      createdTimestamp: "2026-08-22 10:44 AM",
      evidenceRequired: "Photometric Lux Measurement & Geo-tagged Berm Height Survey",
      evidenceFiles: [],
      verificationInspector: "Raj Kumar (INS-RAJ-09)",
      auditLogs: [
        { time: "10:42 AM", actor: "Raj Kumar (Inspector)", event: "Submitted Observation #OBS-2026-00931 with 3 photos" },
        { time: "10:43 AM", actor: "MineGov AI Engine", event: "Risk classified as HIGH RISK (Severity: CRITICAL)" },
        { time: "10:44 AM", actor: "System Daemon", event: "Corrective Action #CAPA-2026-0931 auto-generated & assigned" },
        { time: "11:15 AM", actor: "A. K. Sharma (Mine Mgr)", event: "Acknowledged Action & Dispatched Earthmoving Team" }
      ]
    },
    {
      id: "CAPA-2026-0842",
      issue: "PM10 Air Quality Sensor Telemetry Drift in Railway Siding",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      responsibleOfficer: "Environmental Engineer (S. Chanda)",
      priority: "HIGH",
      deadline: "2026-08-28",
      lifecycleStage: "Officer Assigned",
      status: "ASSIGNED",
      escalationLevel: "Tier 1 (Mine Level)",
      createdTimestamp: "2026-08-20 14:15 PM",
      evidenceRequired: "NABL Accredited Calibration Report",
      evidenceFiles: [],
      verificationInspector: "Sunil Sen (INS-SEN-04)",
      auditLogs: [
        { time: "Aug 20 14:15", actor: "AI Telemetry Stream", event: "Sensor drift anomaly detected (+18% variance)" }
      ]
    },
    {
      id: "CAPA-2026-0790",
      issue: "CHP Mist Cannons Nozzle Choking & Water Pressure Drop",
      mineId: "M-08",
      mineName: "Talcher Deep Seam Colliery",
      responsibleOfficer: "Colliery Engineer (D. Nayak)",
      priority: "HIGH",
      deadline: "2026-08-24",
      lifecycleStage: "Action In Progress",
      status: "IN_PROGRESS",
      escalationLevel: "Tier 1 (Mine Level)",
      createdTimestamp: "2026-08-19 09:30 AM",
      evidenceRequired: "Flushing Log & Functional Mist Video",
      evidenceFiles: [],
      verificationInspector: "A. Patnaik (INS-PAT-02)",
      auditLogs: []
    }
  ],

  // Contractors Governance
  contractors: [
    {
      id: "CON-ABC",
      name: "ABC Mining Services Pvt Ltd",
      activeMineSites: ["M-17", "M-24", "M-31"],
      activeWorkers: 420,
      complianceScore: 72,
      safetyRating: "C+ (HIGH RISK)",
      trainingStatus: "68% Certified (42 Overdue)",
      docStatus: "Warning (3 Expiring < 15 Days)",
      openViolations: 8,
      riskScore: 78,
      trend: "Deteriorating (-14% this month)",
      expiringDocuments: [
        { title: "Contractor Labour License (Form VI-B)", expiryDate: "2026-09-02", status: "EXPIRING_SOON" },
        { title: "Workmen Compensation Insurance Policy", expiryDate: "2026-09-10", status: "EXPIRING_SOON" },
        { title: "HEMM Fitness Certificate (Dumpers 12-18)", expiryDate: "2026-08-29", status: "CRITICAL" }
      ],
      safetyObservations: 14,
      auditHistory: "Audited on 2026-07-28 by DGMS Regional Cell"
    },
    {
      id: "CON-INFRA",
      name: "InfraCoal Logistics & Transport",
      activeMineSites: ["M-17", "M-08", "M-33"],
      activeWorkers: 650,
      complianceScore: 89,
      safetyRating: "A (COMPLIANT)",
      trainingStatus: "96% Certified",
      docStatus: "Valid",
      openViolations: 2,
      riskScore: 34,
      trend: "Stable (+2%)",
      expiringDocuments: [
        { title: "Fleet GPS Compliance Audit", expiryDate: "2026-11-15", status: "VALID" }
      ],
      safetyObservations: 3,
      auditHistory: "Audited on 2026-08-05"
    },
    {
      id: "CON-SHAKTI",
      name: "Shakti Earthmovers & Excavation",
      activeMineSites: ["M-08", "M-14", "M-28"],
      activeWorkers: 380,
      complianceScore: 81,
      safetyRating: "B (ATTENTION)",
      trainingStatus: "84% Certified",
      docStatus: "Attention (1 Expired)",
      openViolations: 5,
      riskScore: 62,
      trend: "Declining (-6%)",
      expiringDocuments: [
        { title: "Excavator Operator DGMS License Batch 3", expiryDate: "2026-08-20", status: "EXPIRED" }
      ],
      safetyObservations: 7,
      auditHistory: "Audited on 2026-08-11"
    },
    {
      id: "CON-BHARAT",
      name: "Bharat Heavy Blast & Drillers",
      activeMineSites: ["M-33", "M-05", "M-11"],
      activeWorkers: 290,
      complianceScore: 95,
      safetyRating: "A+ (EXEMPLARY)",
      trainingStatus: "100% Certified",
      docStatus: "Valid",
      openViolations: 0,
      riskScore: 22,
      trend: "Optimal",
      expiringDocuments: [],
      safetyObservations: 0,
      auditHistory: "Audited on 2026-08-18"
    }
  ],

  // Field Inspections List
  inspections: [
    {
      id: "INS-2026-0812",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      inspector: "Raj Kumar (INS-RAJ-09)",
      type: "Safety & DGMS Statutory",
      date: "2026-08-18",
      findings: "3 Critical Observations: Haul road berm collapse, unshielded belt conveyor in pit 2, lack of dust water spray",
      riskLevel: "CRITICAL",
      status: "COMPLETED",
      geoTaggedLocation: "23.7485° N, 86.4184° E",
      evidenceCount: 3
    },
    {
      id: "INS-2026-0813",
      mineId: "M-08",
      mineName: "Talcher Deep Seam Colliery",
      inspector: "A. Patnaik (INS-PAT-02)",
      type: "Environment & Pollution",
      date: "2026-08-14",
      findings: "Mist cannons choked; water reservoir level low",
      riskLevel: "HIGH RISK",
      status: "COMPLETED",
      geoTaggedLocation: "20.9500° N, 85.2167° E",
      evidenceCount: 2
    },
    {
      id: "INS-2026-0814",
      mineId: "M-24",
      mineName: "Korba West Mega Pit",
      inspector: "S. K. Singh (INS-SKS-07)",
      type: "Contractor Labour Audit",
      date: "2026-08-16",
      findings: "42 contract workers missing refresher safety certificates",
      riskLevel: "HIGH RISK",
      status: "COMPLETED",
      geoTaggedLocation: "22.3595° N, 82.7501° E",
      evidenceCount: 4
    },
    {
      id: "INS-2026-0815",
      mineId: "M-33",
      mineName: "Singrauli Superpit Sector 4",
      inspector: "M. Verma (INS-MVR-01)",
      type: "Equipment & Mechanical",
      date: "2026-08-19",
      findings: "All draglines and shovel hydraulic pressure tests certified",
      riskLevel: "COMPLIANT",
      status: "COMPLETED",
      geoTaggedLocation: "24.1997° N, 82.6645° E",
      evidenceCount: 5
    },
    {
      id: "INS-2026-0816",
      mineId: "M-05",
      mineName: "Godavari Valley Sector 2",
      inspector: "P. R. Rao (INS-PRR-03)",
      type: "Underground Ventilation",
      date: "2026-08-20",
      findings: "Main mechanical ventilator pressure 45mm WG, air velocity 3.2 m/s",
      riskLevel: "COMPLIANT",
      status: "COMPLETED",
      geoTaggedLocation: "18.8267° N, 79.5256° E",
      evidenceCount: 2
    },
    {
      id: "INS-2026-0817",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      inspector: "Raj Kumar (INS-RAJ-09)",
      type: "Follow-up Verification",
      date: "2026-08-23",
      findings: "Scheduled follow-up for CAPA-2026-0931 haul road reconstruction",
      riskLevel: "PENDING",
      status: "SCHEDULED",
      geoTaggedLocation: "23.7485° N, 86.4184° E",
      evidenceCount: 0
    }
  ],

  // AI Anomaly Records
  aiAnomalies: [
    {
      id: "ANOM-2026-01",
      mineId: "M-08",
      mineName: "Talcher Deep Seam Colliery",
      title: "Safety Observation Surge Anomaly",
      metric: "+38% observations vs prior 30-day baseline",
      severity: "HIGH",
      confidence: 92,
      detectedAt: "2026-08-22 08:30 AM",
      recommendedAction: "Schedule targeted safety inspection and review dumper operator fatigue logs"
    },
    {
      id: "ANOM-2026-02",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      title: "Statutory SLA Escalation Bottleneck",
      metric: "5 corrective actions overdue > 48 hours",
      severity: "CRITICAL",
      confidence: 96,
      detectedAt: "2026-08-22 10:15 AM",
      recommendedAction: "Trigger Tier 2 Corporate Authority Intervention for immediate contractor machinery mobilization"
    },
    {
      id: "ANOM-2026-03",
      mineId: "M-21",
      mineName: "Raniganj South Block",
      title: "Environmental Clearance Expiry Horizon",
      metric: "MoEFCC Consent to Operate renewal due in 7 days (Probability: 82%)",
      severity: "MEDIUM",
      confidence: 84,
      detectedAt: "2026-08-21 16:40 PM",
      recommendedAction: "Prompt state pollution control board liaison desk for clearance dispatch"
    }
  ],

  // Alerts & Escalations Queue
  alerts: [
    {
      id: "ALT-2026-091",
      severity: "CRITICAL",
      mineId: "M-17",
      mineName: "Jharia North OpenCast & Deep Pit",
      category: "Safety Compliance",
      message: "Corrective Action #CAPA-2026-0931 overdue by 48h. Haul road berm deficit unmitigated.",
      timestamp: "2026-08-22 10:44 AM",
      status: "ESCALATED_TIER_2",
      escalationChain: "Mine Safety Mgr (Pending) → Area GM (Notified) → Corporate Authority",
      assignedTo: "Area General Manager (Dhanbad Area)"
    },
    {
      id: "ALT-2026-092",
      severity: "HIGH",
      mineId: "M-24",
      mineName: "Korba West Mega Pit",
      category: "Contractor Safety",
      message: "Contractor ABC deployed 42 uncertified workers in high-hazard bench excavation zone.",
      timestamp: "2026-08-22 09:12 AM",
      status: "OPEN",
      escalationChain: "Mine Safety Officer → Area Safety Cell",
      assignedTo: "V. Dewangan (Safety Officer)"
    },
    {
      id: "ALT-2026-093",
      severity: "HIGH",
      mineId: "M-08",
      mineName: "Talcher Deep Seam Colliery",
      category: "Environmental",
      message: "CHP Mist Cannons inoperative; high particulate emission warning generated.",
      timestamp: "2026-08-21 18:20 PM",
      status: "ACKNOWLEDGED",
      escalationChain: "Colliery Engineer → Environmental Cell",
      assignedTo: "D. Nayak (Colliery Engineer)"
    },
    {
      id: "ALT-2026-094",
      severity: "MEDIUM",
      mineId: "M-14",
      mineName: "Ib Valley Mega Mines Unit 1",
      category: "Equipment",
      message: "Heavy dumper fleet speed threshold exceeded in hauling section 4A.",
      timestamp: "2026-08-21 11:05 AM",
      status: "RESOLVED",
      escalationChain: "Fleet Controller",
      assignedTo: "Fleet Supervisor"
    }
  ],

  // Tamper-Evident Audit Log (Digital Governance Ledger)
  auditTrail: [
    {
      id: "AUD-9821",
      timestamp: "2026-08-22 10:44:12 IST",
      actor: "MineGov AI Engine (v2.4)",
      role: "System AI Classifier",
      entity: "CAPA-2026-0931",
      action: "AUTO_GENERATE_CAPA",
      prevState: "OBSERVATION_SUBMITTED (High Risk)",
      newState: "ACTION_ASSIGNED (SLA: 48h)",
      hash: "SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069"
    },
    {
      id: "AUD-9820",
      timestamp: "2026-08-22 10:42:08 IST",
      actor: "Raj Kumar (INS-RAJ-09)",
      role: "Field Inspector",
      entity: "OBS-2026-00931",
      action: "SUBMIT_GEO_OBSERVATION",
      prevState: "INSPECTION_IN_PROGRESS",
      newState: "FINDINGS_LOGGED (3 Photos attached, GPS: 23.7485, 86.4184)",
      hash: "SHA256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    },
    {
      id: "AUD-9819",
      timestamp: "2026-08-22 09:15:00 IST",
      actor: "A. K. Sharma (MINE-ADMIN-024)",
      role: "Mine Official",
      entity: "COM-2026-00482",
      action: "ACKNOWLEDGE_HAZARD",
      prevState: "PENDING_REVIEW",
      newState: "DISPATCHED_FIELD_TEAM",
      hash: "SHA256:ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb"
    },
    {
      id: "AUD-9818",
      timestamp: "2026-08-21 16:30:22 IST",
      actor: "DGMS Regional Cell",
      role: "Regulatory Authority",
      entity: "M-17 Statutory Compliance Matrix",
      action: "PERIODIC_AUDIT_PUBLISH",
      prevState: "DRAFT",
      newState: "PUBLISHED",
      hash: "SHA256:18ac3e7343f016890c510e93f935261169d9e3f565436429830faf0934005ab4"
    }
  ],

  // Sample Documents for OCR Intelligence Module
  sampleOcrDocuments: [
    {
      id: "DOC-OCR-01",
      fileName: "DGMS_Statutory_Safety_Inspection_M17.pdf",
      fileType: "Statutory Inspection Notice",
      fileSize: "2.4 MB",
      uploadDate: "2026-08-22",
      ocrConfidence: 96.2,
      scannedBoundingBoxes: 14,
      extractedData: {
        documentRef: "DGMS/EZ/DHN/2026/0812",
        mineId: "M-17 (Jharia North)",
        inspectionDate: "18-Aug-2026",
        inspectingOfficer: "Er. Raj Kumar, Dy. Director of Mines Safety",
        statutoryCategory: "Safety (CMR 2017 Reg 104)",
        keyDefectsIdentified: [
          "Berm height on primary haul road south flank under-dimensioned by 0.8m",
          "Highwall illumination level reading below 15 Lux requirement",
          "Dust suppression pipeline pressure drop in bench 4"
        ],
        complianceActionMatch: "COM-2026-00482",
        statutoryDeadline: "25-Aug-2026"
      }
    },
    {
      id: "DOC-OCR-02",
      fileName: "Contractor_Labour_VTC_Certificate_Batch4.pdf",
      fileType: "Contractor Compliance Register",
      fileSize: "1.8 MB",
      uploadDate: "2026-08-21",
      ocrConfidence: 94.8,
      scannedBoundingBoxes: 22,
      extractedData: {
        documentRef: "VTC/TALCHER/2026/Q3-42",
        contractorName: "ABC Mining Services Pvt Ltd",
        mineId: "M-24 (Korba West)",
        certifiedWorkers: 378,
        unregisteredWorkers: 42,
        statutoryCategory: "Labour (CLRA 1970)",
        complianceActionMatch: "COM-2026-00485",
        status: "NON_COMPLIANT_FLAGGED"
      }
    }
  ],

  // Multilingual Strings Engine
  i18n: {
    en: {
      appName: "MINEGOV 360",
      tagline: "Intelligent Governance for Safer, Smarter Mines",
      commandCenter: "Command Center",
      mineNetwork: "Mine Network",
      compliance: "Compliance",
      inspections: "Inspections",
      correctiveActions: "Corrective Actions",
      contractors: "Contractors",
      gisIntel: "GIS Intelligence",
      aiInsights: "AI Insights",
      alertsEscalation: "Alerts & Escalation",
      reports: "Reports Center",
      auditTrail: "Audit Trail",
      docOcr: "Document OCR",
      settings: "Settings",
      minesMonitored: "Mines Monitored",
      overallCompliance: "Overall Compliance",
      highRiskMines: "High-Risk Mines",
      openViolations: "Open Violations",
      overdueCorrective: "Overdue Actions",
      inspectionsMonth: "Inspections This Month",
      criticalAlerts: "Critical Alerts",
      activeContractors: "Active Contractors"
    },
    hi: {
      appName: "माइनगोव 360",
      tagline: "सुरक्षित और स्मार्ट खदानों के लिए बुद्धिमतापूर्ण शासन",
      commandCenter: "कमांड सेंटर",
      mineNetwork: "खदान नेटवर्क",
      compliance: "संवैधानिक अनुपालन",
      inspections: "खदान निरीक्षण",
      correctiveActions: "सुधारात्मक कार्रवाइयां",
      contractors: "ठेकेदार प्रबंधन",
      gisIntel: "जीआईएस इंटेलिजेंस",
      aiInsights: "एआई अंतर्दृष्टि",
      alertsEscalation: "अलर्ट और एस्केलेशन",
      reports: "रिपोर्ट केंद्र",
      auditTrail: "डिजिटल ऑडिट ट्रेल",
      docOcr: "दस्तावेज़ ओसीआर",
      settings: "सेटिंग्स",
      minesMonitored: "निगरानी की गई खदानें",
      overallCompliance: "कुल अनुपालन दर",
      highRiskMines: "उच्च-जोखिम खदानें",
      openViolations: "खुले उल्लंघन",
      overdueCorrective: "अतिदेय कार्रवाइयां",
      inspectionsMonth: "इस माह के निरीक्षण",
      criticalAlerts: "गंभीर अलर्ट",
      activeContractors: "सक्रिय ठेकेदार"
    },
    kn: {
      appName: "ಮೈನ್‌ಗೌ 360",
      tagline: "ಸುರಕ್ಷಿತ, ಚುರುಕಾದ ಗಣಿಗಳಿಗಾಗಿ ಬುದ್ಧಿವಂತ ಆಡಳಿತ",
      commandCenter: "ಕಮಾಂಡ್ ಸೆಂಟರ್",
      mineNetwork: "ಗಣಿ ಜಾಲ",
      compliance: "ಶಾಸನಬದ್ಧ ಅನುಸರಣೆ",
      inspections: "ಗಣಿ ಪರಿಶೀಲನೆಗಳು",
      correctiveActions: "ತಿದ್ದುಪಡಿ ಕ್ರಮಗಳು",
      contractors: "ಗುತ್ತಿಗೆದಾರರ ನಿರ್ವಹಣೆ",
      gisIntel: "ಜಿಐಎಸ್ ಗುಪ್ತಚರ",
      aiInsights: "ಎಐ ಒಳನೋಟಗಳು",
      alertsEscalation: "ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಎಸ್ಕೆಲೇಶನ್",
      reports: "ವರದಿ ಕೇಂದ್ರ",
      auditTrail: "ಡಿಜಿಟಲ್ ಆಡಿಟ್ ಟ್ರಯಲ್",
      docOcr: "ದಾಖಲೆ ಓಸಿಆರ್",
      settings: "ಸಂಯೋಜನೆಗಳು",
      minesMonitored: "ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಲಾದ ಗಣಿಗಳು",
      overallCompliance: "ಒಟ್ಟಾರೆ ಅನುಸರಣೆ",
      highRiskMines: "ಹೆಚ್ಚಿನ ಅಪಾಯದ ಗಣಿಗಳು",
      openViolations: "ಮುಕ್ತ ಉಲ್ಲಂಘನೆಗಳು",
      overdueCorrective: "ಬಾಕಿ ಉಳಿದ ಕ್ರಮಗಳು",
      inspectionsMonth: "ಈ ತಿಂಗಳ ತಪಾಸಣೆಗಳು",
      criticalAlerts: "ನಿರ್ಣಾಯಕ ಎಚ್ಚರಿಕೆಗಳು",
      activeContractors: "ಸಕ್ರಿಯ ಗುತ್ತಿಗೆದಾರರು"
    }
  }
};

// Initialize full network of 42 mines on load
MINEGOV_DATA.generateFullMineNetwork();
