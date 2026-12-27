/* scan-to-meta draft */
const SAPFE_META_DRAFT = [
  {
    "id": "plant",
    "module": "qm",
    "element": "os",
    "name": "Plant",
    "desc": "Physical location where quality inspections are planned and executed.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OX10"
    ],
    "table": [
      "T001W"
    ],
    "cfg": [
      {
        "tcode": "OX10",
        "desc": "Define Plant",
        "path": "Enterprise Structure → Definition → Logistics - General → Define, Copy, Delete, Check Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "inspection-planning-plant",
    "module": "qm",
    "element": "os",
    "name": "Inspection Planning Plant",
    "desc": "Plant responsible for creating inspection plans and quality master data.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QS41"
    ],
    "table": [
      "T001W"
    ],
    "cfg": [
      {
        "tcode": "QS41",
        "desc": "Define Inspection Planning Plant",
        "path": "Quality Management → Quality Planning → Basic Data → Inspection Planning Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "inspection-plan",
    "module": "qm",
    "element": "md",
    "name": "Inspection Plan",
    "desc": "Defines the sequence of operations and characteristics for inspecting a material.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QS21"
    ],
    "table": [
      "PLKO",
      "PLPO",
      "PLMZ"
    ],
    "cfg": [
      {
        "tcode": "QS21",
        "desc": "Maintain Inspection Plan",
        "path": "Quality Management → Quality Planning → Inspection Planning → Inspection Plan → Maintain"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_PLAN_BADI",
        "desc": "BADI for Inspection Plan Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "material-specification",
    "module": "qm",
    "element": "md",
    "name": "Material Specification",
    "desc": "Defines quality requirements for a material, independent of production process.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QS51"
    ],
    "table": [
      "QMAT"
    ],
    "cfg": [
      {
        "tcode": "QS51",
        "desc": "Maintain Material Specification",
        "path": "Quality Management → Quality Planning → Basic Data → Material Specification → Maintain"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "master-inspection-characteristic",
    "module": "qm",
    "element": "md",
    "name": "Master Inspection Characteristic",
    "desc": "Reusable template for inspection characteristics, containing methods and catalog assignments.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QS31"
    ],
    "table": [
      "QPMK"
    ],
    "cfg": [
      {
        "tcode": "QS31",
        "desc": "Maintain MIC",
        "path": "Quality Management → Quality Planning → Basic Data → Master Inspection Characteristic → Maintain"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_CHARACTERISTIC_BADI",
        "desc": "BADI for Inspection Characteristic"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "catalog",
    "module": "qm",
    "element": "md",
    "name": "Catalog",
    "desc": "A collection of codes used for evaluating inspection results (e.g., accept/reject codes).",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QS11"
    ],
    "table": [
      "QPCT"
    ],
    "cfg": [
      {
        "tcode": "QS11",
        "desc": "Maintain Catalog",
        "path": "Quality Management → Quality Planning → Basic Data → Catalog → Maintain"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "sampling-procedure",
    "module": "qm",
    "element": "md",
    "name": "Sampling Procedure",
    "desc": "Defines the rules for determining sample size based on lot size and inspection level.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QDV1"
    ],
    "table": [
      "QSAP"
    ],
    "cfg": [
      {
        "tcode": "QDV1",
        "desc": "Maintain Sampling Procedure",
        "path": "Quality Management → Quality Planning → Basic Data → Sampling Procedure → Maintain"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "quality-info-record",
    "module": "qm",
    "element": "md",
    "name": "Quality Info Record",
    "desc": "Records long-term inspection results and quality agreements with a vendor for a material.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QI01"
    ],
    "table": [
      "QALS"
    ],
    "cfg": [
      {
        "tcode": "QI01",
        "desc": "Create Q-Info Record",
        "path": "Quality Management → Quality Notifications → Quality Info Record → Create"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_NOTIFICATION_BADI",
        "desc": "BADI for Quality Notification (also used for QIR)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "inspection-method",
    "module": "qm",
    "element": "md",
    "name": "Inspection Method",
    "desc": "Describes the procedure, tools, and conditions for performing an inspection.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QS61"
    ],
    "table": [
      "QAMB"
    ],
    "cfg": [
      {
        "tcode": "QS61",
        "desc": "Maintain Inspection Method",
        "path": "Quality Management → Quality Planning → Basic Data → Inspection Method → Maintain"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "inspection-lot",
    "module": "qm",
    "element": "td",
    "name": "Inspection Lot",
    "desc": "A document representing a quantity of material to be inspected, created automatically or manually.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QA03"
    ],
    "table": [
      "QALS"
    ],
    "cfg": [
      {
        "tcode": "QA03",
        "desc": "Display Inspection Lot",
        "path": "Quality Management → Quality Inspection → Inspection Lot → Display"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_LOT_BADI",
        "desc": "BADI for Inspection Lot Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "quality-notification",
    "module": "qm",
    "element": "td",
    "name": "Quality Notification",
    "desc": "A document used to record, process, and track internal or external quality issues.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QM03"
    ],
    "table": [
      "QMEL",
      "QMUR"
    ],
    "cfg": [
      {
        "tcode": "QM03",
        "desc": "Display Quality Notification",
        "path": "Quality Management → Quality Notifications → Notification → Display"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_NOTIFICATION_BADI",
        "desc": "BADI for Quality Notification Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "usage-decision",
    "module": "qm",
    "element": "td",
    "name": "Usage Decision",
    "desc": "The final decision (accept, reject, rework) made on an inspection lot, triggering follow-up actions.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QA11"
    ],
    "table": [
      "QAVE"
    ],
    "cfg": [
      {
        "tcode": "QA11",
        "desc": "Record Usage Decision",
        "path": "Quality Management → Quality Inspection → Results → Usage Decision → Record"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_USAGEDECISION_BADI",
        "desc": "BADI for Usage Decision"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "results-recording",
    "module": "qm",
    "element": "td",
    "name": "Results Recording",
    "desc": "Document for recording the measured values or codes for inspection characteristics.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QA32"
    ],
    "table": [
      "QASE"
    ],
    "cfg": [
      {
        "tcode": "QA32",
        "desc": "Record Results",
        "path": "Quality Management → Quality Inspection → Results → Record Results"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_RESULTS_RECORDING_BADI",
        "desc": "BADI for Results Recording"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "stock-postings",
    "module": "qm",
    "element": "td",
    "name": "Stock Postings",
    "desc": "Goods movements triggered by quality decisions, such as transfer to quality stock or scrap.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MB1A"
    ],
    "table": [
      "MATDOC"
    ],
    "cfg": [
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_MIGO_BADI",
        "desc": "BADI for MIGO GR (used for quality stock movements)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "incoming-inspection",
    "module": "qm",
    "element": "bp",
    "name": "Incoming Inspection",
    "desc": "Process for inspecting materials received from vendors.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "2",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIGO",
      "QA11"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "QS41",
        "desc": "Define Inspection Planning Plant",
        "path": "Quality Management → Quality Planning → Basic Data → Inspection Planning Plant"
      },
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_LOT_BADI",
        "desc": "BADI for Inspection Lot Creation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "create-inspection-lot",
    "module": "qm",
    "element": "bp",
    "name": "Create Inspection Lot",
    "desc": "Sub-step to generate an inspection lot for a goods receipt.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "3",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "QALS"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_LOT_CREATE",
        "desc": "BADI for Inspection Lot Creation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "record-inspection-results",
    "module": "qm",
    "element": "bp",
    "name": "Record Inspection Results",
    "desc": "Sub-step to enter measurement data or codes for the inspection characteristics.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "3",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QA32"
    ],
    "table": [
      "QASE"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_RESULTS_RECORDING_BADI",
        "desc": "BADI for Results Recording"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "make-usage-decision",
    "module": "qm",
    "element": "bp",
    "name": "Make Usage Decision",
    "desc": "Sub-step to decide the disposition of the inspected material.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "3",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QA11"
    ],
    "table": [
      "QAVE"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_USAGEDECISION_BADI",
        "desc": "BADI for Usage Decision"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "in-process-inspection",
    "module": "qm",
    "element": "bp",
    "name": "In-Process Inspection",
    "desc": "Process for inspecting materials during production at defined control points.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "2",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CO11N",
      "QA32"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "QS21",
        "desc": "Maintain Inspection Plan",
        "path": "Quality Management → Quality Planning → Inspection Planning → Inspection Plan → Maintain"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "PPCO_ORDER_BADI",
        "desc": "BADI for Production Order (triggers inspection lot)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "final-inspection",
    "module": "qm",
    "element": "bp",
    "name": "Final Inspection",
    "desc": "Process for inspecting finished products before they are put into stock.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "2",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CO15",
      "QA11"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "QS21",
        "desc": "Maintain Inspection Plan",
        "path": "Quality Management → Quality Planning → Inspection Planning → Inspection Plan → Maintain"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "PPCO_ORDER_BADI",
        "desc": "BADI for Production Order Confirmation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "quality-notification-processing",
    "module": "qm",
    "element": "bp",
    "name": "Quality Notification Processing",
    "desc": "Process for managing quality issues from creation to completion.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "2",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QM01",
      "QM02"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "QS01",
        "desc": "Define Notification Types",
        "path": "Quality Management → Quality Notifications → Notification → Define Notification Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_NOTIFICATION_BADI",
        "desc": "BADI for Quality Notification Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "create-notification",
    "module": "qm",
    "element": "bp",
    "name": "Create Notification",
    "desc": "Sub-step to initiate a quality notification.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "3",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QM01"
    ],
    "table": [
      "QMEL"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_NOTIFICATION_CREATE",
        "desc": "BADI for Notification Creation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "process-notification",
    "module": "qm",
    "element": "bp",
    "name": "Process Notification",
    "desc": "Sub-step to analyze, assign tasks, and follow up on a notification.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "3",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QM02"
    ],
    "table": [
      "QMEL",
      "QMUR"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE19",
        "name": "QA_NOTIFICATION_PROCESS",
        "desc": "BADI for Notification Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "defect-recording",
    "module": "qm",
    "element": "bp",
    "name": "Defect Recording",
    "desc": "Sub-step to record defects found during inspection within a notification.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "4",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "QM02"
    ],
    "table": [
      "QMUR"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "inspection-lot-list",
    "module": "qm",
    "element": "ra",
    "name": "Inspection Lot List",
    "desc": "Overview of inspection lots with status, material, and decision information.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "QA33"
    ],
    "table": [
      "QALS"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "quality-notification-list",
    "module": "qm",
    "element": "ra",
    "name": "Quality Notification List",
    "desc": "Overview of quality notifications with status, priority, and assignment.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "QM34"
    ],
    "table": [
      "QMEL"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "quality-levels-analysis",
    "module": "qm",
    "element": "ra",
    "name": "Quality Levels Analysis",
    "desc": "Evaluates inspection results over time to calculate quality scores (e.g., Q-levels).",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "S_ALR_87013501"
    ],
    "table": [
      "QAVE",
      "QAMB"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "vendor-evaluation-report",
    "module": "qm",
    "element": "ra",
    "name": "Vendor Evaluation Report",
    "desc": "Analyzes vendor performance based on quality notifications and inspection results.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "S_ALR_87013511"
    ],
    "table": [
      "QMEL",
      "LFA1"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "inspection-plan-report",
    "module": "qm",
    "element": "ra",
    "name": "Inspection Plan Report",
    "desc": "Lists inspection plans and their assigned characteristics and operations.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "QS27"
    ],
    "table": [
      "PLKO",
      "PLMZ"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  },
  {
    "id": "results-analysis",
    "module": "qm",
    "element": "ra",
    "name": "Results Analysis",
    "desc": "Detailed analysis of recorded inspection results for statistical evaluation.",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "QA73"
    ],
    "table": [
      "QASE"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": ""
  }
];
