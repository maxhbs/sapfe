/* ===== data/sapfe-meta.js ===== */
// SAPfe Meta table (single source of truth). Schema v3, 389 entries, NEW array-format
// (cfg/enh/tcode/table as arrays per Data Agent restructure). Replaced 2026-08-11 with
// sampleBase.json for testing the new data structure.
const SAPFE_META = [
  {
    "id": "repost-line-items",
    "module": "co",
    "element": "bp",
    "name": "Repost Line Items",
    "desc": "Repost actual line items between CO objects",
    "longDesc": "Changes the cost assignment of posted line items (e.g., change cost center or order)",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Actual Posting",
    "tcode": [
      "KB11N"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "OKB5",
        "desc": "Define Transaction Variants for Reposting",
        "path": "Controlling → General Settings → User Settings → Define Document Types for Manual Entry"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "SAPLKMA1",
        "desc": "CO document reprocessing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a3f7c91e-5d8b-4a2c-b6f1-9e7d3c8a4b2f"
  },
  {
    "id": "allocation",
    "module": "co",
    "element": "bp",
    "name": "Allocation",
    "desc": "Cost allocation between CO objects",
    "longDesc": "Includes assessment and distribution methods for period-end cost allocation",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Period-End Closing",
    "tcode": [
      "KSU5",
      "KSW5"
    ],
    "table": [
      "COBK",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "KSU1",
        "desc": "Define Assessment Cycles",
        "path": "Controlling → Cost Center Accounting → Period-End Closing → Assessment → Define Assessment Cycles"
      },
      {
        "tcode": "KSU5",
        "desc": "Execute Assessment",
        "path": "Controlling → Cost Center Accounting → Period-End Closing → Assessment → Execute Assessment"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b8d2e4f1-7a9c-4d3f-b5e6-2c8a1f4e7d9b"
  },
  {
    "id": "cost-center-planning",
    "module": "co",
    "element": "bp",
    "name": "Cost Center Planning",
    "desc": "Manual and activity-based cost planning for cost centers",
    "longDesc": "Plans costs by cost element or activity type",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "KP06"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKP7",
        "desc": "Define Planning Layout",
        "path": "Controlling → Cost Center Accounting → Planning → Define Planning Layouts"
      },
      {
        "tcode": "KP26",
        "desc": "Plan Activity Type Price",
        "path": "Controlling → Cost Center Accounting → Planning → Activity-Related Planning → Plan Activity Prices"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "Cost planning enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c7e3f5a2-4b9d-4e8f-a1c6-3d9b2e7f5a8c"
  },
  {
    "id": "activity-price-calculation",
    "module": "co",
    "element": "bp",
    "name": "Activity Price Calculation",
    "desc": "Calculate plan and actual activity rates",
    "longDesc": "Calculates activity price based on planned costs and planned activity",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "KSII"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKQ3",
        "desc": "Define Price Calculation Parameters",
        "path": "Controlling → Activity-Based Costing → Planning → Define Price Calculation Parameters"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CK11N_USEREXIT",
        "desc": "Activity price calculation enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d1f6e8b3-5c7a-4f2e-b8d4-9a1c3e5f7b2d"
  },
  {
    "id": "manual-cost-posting",
    "module": "co",
    "element": "bp",
    "name": "Manual Cost Posting",
    "desc": "Manual cost postings to cost centers and orders",
    "longDesc": "Allows manual reclassification of costs between CO objects",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Actual Posting",
    "tcode": [
      "KB11N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKB9",
        "desc": "Define Default Values for Manual Entry",
        "path": "Controlling → Cost Center Accounting → Planning → Define Default Values for Manual Planning"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "Cost center report substitution"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e2a7c9d4-6d8b-4a3f-b9e5-1c2f4e6a8d3c"
  },
  {
    "id": "cost-reposting",
    "module": "co",
    "element": "bp",
    "name": "Cost Reposting",
    "desc": "Repost line items between same cost object type",
    "longDesc": "Reposts between cost centers or internal orders",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Actual Posting",
    "tcode": [
      "KB11N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKB5",
        "desc": "Define Transaction Variants for Reposting",
        "path": "Controlling → General Settings → User Settings → Define Document Types for Manual Entry"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "SAPLKMA1",
        "desc": "CO document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f3b8d5e6-7e9c-4b2f-a6d1-2c3f5e7a8b4d"
  },
  {
    "id": "overhead-calculation",
    "module": "co",
    "element": "bp",
    "name": "Overhead Calculation",
    "desc": "Indirect overhead allocation via costing sheet",
    "longDesc": "Calculates indirect costs on material/labor costs using costing sheet",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Period-End Closing",
    "tcode": [
      "KGI1"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKZ2",
        "desc": "Define Costing Sheet",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Overhead → Costing Sheet"
      },
      {
        "tcode": "OKZ3",
        "desc": "Define Overhead Rate Groups",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Overhead → Define Overhead Rate Groups"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4c9e7f2-8f5d-4c3a-b7e2-1d3f6e8a9b5c"
  },
  {
    "id": "settlement",
    "module": "co",
    "element": "bp",
    "name": "Settlement",
    "desc": "Settle costs from CO objects to receivers (FI assets, cost centers, CO-PA)",
    "longDesc": "Settles costs from orders/projects to FI assets, cost centers, or CO-PA",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Period-End Closing",
    "tcode": [
      "KO88",
      "CO88"
    ],
    "table": [
      "COBK",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "OKO6",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Profiles"
      },
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Rules",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Rules"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5d1e8a3-9e6d-4b4a-c8f3-2e4f7a9b6c3d"
  },
  {
    "id": "wip-calculation",
    "module": "co",
    "element": "bp",
    "name": "WIP Calculation",
    "desc": "Work-in-process valuation for unfinished orders",
    "longDesc": "Calculates capitalized costs for unfinished orders using results analysis key",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Period-End Closing",
    "tcode": [
      "KKAX",
      "KKAO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKOM",
        "desc": "Define Results Analysis Keys",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Results Analysis → Define Results Analysis Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6e2f9b4-0f7e-4c5b-d9a4-3f5a8b0c7d4e"
  },
  {
    "id": "variance-calculation",
    "module": "co",
    "element": "bp",
    "name": "Variance Calculation",
    "desc": "Price/quantity variance analysis for production orders",
    "longDesc": "Compares target cost with actual cost; calculates price, quantity, lot size variances",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Period-End Closing",
    "tcode": [
      "KKS2",
      "KKP1",
      "KKP2"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKP1",
        "desc": "Define Variance Categories",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Variance → Define Variance Categories"
      },
      {
        "tcode": "OKP2",
        "desc": "Define Variance Calculation Keys",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Variance → Define Variance Calculation Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7f3a0c5-1g8f-4d6c-e0b5-4g6b9c1d8e5f"
  },
  {
    "id": "assessment",
    "module": "co",
    "element": "bp",
    "name": "Assessment",
    "desc": "Sender-based cost allocation using statistical key figures",
    "longDesc": "Distributes sender costs to receivers based on fixed percentages or statistical measures",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "2",
    "parentID": "allocation",
    "grouping": "Period-End Closing",
    "tcode": [
      "KSU5"
    ],
    "table": [
      "COSP",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "KSU1",
        "desc": "Define Assessment Cycles",
        "path": "Controlling → Cost Center Accounting → Period-End Closing → Assessment → Define Assessment Cycles"
      },
      {
        "tcode": "KSU2",
        "desc": "Create Assessment Cycle",
        "path": "Controlling → Cost Center Accounting → Period-End Closing → Assessment → Create Assessment Cycle"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "Assessment cycle enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e8f4b1d6-2h9g-4e7d-f1c6-5h7c0d2e9f6g"
  },
  {
    "id": "distribution",
    "module": "co",
    "element": "bp",
    "name": "Distribution",
    "desc": "Receiver-based cost allocation",
    "longDesc": "Distributes costs to receiver cost centers based on receiver's own statistical key figures",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "2",
    "parentID": "allocation",
    "grouping": "Period-End Closing",
    "tcode": [
      "KB16N"
    ],
    "table": [
      "COSP",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "KB11",
        "desc": "Define Distribution Cycles",
        "path": "Controlling → Cost Center Accounting → Period-End Closing → Distribution → Define Distribution Cycles"
      },
      {
        "tcode": "KB16N",
        "desc": "Execute Distribution",
        "path": "Controlling → Cost Center Accounting → Period-End Closing → Distribution → Execute Distribution"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "Distribution cycle enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f9g5c2e7-3i0h-4f8g-a2d7-6i8d1e3f0g7h"
  },
  {
    "id": "product-costing",
    "module": "co",
    "element": "bp",
    "name": "Product Costing",
    "desc": "Standard cost estimation for materials",
    "longDesc": "Covers product cost planning, price updates, and costing runs for material cost estimates",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Costing",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OKKN",
        "desc": "Define Costing Variant",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Costing Variants"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0h6d3f8-4j1i-4g9h-b3e8-7j9e2f4g1h8i"
  },
  {
    "id": "product-cost-planning",
    "module": "co",
    "element": "bp",
    "name": "Product Cost Planning",
    "desc": "Create standard cost estimate for materials",
    "longDesc": "Material cost estimate with quantity structure (BOM + routing) or without quantity structure",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "2",
    "parentID": "product-costing",
    "grouping": "Costing",
    "tcode": [
      "CK11N"
    ],
    "table": [
      "KEKO",
      "KEPH"
    ],
    "cfg": [
      {
        "tcode": "OKKN",
        "desc": "Define Costing Variant",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Costing Variants"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1i7e4g9-5k2j-4h0i-c4f9-8k0f3g5h2i9j"
  },
  {
    "id": "price-update",
    "module": "co",
    "element": "bp",
    "name": "Price Update",
    "desc": "Release standard cost estimate to material master",
    "longDesc": "Marks cost estimate for release and updates standard price in material master",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "2",
    "parentID": "product-costing",
    "grouping": "Costing",
    "tcode": [
      "CK24"
    ],
    "table": [
      "KEKO"
    ],
    "cfg": [
      {
        "tcode": "CK24",
        "desc": "Price Update",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Price Update"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2j8f5h0-6l3k-4i1j-d5g0-9l1g4h6i3j0k"
  },
  {
    "id": "costing-run-management",
    "module": "co",
    "element": "bp",
    "name": "Costing Run Management",
    "desc": "Mass costing run for multiple materials",
    "longDesc": "Execute, analyze and release cost estimates across plants and materials in a single run",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "2",
    "parentID": "product-costing",
    "grouping": "Costing",
    "tcode": [
      "CK40N"
    ],
    "table": [
      "KEKO",
      "KEPH"
    ],
    "cfg": [
      {
        "tcode": "CK40N",
        "desc": "Costing Run",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Costing Run → Costing Run"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3k9g6i1-7m4l-4j2k-e6h1-0m2h5i7j4k1l"
  },
  {
    "id": "material-ledger-bp",
    "module": "co",
    "element": "bp",
    "name": "Material Ledger",
    "desc": "Actual costing and material price determination",
    "longDesc": "Material Ledger enables actual costing with multiple currencies and price determination. Period-end closing calculates actual prices based on accumulated variances",
    "subModule": "CO-PC-ACT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Period-End Closing",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OMX1",
        "desc": "Activate Material Ledger",
        "path": "Materials Management → Valuation → Material Price Determination → Activate Material Ledger"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4l0h7j2-8n5m-4k3l-f7i2-1n3i6j8k5l2m"
  },
  {
    "id": "actual-costing-preparation",
    "module": "co",
    "element": "bp",
    "name": "Actual Costing Preparation",
    "desc": "Preparation steps for actual costing run",
    "longDesc": "Ensure all material movements and settlements are posted before running actual costing",
    "subModule": "CO-PC-ACT",
    "refModule": "",
    "level": "2",
    "parentID": "material-ledger-bp",
    "grouping": "Period-End Closing",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5m1i8k3-9o6n-4l4m-g8j3-2o4j7k9l6m3n"
  },
  {
    "id": "ml-period-end-closing",
    "module": "co",
    "element": "bp",
    "name": "Period End Closing",
    "desc": "Material Ledger period-end closing and actual costing",
    "longDesc": "CKMLCP runs the actual costing process: settlement, WIP, variance, and price determination",
    "subModule": "CO-PC-ACT",
    "refModule": "",
    "level": "2",
    "parentID": "material-ledger-bp",
    "grouping": "Period-End Closing",
    "tcode": [
      "CKMLCP"
    ],
    "table": [
      "MLHD",
      "MLIT"
    ],
    "cfg": [
      {
        "tcode": "CKMLCP",
        "desc": "Actual Costing Run",
        "path": "Controlling → Product Cost Controlling → Actual Costing → Material Ledger → Closing → Actual Costing Run"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "CKMLCP_BADI",
        "desc": "BADI for CKMLCP processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6n2j9l4-0p7o-4m5n-h9k4-3p5k8l0m7n4o"
  },
  {
    "id": "profitability-analysis-copa",
    "module": "co",
    "element": "bp",
    "name": "Profitability Analysis CO-PA",
    "desc": "Market segment profitability analysis",
    "longDesc": "Analyzes profitability by product, customer, and other characteristics using value fields and characteristics",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Profitability",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "KEP0",
        "desc": "Define Operating Concern",
        "path": "Controlling → Profitability Analysis → Structure → Define Operating Concern"
      },
      {
        "tcode": "KEA0",
        "desc": "Define Characteristics/Value Fields",
        "path": "Controlling → Profitability Analysis → Structure → Maintain Characteristics/Value Fields"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7o3k0m5-1q8p-4n6o-i0l5-4q6l9m1n8o5p"
  },
  {
    "id": "actual-valuation",
    "module": "co",
    "element": "bp",
    "name": "Actual Valuation",
    "desc": "Actual valuation of profitability data",
    "longDesc": "Periodic valuation of CO-PA profitability segments using valuation strategy",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "2",
    "parentID": "profitability-analysis-copa",
    "grouping": "Profitability",
    "tcode": [
      "KE27"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8p4l1n6-2r9q-4o7p-j1m6-5r7m0n2o9p6q"
  },
  {
    "id": "top-down-distribution",
    "module": "co",
    "element": "bp",
    "name": "Top-Down Distribution",
    "desc": "Distribute aggregated values to detailed profitability segments",
    "longDesc": "Top-down distribution splits higher-level profitability data to lower-level segments based on reference data",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "2",
    "parentID": "profitability-analysis-copa",
    "grouping": "Profitability",
    "tcode": [
      "KE28"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9q5m2o7-3s0r-4p8q-k2n7-6s8n1p3q0r7s"
  },
  {
    "id": "cost-element",
    "module": "co",
    "element": "md",
    "name": "Cost Element",
    "desc": "Classification of costs in CO",
    "longDesc": "Primary cost elements (category 01) are linked to FI G/L accounts. Secondary cost elements (categories 21-43) used for internal CO allocations",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KA01"
    ],
    "table": [
      "CSKA"
    ],
    "cfg": [
      {
        "tcode": "KA06",
        "desc": "Define Cost Element Category",
        "path": "Controlling → Cost Center Accounting → Master Data → Cost Elements → Edit Cost Element Categories"
      },
      {
        "tcode": "OBYE",
        "desc": "Create Cost Elements Automatically",
        "path": "Controlling → General Settings → Cost Element Accounting → Create Cost Elements Automatically"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "CO_ALE_RECONCILIATION",
        "desc": "BADI for reconciliation ledger"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e0r6n3p8-4t1s-4q9r-l3o8-7t9o2p4r1s8t"
  },
  {
    "id": "cost-center",
    "module": "co",
    "element": "md",
    "name": "Cost Center",
    "desc": "Responsibility accounting unit",
    "longDesc": "Defines where costs are incurred. Assigned to standard hierarchy and profit center",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KS01"
    ],
    "table": [
      "CSKS"
    ],
    "cfg": [
      {
        "tcode": "OKA2",
        "desc": "Define Standard Hierarchy",
        "path": "Controlling → Cost Center Accounting → Master Data → Standard Hierarchy → Create Standard Hierarchy"
      },
      {
        "tcode": "OKB9",
        "desc": "Define Default Account Assignment",
        "path": "Controlling → Cost Center Accounting → Planning → Define Default Values for Manual Planning"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "Cost center report substitution"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f1s7o4q9-5u2t-4r0s-m4p9-8u0p3q5s2t9u"
  },
  {
    "id": "internal-order",
    "module": "co",
    "element": "md",
    "name": "Internal Order",
    "desc": "Short-term or project cost collector",
    "longDesc": "Settles to Cost Center, Asset, or G/L account via settlement rule (OKO7). Order type (OPJI) determines settlement profile, planning profile, and costing parameters",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KO01"
    ],
    "table": [
      "AUFK"
    ],
    "cfg": [
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Rules",
        "path": "Controlling → Internal Orders → Period-End Closing → Settlement → Define Settlement Rules"
      },
      {
        "tcode": "OPJI",
        "desc": "Define Order Type",
        "path": "Controlling → Internal Orders → Master Data → Define Order Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2t8p5r0-6v3u-4s1t-n5q0-9v1q4r6s3u0v"
  },
  {
    "id": "profit-center",
    "module": "co",
    "element": "md",
    "name": "Profit Center",
    "desc": "Internal profit responsibility unit",
    "longDesc": "Used for internal segment reporting (EC-PCA). Assigned to controlling area and can be mapped to a G/L account segment",
    "subModule": "EC-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KE51"
    ],
    "table": [
      "CEPC"
    ],
    "cfg": [
      {
        "tcode": "OKKP",
        "desc": "Activate Profit Center Accounting",
        "path": "Controlling → Profit Center Accounting → Basic Settings → Activate Profit Center Accounting"
      },
      {
        "tcode": "OKE5",
        "desc": "Define Profit Center Groups",
        "path": "Controlling → Profit Center Accounting → Master Data → Define Profit Center Groups"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "PCA_BADI",
        "desc": "BADI for profit center processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b3u9q6s1-7w4v-4t2u-o6r1-0w2r5s7t4v1w"
  },
  {
    "id": "activity-type",
    "module": "co",
    "element": "md",
    "name": "Activity Type",
    "desc": "Service volume measure for cost allocation",
    "longDesc": "Linked to Work Center/Resource (CRHD/KAKO) via the work center assignment. Activity consumption is confirmed and priced for cost allocation. Activity price calculated via KSII",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KL01"
    ],
    "table": [
      "CSLA"
    ],
    "cfg": [
      {
        "tcode": "OKQ3",
        "desc": "Define Price Calculation Parameters",
        "path": "Controlling → Activity-Based Costing → Planning → Define Price Calculation Parameters"
      },
      {
        "tcode": "OPH1",
        "desc": "Define Activity Type Categories",
        "path": "Controlling → Cost Center Accounting → Master Data → Activity Types → Define Activity Type Categories"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4v0r7t2-8x5w-4u3v-p7s2-1x3s6t8u5w2x"
  },
  {
    "id": "statistical-key-figure",
    "module": "co",
    "element": "md",
    "name": "Statistical Key Figure",
    "desc": "Non-monetary metric for cost allocation",
    "longDesc": "Used as allocation base in assessment cycles (KSU1) and distribution cycles (KB11). Can be maintained as fixed value or periodically updated from FI/HR data",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KK01"
    ],
    "table": [
      "TKVS"
    ],
    "cfg": [
      {
        "tcode": "KAVB",
        "desc": "Define Statistical Key Figure",
        "path": "Controlling → Cost Center Accounting → Master Data → Statistical Key Figures → Define Statistical Key Figures"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5w1s8u3-9y6x-4v4w-q8t3-2y4t7u9v6x3y"
  },
  {
    "id": "controlling-area",
    "module": "co",
    "element": "os",
    "name": "Controlling Area",
    "desc": "Central CO organizational unit",
    "longDesc": "All CO objects (cost centers, internal orders, profit centers) belong to one controlling area",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OKKP"
    ],
    "table": [
      "TKA01"
    ],
    "cfg": [
      {
        "tcode": "OKKP",
        "desc": "Maintain Controlling Area",
        "path": "Controlling → General Controlling → Organization → Maintain Controlling Area"
      },
      {
        "tcode": "OKKP",
        "desc": "Activate CO Components",
        "path": "Controlling → General Controlling → Organization → Activate Components and Settings"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6x2t9v4-0z7y-4w5x-r9u4-3z5u8v0w7y4z"
  },
  {
    "id": "operating-concern",
    "module": "co",
    "element": "os",
    "name": "Operating Concern",
    "desc": "Top-level for CO-PA profitability analysis",
    "longDesc": "Defines common characteristics (product, customer) and value fields (revenue, cost) used across operating concern",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KEP0"
    ],
    "table": [
      "TKE01"
    ],
    "cfg": [
      {
        "tcode": "KEP0",
        "desc": "Define Operating Concern",
        "path": "Controlling → Profitability Analysis → Structure → Define Operating Concern"
      },
      {
        "tcode": "KEA0",
        "desc": "Define Characteristics/Value Fields",
        "path": "Controlling → Profitability Analysis → Structure → Maintain Characteristics/Value Fields"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7y3u0w5-1a8z-4x6y-s0v5-4a6v9w1x8z5a"
  },
  {
    "id": "9ke9",
    "module": "co",
    "element": "ra",
    "name": "Profit Center Line Items",
    "desc": "Direct postings to profit centers",
    "longDesc": "",
    "subModule": "EC-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "9KE9"
    ],
    "table": [
      "GLPCT"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8z4v1x6-2b9a-4y7z-t1w6-5b7w0y2z9a6b"
  },
  {
    "id": "s_alr_87013127",
    "module": "co",
    "element": "ra",
    "name": "Plan/Actual Comparison",
    "desc": "Cost center plan vs actual comparison report",
    "longDesc": "",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "S_ALR_87013127"
    ],
    "table": [
      "COSP",
      "COEP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9a5w2y7-3c0b-4z8a-u2x7-6c8x1z3a0b7c"
  },
  {
    "id": "kob1",
    "module": "co",
    "element": "ra",
    "name": "Internal Order Line Items",
    "desc": "Display line items for internal orders",
    "longDesc": "",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "KOB1"
    ],
    "table": [
      "COEP",
      "AUFK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0b6x3z8-4d1c-4a0b-v3y8-7d9y2a4b1c8d"
  },
  {
    "id": "ksb5",
    "module": "co",
    "element": "ra",
    "name": "Cost Center Line Items",
    "desc": "Detailed line items for cost centers",
    "longDesc": "",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "KSB5"
    ],
    "table": [
      "COEP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1c7y4a9-5e2d-4b1c-w4z9-8e0z3b5c2d9e"
  },
  {
    "id": "ke24",
    "module": "co",
    "element": "ra",
    "name": "CO-PA Line Items",
    "desc": "Line item detail for profitability analysis",
    "longDesc": "",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "KE24"
    ],
    "table": [
      "CE1YYYY"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2d8z5b0-6f3e-4c2d-x5a0-9f1a4c6d3e0f"
  },
  {
    "id": "s_alr_87013611",
    "module": "co",
    "element": "ra",
    "name": "Cost Center Actual/Plan/Variance",
    "desc": "Cost center period comparison report (cloco)",
    "longDesc": "",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "S_ALR_87013611"
    ],
    "table": [
      "COSS",
      "COSP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3e9a6c1-7g4f-4d3e-y6b1-0g2b5d7e4f1g"
  },
  {
    "id": "kkbc_ord",
    "module": "co",
    "element": "ra",
    "name": "Production Order Cost Analysis",
    "desc": "Actual vs target cost breakdown for production orders",
    "longDesc": "",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "KKBC_ORD"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4f0b7d2-8h5g-4e4f-z7c2-1h3c6e8f5g2h"
  },
  {
    "id": "ke30",
    "module": "co",
    "element": "ra",
    "name": "Profitability Report (CO-PA)",
    "desc": "Tabular report of profitability segments by characteristics/value fields",
    "longDesc": "",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "KE30"
    ],
    "table": [
      "CE1YYYY",
      "CE4YYYY"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5g1c8e3-9i6h-4f5g-a8d3-2i4d7f9g6h3i"
  },
  {
    "id": "ckm3",
    "module": "co",
    "element": "ra",
    "name": "Material Ledger Reconciliation",
    "desc": "Material ledger reconciliation for tracing price variance sources",
    "longDesc": "Displays material price analysis with variance categories (price, exchange rate, input) for actual costing reconciliation",
    "subModule": "CO-PC-ACT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "CKM3"
    ],
    "table": [
      "MLHD",
      "MLIT"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6h2d9f4-0j7i-4g6h-b9e4-3j5e8g0h7i4j"
  },
  {
    "id": "co-document-actual",
    "module": "co",
    "element": "td",
    "name": "CO Document (Actual)",
    "desc": "Records actual posted costs in CO",
    "longDesc": "Triggered by manual postings (KB11N), FI postings, activity confirmations, or goods movements",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KB11N"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "OKB9",
        "desc": "Define Default Settings for Postings",
        "path": "Controlling → Cost Center Accounting → Planning → Define Default Values for Manual Planning"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "CO Document Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d7i3e0g5-1k8j-4h7i-c0f5-4k6f9h1i8j5k"
  },
  {
    "id": "cost-center-line-items",
    "module": "co",
    "element": "td",
    "name": "Cost Center Line Items",
    "desc": "Detailed line items for cost centers",
    "longDesc": "Entry point for cost center analysis. Traceable to FI document or material movement",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KSB5"
    ],
    "table": [
      "COEP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8j4f1h6-2l9k-4i8j-d1g6-5l7g0i2j9k6l"
  },
  {
    "id": "internal-order-line-items",
    "module": "co",
    "element": "td",
    "name": "Internal Order Line Items",
    "desc": "Detailed line items for internal orders",
    "longDesc": "Traceable to original FI document. Used for order cost monitoring",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KOB1"
    ],
    "table": [
      "COEP",
      "AUFK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9k5g2i7-3m0k-4j9i-e2h7-6m8h1j3k0m7n"
  },
  {
    "id": "plan-document",
    "module": "co",
    "element": "td",
    "name": "Plan Document",
    "desc": "Plan cost and revenue documents in CO",
    "longDesc": "Plan documents store planned costs and revenues for cost centers, internal orders, and profit centers",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KP06",
      "KP07"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "OKP7",
        "desc": "Define Planning Layout",
        "path": "Controlling → Cost Center Accounting → Planning → Define Planning Layouts"
      },
      {
        "tcode": "OKP6",
        "desc": "Define Plan Versions",
        "path": "Controlling → General Settings → Plan Versions → Define Plan Versions"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RKA1R000",
        "desc": "Cost planning enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a0l6h3j8-4n1l-4k0j-f3i8-7n9i2k4l1n8o"
  },
  {
    "id": "profit-center-document",
    "module": "co",
    "element": "td",
    "name": "Profit Center Document",
    "desc": "Records postings affecting profit centers",
    "longDesc": "Generated from FI document or direct posting (9KE9). Used for EC-PCA reporting",
    "subModule": "EC-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "9KE9"
    ],
    "table": [
      "CEPC"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "PCA_BADI",
        "desc": "Profit center BADI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b1m7i4k9-5o2m-4l1k-g4j9-8o0j3l5m2o9p"
  },
  {
    "id": "copa-document",
    "module": "co",
    "element": "td",
    "name": "CO-PA Document",
    "desc": "Profitability analysis document",
    "longDesc": "Value fields updated from SD billing (KE24) or other CO postings. Traceable to billing document",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KE24"
    ],
    "table": [
      "CE1YYYY"
    ],
    "cfg": [
      {
        "tcode": "KEI2",
        "desc": "Define PA Transfer Structure",
        "path": "Controlling → Profitability Analysis → Actual Postings → Transfer of FI/CO Data → Define PA Transfer Structure"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2n8j5l0-6p3n-4m2l-h5k0-9p1k4m6n3p0q"
  },
  {
    "id": "settlement-document",
    "module": "co",
    "element": "td",
    "name": "Settlement Document",
    "desc": "Settles actual costs from sender to receiver",
    "longDesc": "Generated by KO88 (individual) or CO88 (collective). Transfers costs from CO object to FI asset, cost center, or G/L account",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KO88",
      "CO88"
    ],
    "table": [
      "COBK",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "OKO6",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Profiles"
      },
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Rules",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Rules"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3o9k6m1-7q4o-4n3m-i6l1-0q2l5n7o4q1r"
  },
  {
    "id": "purchase-price-variance",
    "module": "co-mm",
    "element": "ip",
    "name": "Purchase Price Variance",
    "desc": "Material Ledger captures purchase price differences between actual and standard cost for actual costing",
    "longDesc": "When a material is purchased at actual price different from standard, the variance is posted to price difference accounts (OBYC-PRD). Material Ledger (ML) collects these variances for multi-level actual cost calculation via CKMLCP",
    "subModule": "CO-PC-ACT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "MM Integration",
    "tcode": [
      "CKMLCP"
    ],
    "table": [
      "MLHD",
      "MLIT",
      "KEKO"
    ],
    "cfg": [
      {
        "tcode": "OMX1",
        "desc": "Activate Material Ledger",
        "path": "Materials Management → Inventory Management → Valuation → Activate Material Ledger"
      },
      {
        "tcode": "OKV1",
        "desc": "Define Variance Keys",
        "path": "Controlling → Product Cost Controlling → Actual Costing → Material Ledger → Define Variance Keys"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "CKMLCP_BADI",
        "desc": "BADI for CKMLCP processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4p0l7n2-8r5p-4o4n-j7m2-1r3m6o8p5r2s"
  },
  {
    "id": "mm-valuation",
    "module": "co-mm",
    "element": "ip",
    "name": "Inventory Valuation",
    "desc": "MM material valuation (standard/moving average price) serves as cost basis for CO product costing",
    "longDesc": "Material price from MM Accounting view is used in product cost estimate. Standard price (S) or moving average price (V) determines how material costs flow to CO-PA and production orders",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "MM Integration",
    "tcode": [
      "CK11N",
      "CK74N",
      "MR21"
    ],
    "table": [
      "MARA",
      "MARC",
      "MBEW"
    ],
    "cfg": [
      {
        "tcode": "OMX1",
        "desc": "Maintain Material Price",
        "path": "Materials Management → Valuation → Material Price Determination"
      },
      {
        "tcode": "CK11N",
        "desc": "Define Costing Variant",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Costing Variants"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "CKMLCP_BADI",
        "desc": "BADI for CKMLCP"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f5q1m8o3-9s6q-4p5o-k8n3-2s4n7p9q6s3t"
  },
  {
    "id": "co-pp-costing",
    "module": "co-pp",
    "element": "ip",
    "name": "Standard Costing",
    "desc": "BOM explosion + routing activity rates + overhead = standard cost estimate for finished goods",
    "longDesc": "Costing run (CK11N/CK24) calculates material cost from BOM, labor/overhead from routing, and overhead from costing sheet. Result stored in KEKO/KEPH tables",
    "subModule": "CO-PC-COP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "CK11N",
      "CK24",
      "CK40N"
    ],
    "table": [
      "KEKO",
      "KEPH",
      "STPO",
      "CSLA"
    ],
    "cfg": [
      {
        "tcode": "OKKN",
        "desc": "Define Costing Variant",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Costing Variants"
      },
      {
        "tcode": "OPL8",
        "desc": "Define Costing Sheet",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Overhead → Costing Sheet"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "EXIT_SAPLCK11_001",
        "desc": "Cost Estimate User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6r2n9p4-0t7r-4q6p-l9o4-3t5o8q0r7t4u"
  },
  {
    "id": "co-pp-activities",
    "module": "co-pp",
    "element": "ip",
    "name": "Activity Confirmation",
    "desc": "Production order confirmation posts actual activity costs to order and updates cost center",
    "longDesc": "When production order is confirmed (CO11N), system debits production order for actual activity consumed and credits cost center with secondary cost element",
    "subModule": "CO-PC-UP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "CO11N",
      "CO12"
    ],
    "table": [
      "COEP",
      "COBK",
      "AUFK"
    ],
    "cfg": [
      {
        "tcode": "OPK4",
        "desc": "Define Confirmation Profile",
        "path": "Production → Shop Floor Control → Execution → Define Confirmation Profiles"
      },
      {
        "tcode": "OKB9",
        "desc": "Define Default Activity Price",
        "path": "Controlling → Cost Center Accounting → Planning → Define Default Values for Manual Planning"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for work order update"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b7s3o0q5-1u8s-4r7q-m0p5-4u6p9r1s8u5v"
  },
  {
    "id": "co-pp-overhead",
    "module": "co-pp",
    "element": "ip",
    "name": "Overhead Calculation",
    "desc": "Indirect overhead costs applied to production orders via costing sheet based on base (material/labor)",
    "longDesc": "KGI2 calculates overhead on cost components using costing sheet. Overhead rate groups define percentage or quantity-based surcharges on material or activity cost",
    "subModule": "CO-PC-UP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "KGI2",
      "CO43"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "OKZ2",
        "desc": "Define Costing Sheet",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Overhead → Costing Sheet"
      },
      {
        "tcode": "OKZ3",
        "desc": "Define Overhead Rate Groups",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Overhead → Define Overhead Rate Groups"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8t4p1r6-2v9t-4s8r-n1q6-5v7q0s2t9v6w"
  },
  {
    "id": "co-pp-wip",
    "module": "co-pp",
    "element": "ip",
    "name": "Work-in-Process Calculation",
    "desc": "WIP valuation for unfinished production orders using results analysis method",
    "longDesc": "KKAX calculates WIP for orders not yet fully delivered. Results analysis key determines which target costs to compare against actual. WIP stored in CO secondary cost elements",
    "subModule": "CO-PC-UP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "KKAX",
      "KKAO"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "OKOM",
        "desc": "Define Results Analysis Keys",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Results Analysis → Define Results Analysis Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9u5q2s7-3w0u-4t9s-o2r7-6w8r1s3u0w7x"
  },
  {
    "id": "co-pp-variance",
    "module": "co-pp",
    "element": "ip",
    "name": "Variance Calculation",
    "desc": "Target vs actual cost comparison at production order settlement",
    "longDesc": "KKP2 calculates variances by category: price variance, quantity variance, lot size variance, and remaining input variance. Results stored in VVZ tables until settlement",
    "subModule": "CO-PC-UP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "KKP1",
      "KKP2"
    ],
    "table": [
      "VVZ",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "OKP1",
        "desc": "Define Variance Categories",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Variance → Define Variance Categories"
      },
      {
        "tcode": "OKP2",
        "desc": "Define Variance Calculation Keys",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Variance → Define Variance Calculation Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0v6r3t8-4x1v-4u0t-p3s8-7x9s2t4v1x8y"
  },
  {
    "id": "co-pp-settlement",
    "module": "co-pp",
    "element": "ip",
    "name": "Order Settlement",
    "desc": "Settle completed production order actual costs to inventory (at actual) and variances to P&L",
    "longDesc": "KO88/CO88 settles finished product at actual cost (from ML if active) and variance categories to profit & loss accounts",
    "subModule": "CO-PC-UP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "KO88",
      "CO88"
    ],
    "table": [
      "COBK",
      "COEP",
      "MLHD"
    ],
    "cfg": [
      {
        "tcode": "OKO6",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Profiles"
      },
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Rules",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Rules"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1w7s4u9-5y2w-4v1u-q4t9-8y0t3u5w2y9z"
  },
  {
    "id": "co-pa-from-sd",
    "module": "co-sd",
    "element": "ip",
    "name": "CO-PA Update from SD",
    "desc": "SD billing document updates CO-PA profitability segments with revenue, cost, and discount values",
    "longDesc": "During billing (VF01), condition types map to CO-PA value fields via transfer structure (KEI2). Revenue, COGS, and discounts flow to profitability segment",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "SD Integration",
    "tcode": [
      "VF01",
      "KEI2"
    ],
    "table": [
      "CE1YYYY",
      "CE4YYYY",
      "KONV"
    ],
    "cfg": [
      {
        "tcode": "KEI2",
        "desc": "Define PA Transfer Structure",
        "path": "Controlling → Profitability Analysis → Actual Postings → Transfer of FI/CO Data → Define PA Transfer Structure"
      },
      {
        "tcode": "KE4I",
        "desc": "Assign Value Fields to Condition Types",
        "path": "Controlling → Profitability Analysis → Actual Postings → Transfer of SD Data → Assign Value Fields to Condition Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2x8t5v0-6z3x-4w2v-r5u0-9z1u4v6x3z0a"
  },
  {
    "id": "customer",
    "module": "fi",
    "element": "md",
    "name": "Customer",
    "desc": "Data for accounts receivable",
    "longDesc": "Assigned to Credit Control Area (OB45) for credit limit management. Sales area data links to SD for pricing and shipping. General data in BP/BUT000, company code data for AR",
    "subModule": "FI-AR",
    "refModule": "sd",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "BP"
    ],
    "table": [
      "BUT000"
    ],
    "cfg": [
      {
        "tcode": "BP",
        "desc": "Create Business Partner",
        "path": "Cross-Application Components → SAP Business Partner → Business Partner → Create Business Partner"
      },
      {
        "tcode": "OB45",
        "desc": "Define Credit Control Area",
        "path": "Financial Accounting → Accounts Receivable → Credit Management → Credit Control Area → Define Credit Control Area"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3y9u6w1-7a4y-4x3w-s6v1-0a2v5w7y4a1b"
  },
  {
    "id": "gl-account",
    "module": "fi",
    "element": "md",
    "name": "G/L Account",
    "desc": "Primary record-keeping of financial transactions",
    "longDesc": "Chart of accounts area defines number, name, and control data. Company code area contains currency, tax, and reconciliation account. GL accounts of category P&L are assigned to Functional Area for cost of sales accounting",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "FS00"
    ],
    "table": [
      "SKB1",
      "SKAT"
    ],
    "cfg": [
      {
        "tcode": "FS00",
        "desc": "Create G/L Account",
        "path": "Financial Accounting → General Ledger → Master Records → G/L Accounts → Individual Processing → Centrally"
      },
      {
        "tcode": "OB53",
        "desc": "Define Retained Earnings Account",
        "path": "Financial Accounting → General Ledger → Master Records → G/L Accounts → Define Retained Earnings Account"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4z0v7x2-8b5z-4y4x-t7w2-1b3w6x8z5b2c"
  },
  {
    "id": "vendor",
    "module": "fi",
    "element": "md",
    "name": "Vendor",
    "desc": "Data for accounts payable",
    "longDesc": "Contains general data, company code data (accounting, payment terms), and purchasing data (for MM integration)",
    "subModule": "FI-AP",
    "refModule": "mm",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "BP"
    ],
    "table": [
      "LFA1"
    ],
    "cfg": [
      {
        "tcode": "BP",
        "desc": "Create Business Partner",
        "path": "Cross-Application Components → SAP Business Partner → Business Partner → Create Business Partner"
      },
      {
        "tcode": "OME4",
        "desc": "Define Vendor Account Groups",
        "path": "Materials Management → Purchasing → Master Data → Vendor Master Data → Define Vendor Account Groups"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "VENDOR_ADD_DATA",
        "desc": "BADI for vendor master enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d5a1w8y3-9c6a-4z5y-u8x3-2c4x7y9a6c3d"
  },
  {
    "id": "bank",
    "module": "fi",
    "element": "md",
    "name": "Bank",
    "desc": "Bank information for payment processing",
    "longDesc": "Bank master data used by payment program (F110) for outgoing payments. Bank key determines house bank account in payment method configuration",
    "subModule": "FI-BL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "FI01"
    ],
    "table": [
      "BNKA"
    ],
    "cfg": [
      {
        "tcode": "FI01",
        "desc": "Create Bank",
        "path": "Financial Accounting → Bank Accounting → Bank Master Data → Create Bank"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6b2x9z4-0d7b-4a6z-v9y4-3d5y8z0b7d4e"
  },
  {
    "id": "asset",
    "module": "fi",
    "element": "md",
    "name": "Asset",
    "desc": "Fixed asset data for depreciation",
    "longDesc": "Assigned to Asset Class (OADB) which controls depreciation areas, default useful life, and APC capitalization values. Linked to Company Code for depreciation posting via depreciation area",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AS01"
    ],
    "table": [
      "ANLA"
    ],
    "cfg": [
      {
        "tcode": "AS01",
        "desc": "Create Asset",
        "path": "Financial Accounting → Asset Accounting → Master Data → Create Asset"
      },
      {
        "tcode": "OADB",
        "desc": "Define Asset Classes",
        "path": "Financial Accounting → Asset Accounting → Organizational Structures → Define Asset Classes"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7c3y0a5-1e8c-4b7a-w0z5-4e6z9a1c8e5f"
  },
  {
    "id": "company-code",
    "module": "fi",
    "element": "os",
    "name": "Company Code",
    "desc": "Legal entity for external financial reporting",
    "longDesc": "Assigned to a Company (optional). Can be assigned to multiple Plants. Linked to Controlling Area via company code assignment",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OX02"
    ],
    "table": [
      "T001"
    ],
    "cfg": [
      {
        "tcode": "OX02",
        "desc": "Define Company Code",
        "path": "Enterprise Structure → Definition → Financial Accounting → Define, Copy, Delete, Check Company Code"
      },
      {
        "tcode": "OBY6",
        "desc": "Define Chart of Accounts",
        "path": "Enterprise Structure → Assignment → Financial Accounting → Assign Company Code to Chart of Accounts"
      },
      {
        "tcode": "OB37",
        "desc": "Assign Fiscal Year Variant",
        "path": "Enterprise Structure → Assignment → Financial Accounting → Assign Company Code to Fiscal Year Variant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8d4z1b6-2f9d-4c8a-x1a6-5f7a0b2d9f6g"
  },
  {
    "id": "chart-of-accounts",
    "module": "fi",
    "element": "os",
    "name": "Chart of Accounts",
    "desc": "Structured list of all G/L accounts",
    "longDesc": "One COA can be assigned to multiple Company Codes. Linked to Controlling Area via the chart of accounts setting in OKKP",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OB13"
    ],
    "table": [
      "T004"
    ],
    "cfg": [
      {
        "tcode": "OB13",
        "desc": "Define Chart of Accounts",
        "path": "Financial Accounting → General Ledger → Master Records → Chart of Accounts → Define Chart of Accounts"
      },
      {
        "tcode": "OBC4",
        "desc": "Define Field Status Variant",
        "path": "Financial Accounting → General Ledger → Master Records → G/L Accounts → Define Field Status Variant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9e5a2c7-3g0e-4d9b-y2b7-6g8b1c3e0g7h"
  },
  {
    "id": "chart-of-depreciation",
    "module": "fi",
    "element": "os",
    "name": "Chart of Depreciation",
    "desc": "Organizational unit for asset accounting",
    "longDesc": "Defines asset valuation methods, depreciation areas, and calculation keys",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OAOB"
    ],
    "table": [
      "T096"
    ],
    "cfg": [
      {
        "tcode": "OAOB",
        "desc": "Define Chart of Depreciation",
        "path": "Financial Accounting → Asset Accounting → Organizational Structures → Copy Reference Chart of Depreciation/Depreciation Areas"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0f6b3d8-4h1f-4e0c-z3c8-7h9c2d4f1h8i"
  },
  {
    "id": "credit-control-area",
    "module": "fi",
    "element": "os",
    "name": "Credit Control Area",
    "desc": "Monitors and controls customer credit limits across company codes",
    "longDesc": "Monitors and controls customer credit limits across company codes",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OB45"
    ],
    "table": [
      "T014"
    ],
    "cfg": [
      {
        "tcode": "OB45",
        "desc": "Define Credit Control Area",
        "path": "Financial Accounting → Accounts Receivable → Credit Management → Credit Control Area → Define Credit Control Area"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1g7c4e9-5i2g-4f1d-a4d9-8i0d3e5g2i9j"
  },
  {
    "id": "segment",
    "module": "fi",
    "element": "os",
    "name": "Segment",
    "desc": "Organizational unit for segment reporting (IFRS 8), replaces Business Area in S/4HANA",
    "longDesc": "In S/4HANA, Segment replaces Business Area for segment reporting per IFRS 8. Can be derived from Profit Center via derivation rule (FAGL_DERIVE_SEGMENT). Mandatory for New G/L document splitting",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OX03"
    ],
    "table": [
      "T8A3"
    ],
    "cfg": [
      {
        "tcode": "OX03",
        "desc": "Define Segments",
        "path": "Financial Accounting → General Ledger → Master Data → Segments → Define Segments"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2h8d5f0-6j3h-4g2e-b5e0-9j1e4f6h3j0k"
  },
  {
    "id": "depreciation-area",
    "module": "fi",
    "element": "os",
    "name": "Depreciation Area",
    "desc": "Organizational structure in Asset Accounting",
    "longDesc": "Each Depreciation Area is assigned to a Chart of Depreciation (via OAOB). Depreciation Areas are assigned to Asset Classes for depreciation calculation",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AFAMA"
    ],
    "table": [
      "T093"
    ],
    "cfg": [
      {
        "tcode": "AFAMA",
        "desc": "Define Depreciation Areas",
        "path": "Financial Accounting → Asset Accounting → Master Data → Depreciation Areas → Define Depreciation Areas"
      },
      {
        "tcode": "OABW",
        "desc": "Define Depreciation Keys",
        "path": "Financial Accounting → Asset Accounting → Valuation → Determine Depreciation Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3i9e6g1-7k4i-4h3f-c6f1-0k2f5g7i4k1l"
  },
  {
    "id": "functional-area",
    "module": "fi",
    "element": "os",
    "name": "Functional Area",
    "desc": "Organizational unit for expense classification by function",
    "longDesc": "Used to classify P&L expenses by function (e.g., Production, Sales, Administration). Activated via Cost of Sales Accounting in company code settings",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OKE5"
    ],
    "table": [
      "TFKBT"
    ],
    "cfg": [
      {
        "tcode": "OKBD",
        "desc": "Define Functional Area",
        "path": "Enterprise Structure → Definition → Financial Accounting → Define Functional Area"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4j0f7h2-8l5j-4i4g-d7g2-1l3g6h8j5l2m"
  },
  {
    "id": "f.01",
    "module": "fi",
    "element": "ra",
    "name": "Financial Statements",
    "desc": "Balance Sheet and Profit & Loss Statement",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "F.01"
    ],
    "table": [
      "SKB1",
      "SKAT"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5k1g8i3-9m6k-4j5h-e8h3-2m4h7i9k6m3n"
  },
  {
    "id": "f.03",
    "module": "fi",
    "element": "ra",
    "name": "Reconciliation",
    "desc": "Display G/L account balances and line items",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "F.03"
    ],
    "table": [
      "SKB1",
      "SKA1"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6l2h9j4-0n7l-4k6i-f9i4-3n5i8j0l7n4o"
  },
  {
    "id": "faglb03",
    "module": "fi",
    "element": "ra",
    "name": "G/L Account Balance",
    "desc": "Display G/L account balance by fiscal year and period",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FAGLB03"
    ],
    "table": [
      "SKB1"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7m3i0k5-1o8m-4l7j-g0j5-4o6j9k1m8o5p"
  },
  {
    "id": "fbl1n",
    "module": "fi",
    "element": "ra",
    "name": "Vendor Line Items",
    "desc": "Display vendor open items",
    "longDesc": "",
    "subModule": "FI-AP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FBL1N"
    ],
    "table": [
      "BSIK",
      "BSID"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8n4j1l6-2p9n-4m8k-h1k6-5p7k0l2n9p6q"
  },
  {
    "id": "fbl3n",
    "module": "fi",
    "element": "ra",
    "name": "G/L Account Line Items",
    "desc": "Display G/L account line items",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FBL3N"
    ],
    "table": [
      "BKPF",
      "BSEG"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9o5k2m7-3q0o-4n9l-i2l7-6q8l1m3o0q7r"
  },
  {
    "id": "fbl5n",
    "module": "fi",
    "element": "ra",
    "name": "Customer Line Items",
    "desc": "Display customer open items",
    "longDesc": "",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FBL5N"
    ],
    "table": [
      "BSIK",
      "BSID"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0p6l3n8-4r1p-4o0m-j3m8-7r9m2n4p1r8s"
  },
  {
    "id": "fd10n",
    "module": "fi",
    "element": "ra",
    "name": "Customer Balance",
    "desc": "Display customer AR balance",
    "longDesc": "",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FD10N"
    ],
    "table": [
      "BSIK",
      "BSID"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1q7m4o9-5s2q-4p1n-k4n9-8s0n3o5q2s9t"
  },
  {
    "id": "fk10n",
    "module": "fi",
    "element": "ra",
    "name": "Vendor Balance",
    "desc": "Display vendor AP balance",
    "longDesc": "",
    "subModule": "FI-AP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FK10N"
    ],
    "table": [
      "BSIK",
      "BSID"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2r8n5p0-6t3r-4q2o-l5o0-9t1o4p6r3t0u"
  },
  {
    "id": "fi-document",
    "module": "fi",
    "element": "td",
    "name": "FI Document",
    "desc": "Record of financial transaction in General Ledger",
    "longDesc": "Contains document type, posting date, company code, currency, and line items",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "FB50"
    ],
    "table": [
      "BKPF",
      "BSEG"
    ],
    "cfg": [
      {
        "tcode": "OBA7",
        "desc": "Define Document Types",
        "path": "Financial Accounting → Financial Accounting Global Settings → Document → Document Types → Define Document Types"
      },
      {
        "tcode": "OB41",
        "desc": "Define Posting Keys",
        "path": "Financial Accounting → Financial Accounting Global Settings → Document → Posting Keys → Define Posting Keys"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "FAGL_DERIVE_DIMENSION",
        "desc": "BADI for Cost Element Derivation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d3s9o6q1-7u4s-4r3p-m6p1-0u2p5q7s4u1v"
  },
  {
    "id": "asset-document",
    "module": "fi",
    "element": "td",
    "name": "Asset Document",
    "desc": "Asset acquisition, retirement, or transfer",
    "longDesc": "Posted via AS01 (acquisition), ABAON (retirement), or internal order settlement",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AS01",
      "ABAON"
    ],
    "table": [
      "ANLC",
      "ANEP"
    ],
    "cfg": [
      {
        "tcode": "AFAMA",
        "desc": "Define Depreciation Areas",
        "path": "Financial Accounting → Asset Accounting → Master Data → Depreciation Areas → Define Depreciation Areas"
      },
      {
        "tcode": "OABW",
        "desc": "Define Depreciation Keys",
        "path": "Financial Accounting → Asset Accounting → Valuation → Determine Depreciation Keys"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AA200001",
        "desc": "Asset Document"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4t0p7r2-8v5t-4s4q-n7q2-1v3q6r8t5v2w"
  },
  {
    "id": "bank-statement",
    "module": "fi",
    "element": "td",
    "name": "Bank Statement",
    "desc": "Document for bank account reconciliation",
    "longDesc": "Bank Statement is an electronic or manual document from the bank that lists all transactions on a bank account. It is used to reconcile the bank subledger with the general ledger.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "FF67",
      "FEBA"
    ],
    "table": [
      "FEBKO",
      "FEBEP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5u1q8s3-9w6u-4t5r-o8r3-2w4r7s9u6w3x"
  },
  {
    "id": "primary-cost-posting",
    "module": "fi-co",
    "element": "ip",
    "name": "Primary Cost Posting",
    "desc": "FI expense postings with cost element category 01 automatically flow to CO as primary costs",
    "longDesc": "When FI posts to G/L account assigned to primary cost element with cost center or order, CO document is generated simultaneously",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "CO Integration",
    "tcode": [
      "FB50",
      "F-02"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "OBA5",
        "desc": "Define Account Assignment",
        "path": "Financial Accounting → Financial Accounting Global Settings → Line Item → Controls → Define Reconciliation Accounts for Automatic Postings"
      },
      {
        "tcode": "OKB9",
        "desc": "Define Default Cost Assignments",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Define Default Account Assignments"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "FAGL_DERIVE_DIMENSION",
        "desc": "BADI for cost element derivation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6v2r9t4-0x7v-4u6s-p9s4-3x5s8t0v7x4y"
  },
  {
    "id": "secondary-cost-posting",
    "module": "fi-co",
    "element": "ip",
    "name": "Secondary Cost Posting",
    "desc": "Internal CO allocations using secondary cost elements (categories 21-43) for activity/assessment/overhead",
    "longDesc": "Secondary cost elements are used only within CO for internal cost transfers. No FI document, purely internal CO documents",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "CO Integration",
    "tcode": [
      "KSU5",
      "KB15N",
      "KB65"
    ],
    "table": [
      "CSKA",
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "KA06",
        "desc": "Define Cost Element Category",
        "path": "Controlling → Cost Center Accounting → Master Data → Cost Elements → Edit Cost Element Categories"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "CO_ALE_RECONCILIATION",
        "desc": "BADI for reconciliation ledger"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b7w3s0u5-1y8w-4v7t-q0t5-4y6t9u1w8y5z"
  },
  {
    "id": "copa-from-fi",
    "module": "fi-co",
    "element": "ip",
    "name": "CO-PA Update from FI",
    "desc": "FI postings to cost elements assigned to CO-PA characteristics update profitability segments",
    "longDesc": "When FI posts to cost/revenue elements mapped to CO-PA, the system creates CO-PA documents for indirect costs",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "CO Integration",
    "tcode": [
      "FB50",
      "KE24"
    ],
    "table": [
      "CE1YYYY",
      "CE4YYYY"
    ],
    "cfg": [
      {
        "tcode": "KEI2",
        "desc": "Define PA Transfer Structure",
        "path": "Controlling → Profitability Analysis → Actual Postings → Transfer of FI/CO Data → Define PA Transfer Structure"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8x4t1v6-2z9x-4w8u-r1u6-5z7u0v2x9z6a"
  },
  {
    "id": "settlement-to-fi",
    "module": "fi-co",
    "element": "ip",
    "name": "Settlement to FI",
    "desc": "CO object costs settle to FI receivers: assets, cost centers, G/L accounts, or profit centers",
    "longDesc": "KO88 settles CO objects (orders, projects, WBS) to FI receivers. Generates FI document with reference to CO settlement",
    "subModule": "CO-PC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "CO Integration",
    "tcode": [
      "KO88",
      "CO88"
    ],
    "table": [
      "COBK",
      "COEP",
      "BKPF"
    ],
    "cfg": [
      {
        "tcode": "OKO6",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Profiles"
      },
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Rules",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Rules"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9y5u2w7-3a0y-4x9v-s2v7-6a8v1w3y0a7b"
  },
  {
    "id": "goods-receipt-posting",
    "module": "fi-mm",
    "element": "ip",
    "name": "Goods Receipt",
    "desc": "GR creates material document and FI posting: debit inventory (BSX), credit GR/IR clearing (WRX)",
    "longDesc": "MIGO movement type 101 posts goods receipt against purchase order. Valuation uses OBYC transaction keys: BSX for inventory, WRX for GR/IR clearing",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "MM Integration",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "MSEG",
      "MKPF"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings (BSX, WRX)"
      },
      {
        "tcode": "OMX1",
        "desc": "Activate Material Ledger",
        "path": "Materials Management → Valuation → Activate Material Ledger"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for Material Document"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e0z6v3x8-4b1z-4y0w-t3w8-7b9w2x4z1b8c"
  },
  {
    "id": "invoice-verification",
    "module": "fi-mm",
    "element": "ip",
    "name": "Invoice Receipt",
    "desc": "MIRO performs 3-way match (PO/GR/IR), posts to vendor payable and clears GR/IR",
    "longDesc": "Invoice verification (MIRO) matches invoice against PO price/quantity and GR quantity. Success posts to vendor and clears GR/IR",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "MM Integration",
    "tcode": [
      "MIRO",
      "MR8M"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "RBKP",
      "RSEG"
    ],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Invoice Verification Attributes",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      },
      {
        "tcode": "OMR1",
        "desc": "Define Invoice Tolerances",
        "path": "Materials Management → Logistics Invoice Verification → Invoice Verification → Define Tolerances"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MRM_ERS_HDAT_MODIFY",
        "desc": "BADI for Invoice"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f1a7w4y9-5c2a-4z1x-u4x9-8c0x3y5a2c9d"
  },
  {
    "id": "movement-type-acct",
    "module": "fi-mm",
    "element": "ip",
    "name": "Goods Movement Account Determination",
    "desc": "OBYC transaction keys (BSX, GBB, PRD) + valuation class determine G/L accounts for each movement",
    "longDesc": "Every goods movement triggers FI posting based on: movement type, transaction key, valuation class, and account modification",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "MM Integration",
    "tcode": [
      "OBYC",
      "OMJJ"
    ],
    "table": [
      "T030",
      "T030S",
      "MSEG"
    ],
    "cfg": [
      {
        "tcode": "OWY1",
        "desc": "Define Valuation Classes",
        "path": "Materials Management → Inventory Management → Valuation → Define Valuation Classes"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for Movement Type"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a2b8x5z0-6d3b-4a2y-v5y0-9d1y4z6b3d0e"
  },
  {
    "id": "production-goods-issue",
    "module": "fi-pp",
    "element": "ip",
    "name": "Goods Issue for Production",
    "desc": "Production order component issue posts material cost: debit production order (GBB-AUF), credit inventory (BSX)",
    "longDesc": "MIGO 261 (planned) or 262 (unplanned) issues components to production order. OBYC-GBB with modifier AUF determines cost posting",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "MSEG",
      "MKPF"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (GBB-AUF)",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      },
      {
        "tcode": "OPK3",
        "desc": "Define Goods Movement Types",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Goods Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for GI Material Document"
      },
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for Order"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b3c9y6a1-7e4c-4b3z-w6z1-0e2z5a7c4e1f"
  },
  {
    "id": "production-goods-receipt",
    "module": "fi-pp",
    "element": "ip",
    "name": "Goods Receipt from Production",
    "desc": "Finished goods receipt posts at standard cost: debit FG inventory (BSX), credit production order",
    "longDesc": "MIGO 101 posts finished goods receipt at standard cost from cost estimate. If ML active, difference flows to variance (PRD)",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "MSEG",
      "MKPF"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (BSX)",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      },
      {
        "tcode": "OPK3",
        "desc": "Define Goods Movement Types",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Goods Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_MIGO_BADI",
        "desc": "BADI for GR Material Document"
      },
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for Order"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c4d0z7b2-8f5d-4c4a-x7a2-1f3a6b8d5f2g"
  },
  {
    "id": "revenue-account-determination",
    "module": "fi-sd",
    "element": "ip",
    "name": "Revenue Account Determination",
    "desc": "Billing document posts revenue/tax to G/L accounts via condition-based account keys",
    "longDesc": "VKOA determines revenue G/L account based on sales area, customer account assignment group, and material account assignment group",
    "subModule": "SD-BIL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "SD Integration",
    "tcode": [
      "VF01",
      "VKOA"
    ],
    "table": [
      "VBRK",
      "VBRP",
      "KONV"
    ],
    "cfg": [
      {
        "tcode": "VKOA",
        "desc": "Maintain Revenue Account Determination",
        "path": "Sales and Distribution → Billing → Billing → Revenue Account Determination → Maintain Pricing Account Determination"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RV60AFZZ",
        "desc": "User Exit for billing pricing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d5e1a8c3-9g6e-4d5b-y8b3-2g4b7c9e6g3h"
  },
  {
    "id": "credit-management",
    "module": "fi-sd",
    "element": "ip",
    "name": "Credit Management",
    "desc": "Sales order blocks/delays when customer credit exposure exceeds credit limit from FI credit control area",
    "longDesc": "Before sales order saves, system checks customer credit exposure against credit limit. Credit control area and risk category determine check rules",
    "subModule": "SD-CDR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "SD Integration",
    "tcode": [
      "FD32",
      "OVAH"
    ],
    "table": [
      "KNKK",
      "S066",
      "VBAK"
    ],
    "cfg": [
      {
        "tcode": "OB45",
        "desc": "Define Credit Control Area",
        "path": "Financial Accounting → Accounts Receivable → Credit Management → Credit Control Area → Define Credit Control Area"
      },
      {
        "tcode": "OVAK",
        "desc": "Define Automatic Credit Control",
        "path": "Sales and Distribution → Billing → Credit Management → Define Automatic Credit Control"
      },
      {
        "tcode": "OVFL",
        "desc": "Define Risk Categories",
        "path": "Sales and Distribution → Billing → Credit Management → Define Risk Categories"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "FI_LC_0100",
        "desc": "Credit Check"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e6f2b9d4-0h7f-4e6c-z9c4-3h5c8d0f7h4i"
  },
  {
    "id": "cogs-determination",
    "module": "fi-sd",
    "element": "ip",
    "name": "COGS Determination",
    "desc": "COGS account determination at PGI; together with Revenue forms the two core FI-SD integration points",
    "longDesc": "At post goods issue (PGI), the system determines COGS accounts via OBYC-GBB-VAX/VAY. Revenue account determination occurs at billing via VKOA. These two integration points represent the core FI-SD financial flows",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VKOA",
      "OBYC"
    ],
    "table": [
      "BKPF",
      "BSEG"
    ],
    "cfg": [
      {
        "tcode": "VKOA",
        "desc": "Define Revenue Account Determination",
        "path": "Sales and Distribution → Basic Functions → Account Assignment/Costing → Revenue Account Determination → Define and Assign Account Keys"
      },
      {
        "tcode": "OBYC",
        "desc": "Define Automatic Postings",
        "path": "Financial Accounting → General Ledger Accounting → Business Transactions → G/L Account Posting → Carry Out and Document Posting → Define Automatic Postings"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7g3c0e5-1i8g-4f7d-a0d5-4i6d9e1g8i5j"
  },
  {
    "id": "purchasing",
    "module": "mm",
    "element": "bp",
    "name": "Purchasing",
    "desc": "Procurement of materials and services from vendors",
    "longDesc": "Process includes purchase requisition to purchase order",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME51N",
      "ME21N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OME5",
        "desc": "Define PR Document Types",
        "path": "Materials Management → Purchasing → Purchase Requisition → Define Document Types"
      },
      {
        "tcode": "OME8",
        "desc": "Define PO Document Types",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BADI for PO Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a8h4d1f6-2j9h-4g8e-b1e6-5j7e0f2h9j6k"
  },
  {
    "id": "asset-transfer",
    "module": "fi",
    "element": "bp",
    "name": "Asset Transfer",
    "desc": "Transfer assets between company codes or within same company",
    "longDesc": "Intercompany transfer uses ABUMN; intracompany transfer uses ABAWAN",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "2",
    "parentID": "asset-accounting",
    "grouping": "AA",
    "tcode": [
      "ABUMN",
      "ABAWAN"
    ],
    "table": [
      "ANLA"
    ],
    "cfg": [
      {
        "tcode": "ABUMN",
        "desc": "Asset Transfer Between Company Codes",
        "path": "Financial Accounting → Asset Accounting → Transactions → Transfer → Asset Transfer Between Company Codes"
      },
      {
        "tcode": "ABAWAN",
        "desc": "Asset Transfer Within Company Code",
        "path": "Financial Accounting → Asset Accounting → Transactions → Transfer → Asset Transfer Within Company Code"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AA200001",
        "desc": "Asset Transfer Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b9i5e2g7-3k0i-4h9f-c2f7-6k8f1g3i0k7l"
  },
  {
    "id": "source-determination",
    "module": "mm",
    "element": "bp",
    "name": "Source Determination",
    "desc": "Determine valid sources of supply for a material",
    "longDesc": "",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME04"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMEZ",
        "desc": "Define Source List Requirement",
        "path": "Materials Management → Purchasing → Master Data → Source List → Define Source List Requirement"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_CHECK_ALL_SOURCES",
        "desc": "BADI for Source Determination"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c0j6f3h8-4l1j-4i0g-d3g8-7l9g2h4j1l8m"
  },
  {
    "id": "purchase-requisition-bp",
    "module": "mm",
    "element": "bp",
    "name": "Purchase Requisition",
    "desc": "Internal request for procurement of materials or services",
    "longDesc": "Can be created manually or automatically by MRP",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME51N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OME5",
        "desc": "Define Document Types for PR",
        "path": "Materials Management → Purchasing → Purchase Requisition → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_PROCESS_REQ_CUST",
        "desc": "BADI for PR Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d1k7g4i9-5m2k-4j1h-e4h9-8m0h3i5k2m9n"
  },
  {
    "id": "purchase-order-bp",
    "module": "mm",
    "element": "bp",
    "name": "Purchase Order",
    "desc": "Official purchasing document sent to vendor",
    "longDesc": "Created referencing PR or contract. Legally binding",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME21N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OME8",
        "desc": "Define Document Types for PO",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BADI for PO"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e2l8h5j0-6n3l-4k2i-f5i0-9n1i4j6l3n0o"
  },
  {
    "id": "contracts",
    "module": "mm",
    "element": "bp",
    "name": "Contracts",
    "desc": "Long-term purchasing agreements with vendors",
    "longDesc": "",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME31K"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OME8",
        "desc": "Define Contract Document Types",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BADI for Contract"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f3m9i6k1-7o4m-4l3j-g6j1-0o2j5k7m4o1p"
  },
  {
    "id": "invoice-verification",
    "module": "mm",
    "element": "bp",
    "name": "Invoice Verification",
    "desc": "Verification and posting of vendor invoices",
    "longDesc": "",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIRO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Attributes of Invoice Verification",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      },
      {
        "tcode": "OMR1",
        "desc": "Define Tolerances for Invoice Verification",
        "path": "Materials Management → Logistics Invoice Verification → Invoice Verification → Define Tolerances"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MRM_RELEASE_CHECK",
        "desc": "BADI for Invoice Release"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a4n0j7l2-8p5n-4m4k-h7k2-1p3k6l8n5p2q"
  },
  {
    "id": "invoice-block",
    "module": "mm",
    "element": "bp",
    "name": "Invoice Block",
    "desc": "Block invoice for quality or price discrepancy",
    "longDesc": "",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "2",
    "parentID": "invoice-verification",
    "grouping": "",
    "tcode": [
      "MIRO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Invoice Verification Settings",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MRM_RELEASE_CHECK",
        "desc": "BADI for Invoice Block"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b5o1k8m3-9q6o-4n5l-i8l3-2q4l7m9o6q3r"
  },
  {
    "id": "invoice-release",
    "module": "mm",
    "element": "bp",
    "name": "Invoice Release",
    "desc": "Release blocked invoice for payment",
    "longDesc": "",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "2",
    "parentID": "invoice-verification",
    "grouping": "",
    "tcode": [
      "MRBR"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Invoice Verification Settings",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MRM_RELEASE_CHECK",
        "desc": "BADI for Invoice Release"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c6p2l9n4-0r7p-4o6m-j9m4-3r5m8n0p7r4s"
  },
  {
    "id": "stock-transfer",
    "module": "mm",
    "element": "bp",
    "name": "Stock Transfer",
    "desc": "Transfer materials between plants, storage locations, or batches",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "2",
    "parentID": "inventory-management",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [],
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
        "desc": "BADI for stock transfer goods movement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d7q3m0o5-1s8q-4p7n-k0n5-4s6n9o1q8s5t"
  },
  {
    "id": "physical-inventory",
    "module": "mm",
    "element": "bp",
    "name": "Physical Inventory",
    "desc": "Periodic inventory counting and adjustment",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "2",
    "parentID": "inventory-management",
    "grouping": "",
    "tcode": [
      "MI01",
      "MI04",
      "MI07"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMI1",
        "desc": "Define Physical Inventory",
        "path": "Materials Management → Inventory Management → Physical Inventory → Define Physical Inventory"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MI01_COUNT",
        "desc": "User Exit for physical inventory count"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e8r4n1p6-2t9r-4q8o-l1o6-5t7o0p2r9t6u"
  },
  {
    "id": "reservation",
    "module": "mm",
    "element": "bp",
    "name": "Reservation",
    "desc": "Reserve materials for future goods issue",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "2",
    "parentID": "inventory-management",
    "grouping": "",
    "tcode": [
      "MB21"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMBA",
        "desc": "Define Reservation Parameters",
        "path": "Materials Management → Inventory Management → Reservations → Define Reservation Parameters"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MB_RESERVATION",
        "desc": "User Exit for reservation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f9s5o2q7-3u0s-4r9p-m2p7-6u8p1q3s0u7v"
  },
  {
    "id": "inventory-management",
    "module": "mm",
    "element": "bp",
    "name": "Inventory Management",
    "desc": "Goods receipt, issue, transfer, and physical inventory",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      },
      {
        "tcode": "OBYC",
        "desc": "Define Automatic Postings",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_MIGO_BADI",
        "desc": "BADI for MIGO"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a0t6p3r8-4v1t-4s0q-n3q8-7v9q2r4t1v8w"
  },
  {
    "id": "goods-issue-im",
    "module": "mm",
    "element": "bp",
    "name": "Goods Issue",
    "desc": "Posting consumption of materials to production or cost center",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "2",
    "parentID": "inventory-management",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPK3",
        "desc": "Define Goods Movement Type",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Goods Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for material document processing - goods issue"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b1u7q4s9-5w2u-4t1r-o4r9-8w0r3s5u2w9x"
  },
  {
    "id": "goods-receipt-im",
    "module": "mm",
    "element": "bp",
    "name": "Goods Receipt",
    "desc": "Posting receipt of goods from vendor or production",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "2",
    "parentID": "inventory-management",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "MKPF",
      "MSEG"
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
        "desc": "BADI for MIGO goods receipt"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c2v8r5t0-6x3v-4u2s-p5s0-9x1s4t6v3x0y"
  },
  {
    "id": "request-for-quotation",
    "module": "mm",
    "element": "bp",
    "name": "Request for Quotation",
    "desc": "Solicit vendor quotations",
    "longDesc": "RFQ is sent to vendors to obtain pricing and terms before creating PO or scheduling agreement",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME41"
    ],
    "table": [
      "EKKO",
      "EKPO"
    ],
    "cfg": [
      {
        "tcode": "OME4",
        "desc": "Define Document Types for RFQ",
        "path": "Materials Management → Purchasing → Request for Quotation → Define Document Types"
      },
      {
        "tcode": "OME5",
        "desc": "Define Release Strategy for RFQ",
        "path": "Materials Management → Purchasing → Request for Quotation → Release Procedure → Define Release Strategies"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MM06E001",
        "desc": "RFQ enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d3w9s6u1-7y4w-4v3t-q6t1-0y2t5u7w4y1z"
  },
  {
    "id": "vendor-evaluation",
    "module": "mm",
    "element": "bp",
    "name": "Vendor Evaluation",
    "desc": "Evaluate and score vendors based on criteria",
    "longDesc": "Evaluates vendors on quality, price, delivery performance, and other criteria. Supports weighted scoring",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME61"
    ],
    "table": [
      "LFA1",
      "WYT3"
    ],
    "cfg": [
      {
        "tcode": "OLME",
        "desc": "Define Evaluation Procedures",
        "path": "Materials Management → Purchasing → Vendor Evaluation → Define Evaluation Procedures"
      },
      {
        "tcode": "OLMR",
        "desc": "Define Scoring Models",
        "path": "Materials Management → Purchasing → Vendor Evaluation → Define Scoring Models"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "ME06E001",
        "desc": "Vendor Evaluation Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4x0t7v2-8z5x-4w4u-r7u2-1z3u6v8x5z2a"
  },
  {
    "id": "special-procurement",
    "module": "mm",
    "element": "bp",
    "name": "Special Procurement",
    "desc": "Non-standard procurement processes",
    "longDesc": "Covers subcontracting, consignment, and service purchasing scenarios outside standard purchase order processing",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OMEV",
        "desc": "Define Special Procurement Type",
        "path": "Materials Management → Purchasing → Master Data → Define Special Procurement Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5y1u8w3-9a6y-4x5v-s8w3-2a4w7x9y6a3b"
  },
  {
    "id": "subcontracting",
    "module": "mm",
    "element": "bp",
    "name": "Subcontracting",
    "desc": "Outsource production with component provision",
    "longDesc": "Vendor processes provided components into finished goods. Components issued via 543 movement, finished goods received via 101 movement",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "special-procurement",
    "grouping": "",
    "tcode": [
      "ME2O"
    ],
    "table": [
      "EKPO",
      "EKBE"
    ],
    "cfg": [
      {
        "tcode": "OMEV",
        "desc": "Define Special Procurement Type",
        "path": "Materials Management → Purchasing → Master Data → Define Special Procurement Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6z2v9x4-0b7z-4y6w-t9x4-3b5x8y0z7b4c"
  },
  {
    "id": "consignment-procurement",
    "module": "mm",
    "element": "bp",
    "name": "Consignment Procurement",
    "desc": "Vendor stock at customer premises",
    "longDesc": "Material remains vendor property until consumed. Consignment info record (PIR) defines consignment price. Settlement upon consumption",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "special-procurement",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7a3w0y5-1c8a-4z7x-u0y5-4c6y9z1a8c5d"
  },
  {
    "id": "service-purchasing",
    "module": "mm",
    "element": "bp",
    "name": "Service Purchasing",
    "desc": "Procurement of external services",
    "longDesc": "Service entry sheet creation and acceptance for external service procurement. Service specifications defined via service master or outline",
    "subModule": "MM-SRV",
    "refModule": "",
    "level": "2",
    "parentID": "special-procurement",
    "grouping": "",
    "tcode": [
      "ML81N"
    ],
    "table": [
      "ESLL",
      "ESKN"
    ],
    "cfg": [
      {
        "tcode": "ML81N",
        "desc": "Service Entry Sheet",
        "path": "Materials Management → External Services Management → Service Entry Sheet → Maintain Service Entry Sheet"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8b4x1z6-2d9b-4a8y-v1z6-5d7z0a2b9d6e"
  },
  {
    "id": "material",
    "module": "mm",
    "element": "md",
    "name": "Material",
    "desc": "Central data for all materials",
    "longDesc": "Material is assigned to Plant (MRP data), to Storage Location (warehouse data), and to Valuation Class (accounting data). Valuation area determines inventory valuation",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MM01"
    ],
    "table": [
      "MARA"
    ],
    "cfg": [
      {
        "tcode": "OWY1",
        "desc": "Define Valuation Classes",
        "path": "Materials Management → Inventory Management → Valuation → Define Valuation Classes"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9c5y2a7-3e0c-4b9z-w2a7-6e8a1b3c0e7f"
  },
  {
    "id": "vendor",
    "module": "mm",
    "element": "md",
    "name": "Vendor",
    "desc": "Central data of suppliers",
    "longDesc": "Vendor is linked to Purchasing Organization via Purchasing data (XK01). In S/4HANA, BP replaces FK01/XK01 for vendor creation",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "BP"
    ],
    "table": [
      "LFA1"
    ],
    "cfg": [
      {
        "tcode": "OME4",
        "desc": "Define Vendor Account Groups",
        "path": "Materials Management → Purchasing → Master Data → Vendor Master Data → Define Vendor Account Groups"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "VENDOR_ADD_DATA",
        "desc": "BADI for vendor master enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e0d6z3b8-4f1d-4c0a-x3b8-7f9b2c4d1f8g"
  },
  {
    "id": "purchasing-info-record",
    "module": "mm",
    "element": "md",
    "name": "Purchasing Info Record",
    "desc": "Link between material and vendor for procurement",
    "longDesc": "Links Material (EINA) to Vendor (LFA1) for purchasing data. Contains vendor-specific price (EINE), lead time, and tolerances. Used in source determination (ME04) and automatically proposed in PO",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME11"
    ],
    "table": [
      "EINA",
      "EINE"
    ],
    "cfg": [
      {
        "tcode": "OMEI",
        "desc": "Define Info Record Categories",
        "path": "Materials Management → Purchasing → Master Data → Purchasing Info Record → Define Info Record Categories"
      },
      {
        "tcode": "OMEV",
        "desc": "Define Info Record Field Control",
        "path": "Materials Management → Purchasing → Master Data → Purchasing Info Record → Define Info Record Field Control"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1e7a4c9-5g2e-4d1b-y4c9-8g0c3d5e2g9h"
  },
  {
    "id": "source-list",
    "module": "mm",
    "element": "md",
    "name": "Source List",
    "desc": "Valid sources of supply for a material",
    "longDesc": "Defines approved vendors (EORD) for a material per plant. Validity dates control when vendor can supply. Checked during MRP run (MD02) and purchasing document creation (ME21N)",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME01"
    ],
    "table": [
      "EORD"
    ],
    "cfg": [
      {
        "tcode": "OMEZ",
        "desc": "Define Source List Requirement",
        "path": "Materials Management → Purchasing → Master Data → Source List → Define Source List Requirement"
      },
      {
        "tcode": "OMEW",
        "desc": "Define Permitted Procurement Types",
        "path": "Materials Management → Purchasing → Master Data → Source List → Define Permitted Procurement Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2f8b5d0-6h3f-4e2c-z5d0-9h1d4e6f3h0i"
  },
  {
    "id": "quota-arrangement",
    "module": "mm",
    "element": "md",
    "name": "Quota Arrangement",
    "desc": "Vendor quota distribution for materials",
    "longDesc": "Distributes procurement quantities among multiple vendors by quota percentage (EQQA). Alternative to source list for automatic vendor selection in MRP. Checked when source list is not maintained",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MEQ1"
    ],
    "table": [
      "EQQA"
    ],
    "cfg": [
      {
        "tcode": "OMEQ",
        "desc": "Define Quota Arrangement",
        "path": "Materials Management → Purchasing → Master Data → Quota Arrangement → Define Quota Arrangement"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3g9c6e1-7i4g-4f3d-a6e1-0i2e5f7g4i1j"
  },
  {
    "id": "batch",
    "module": "mm",
    "element": "md",
    "name": "Batch",
    "desc": "Subdivision of material stock with identical properties",
    "longDesc": "Batch management (QM-E) controls traceability and shelf-life. Batch level (OMCV) determines when batch is created. Batch search strategy (OMJ2) for automatic batch determination in goods movements",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MSC1N"
    ],
    "table": [
      "MCHA"
    ],
    "cfg": [
      {
        "tcode": "OMJJ",
        "desc": "Define Batch Management",
        "path": "Logistics - General → Batch Management → Batch Determination → Define Condition Tables"
      },
      {
        "tcode": "OMCV",
        "desc": "Define Batch Level",
        "path": "Logistics - General → Batch Management → Batch Creation → Define Batch Level"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4h0d7f2-8j5h-4g4e-b7f2-1j3f6g8h5j2k"
  },
  {
    "id": "service-master",
    "module": "mm",
    "element": "md",
    "name": "Service Master",
    "desc": "Master record for services procured externally",
    "longDesc": "Service Master is a master record that contains the description and basic data for services that are procured externally. It is used in service entry sheets and purchase orders for services.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AC01",
      "AC02",
      "AC03"
    ],
    "table": [
      "ASMD"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5i1e8g3-9k6i-4h5f-c8g3-2k4g7h9i6k3l"
  },
  {
    "id": "plant",
    "module": "mm",
    "element": "os",
    "name": "Plant",
    "desc": "Organizational unit for logistics and material valuation",
    "longDesc": "A Plant is assigned to one Company Code. Multiple Plants can belong to the same Company Code. Plant is the valuation area for inventory",
    "subModule": "MM-IM",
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
        "path": "Enterprise Structure → Definition → Logistics - General → Define, Copy, Delete Plant"
      },
      {
        "tcode": "OX18",
        "desc": "Assign Plant to Company Code",
        "path": "Enterprise Structure → Assignment → Logistics - General → Assign Plant to Company Code"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6j2f9h4-0l7j-4i6g-d9h4-3l5h8i0j7l4m"
  },
  {
    "id": "storage-location",
    "module": "mm",
    "element": "os",
    "name": "Storage Location",
    "desc": "Physical inventory location within a plant",
    "longDesc": "A Storage Location belongs to a Plant. Multiple Storage Locations can be defined per Plant",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OX09"
    ],
    "table": [
      "T001L"
    ],
    "cfg": [
      {
        "tcode": "OX09",
        "desc": "Define Storage Location",
        "path": "Enterprise Structure → Definition → Logistics - General → Define Storage Location"
      },
      {
        "tcode": "OX10",
        "desc": "Assign Storage Location to Plant",
        "path": "Enterprise Structure → Assignment → Logistics - General → Assign Storage Location to Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7k3g0i5-1m8k-4j7h-e0i5-4m6i9j1k8m5n"
  },
  {
    "id": "purchasing-org",
    "module": "mm",
    "element": "os",
    "name": "Purchasing Organization",
    "desc": "Legal entity for procurement",
    "longDesc": "A Purchasing Organization can be assigned to one or more Plants (via OX17) and to one or more Company Codes (via OX01)",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OX08"
    ],
    "table": [
      "T024E"
    ],
    "cfg": [
      {
        "tcode": "OX08",
        "desc": "Define Purchasing Organization",
        "path": "Enterprise Structure → Definition → Materials Management → Define Purchasing Organization"
      },
      {
        "tcode": "OX01",
        "desc": "Assign Purchasing Org to Company Code",
        "path": "Enterprise Structure → Assignment → Materials Management → Assign Purchasing Organization to Company Code"
      },
      {
        "tcode": "OX17",
        "desc": "Assign Purchasing Org to Plant",
        "path": "Enterprise Structure → Assignment → Materials Management → Assign Purchasing Organization to Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8l4h1j6-2n9l-4k8i-f1j6-5n7j0k2l9n6o"
  },
  {
    "id": "purchasing-group",
    "module": "mm",
    "element": "os",
    "name": "Purchasing Group",
    "desc": "Key or group of buyers",
    "longDesc": "Purchasing Groups are not assigned to organizational units. They are assigned to Purchase Orders and RFQs to identify responsible buyers",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME11"
    ],
    "table": [
      "T024"
    ],
    "cfg": [
      {
        "tcode": "OME4",
        "desc": "Define Purchasing Group",
        "path": "Materials Management → Purchasing → Define Purchasing Groups"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9m5i2k7-3o0m-4l9j-g2k7-6o8k1l3m0o7p"
  },
  {
    "id": "mb52",
    "module": "mm",
    "element": "ra",
    "name": "Warehouse Stock",
    "desc": "Stock overview by storage location",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "MB52"
    ],
    "table": [
      "MARD",
      "MSSL",
      "MCHB"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0n6j3l8-4p1n-4m0k-h3l8-7p9l2m4n1p8q"
  },
  {
    "id": "mb5l",
    "module": "mm",
    "element": "ra",
    "name": "Stock Value",
    "desc": "Inventory stock value analysis",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "MB5L"
    ],
    "table": [
      "MBEW",
      "MBEWH"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1o7k4m9-5q2o-4n1l-i4m9-8q0m3n5o2q9r"
  },
  {
    "id": "mb5s",
    "module": "mm",
    "element": "ra",
    "name": "GR/IR Open Items",
    "desc": "GR/IR clearing account open items analysis",
    "longDesc": "",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "MB5S"
    ],
    "table": [
      "EKBE"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2p8l5n0-6r3p-4o2m-j5n0-9r1n4o6p3r0s"
  },
  {
    "id": "mb51",
    "module": "mm",
    "element": "ra",
    "name": "Material Document List",
    "desc": "List of material documents for goods movements",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "MB51"
    ],
    "table": [
      "MSEG"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3q9m6o1-7s4q-4p3n-k6o1-0s2o5p7q4s1t"
  },
  {
    "id": "me2n",
    "module": "mm",
    "element": "ra",
    "name": "Purchase Order Report",
    "desc": "PO monitoring and analysis by vendor/material",
    "longDesc": "",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "ME2N"
    ],
    "table": [
      "EKKO",
      "EKPO"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4r0n7p2-8t5r-4q4o-l7p2-1t3p6q8r5t2u"
  },
  {
    "id": "mmbe",
    "module": "mm",
    "element": "ra",
    "name": "Stock Overview",
    "desc": "Stock overview across plants and storage locations",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "MMBE"
    ],
    "table": [
      "MBEW",
      "MBEWH"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5s1o8q3-9u6s-4r5p-m8q3-2u4q7r9s6u3v"
  },
  {
    "id": "mc.9",
    "module": "mm",
    "element": "ra",
    "name": "Inventory Analysis",
    "desc": "ABC/XYZ analysis of stock levels",
    "longDesc": "",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "MC.9"
    ],
    "table": [
      "MARC",
      "MDMP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6t2p9r4-0v7t-4s6q-n9r4-3v5r8s0t7v4w"
  },
  {
    "id": "material-document",
    "module": "mm",
    "element": "td",
    "name": "Material Document",
    "desc": "Document recording goods movements",
    "longDesc": "In S/4HANA, uses MATDOC table for unified material document. MIGO is the main transaction",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIGO",
      "MB03"
    ],
    "table": [
      "MATDOC",
      "MSEG",
      "MKPF"
    ],
    "cfg": [
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      },
      {
        "tcode": "OBYC",
        "desc": "Define Automatic Postings",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_MIGO_BADI",
        "desc": "BADI for MIGO GR"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d7u3q0s5-1w8u-4t7r-o0s5-4w6s9t1u8w5x"
  },
  {
    "id": "purchase-requisition",
    "module": "mm",
    "element": "td",
    "name": "Purchase Requisition",
    "desc": "Internal request for procurement",
    "longDesc": "Can be created manually (ME51N) or automatically by MRP",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME51N"
    ],
    "table": [
      "EBAN"
    ],
    "cfg": [
      {
        "tcode": "OME5",
        "desc": "Define Document Types for PR",
        "path": "Materials Management → Purchasing → Purchase Requisition → Define Document Types"
      },
      {
        "tcode": "OMLV",
        "desc": "Define Release Strategy for PR",
        "path": "Materials Management → Purchasing → Purchase Requisition → Release Procedure → Define Release Strategies"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MEREQ001",
        "desc": "PR User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e8v4r1t6-2x9v-4u8s-p1t6-5x7t0u2v9x6y"
  },
  {
    "id": "invoice-receipt",
    "module": "mm",
    "element": "td",
    "name": "Invoice Receipt",
    "desc": "Document entering vendor invoice",
    "longDesc": "Three-way match (PO/GR/IR) and vendor payable posting",
    "subModule": "MM-IV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIRO"
    ],
    "table": [
      "RBKP",
      "RSEG"
    ],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Attributes of Invoice Verification",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      },
      {
        "tcode": "OMR1",
        "desc": "Define Tolerances for Invoice Verification",
        "path": "Materials Management → Logistics Invoice Verification → Invoice Verification → Define Tolerances"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MRM_ERS_HDAT_MODIFY",
        "desc": "BADI for Invoice Header"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f9w5s2u7-3y0w-4v9t-q2u7-6y8u1v3w0y7z"
  },
  {
    "id": "purchase-order",
    "module": "mm",
    "element": "td",
    "name": "Purchase Order",
    "desc": "Official purchasing document to vendor",
    "longDesc": "Created referencing PR or contract. Legally binding",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME21N"
    ],
    "table": [
      "EKKO",
      "EKPO"
    ],
    "cfg": [
      {
        "tcode": "OME8",
        "desc": "Define Document Types for PO",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      },
      {
        "tcode": "OMR6",
        "desc": "Define Invoice Verification Settings",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BADI for PO Item"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a0x6t3v8-4z1x-4w0u-r3v8-7z9v2w4x1z8a"
  },
  {
    "id": "goods-receipt",
    "module": "mm",
    "element": "td",
    "name": "Goods Receipt",
    "desc": "Document confirming receipt of goods from vendor",
    "longDesc": "Updates warehouse stock and creates material and FI documents",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "MSEG",
      "MKPF"
    ],
    "cfg": [
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      },
      {
        "tcode": "OBYC",
        "desc": "Define Automatic Postings",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_MIGO_BADI",
        "desc": "BADI for MIGO GR"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b1y7u4w9-5a2y-4x1v-s4w9-8a0w3x5y2a9b"
  },
  {
    "id": "scheduling-agreement",
    "module": "mm",
    "element": "td",
    "name": "Scheduling Agreement",
    "desc": "Long-term agreement with vendor for delivery scheduling",
    "longDesc": "Contains delivery schedule lines (EKET) for time-based deliveries. Vendor supplies goods per scheduled dates",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME31L"
    ],
    "table": [
      "EKKO",
      "EKPO",
      "EKET"
    ],
    "cfg": [
      {
        "tcode": "OMFO",
        "desc": "Define Scheduling Agreement Types",
        "path": "Materials Management → Purchasing → Scheduling Agreement → Define Document Types"
      },
      {
        "tcode": "OMQ1",
        "desc": "Define Delivery Schedule Types",
        "path": "Materials Management → Purchasing → Scheduling Agreement → Define Delivery Schedule Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BADI for Scheduling Agreement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c2z8v5x0-6b3z-4y2w-t5x0-9b1x4y6z3b0c"
  },
  {
    "id": "physical-inventory-document",
    "module": "mm",
    "element": "td",
    "name": "Physical Inventory Document",
    "desc": "Document recording physical inventory count results",
    "longDesc": "Physical Inventory Document records the physical count of materials at a storage location. It contains the book inventory and the actual count quantities for comparison and difference posting.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MI01",
      "MI03",
      "MI07"
    ],
    "table": [
      "IKPF",
      "ISEG"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3a9w6y1-7c4a-4z3x-u6y1-0c2y5z7a4c1d"
  },
  {
    "id": "availability-check-atp",
    "module": "mm-sd",
    "element": "ip",
    "name": "Availability Check",
    "desc": "Sales order availability check queries MM real-time stock against confirmed quantities and requirements",
    "longDesc": "VA01/VA02 performs ATP check using checking group and checking rule. System considers unrestricted stock, quality inspection stock, and MRP requirements",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "SD Integration",
    "tcode": [
      "CO09",
      "VA01"
    ],
    "table": [
      "MDEZ",
      "MARD",
      "MKOL"
    ],
    "cfg": [
      {
        "tcode": "OVZ9",
        "desc": "Define Checking Groups",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Configure Availability Check → Define Checking Groups"
      },
      {
        "tcode": "OVZ8",
        "desc": "Define Checking Rules",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Configure Availability Check → Define Checking Rules"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "ATP_CHECK",
        "desc": "BADI for ATP"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4b0x7z2-8d5b-4a4y-v7z2-1d3z6a8b5d2e"
  },
  {
    "id": "sop",
    "module": "pp",
    "element": "bp",
    "name": "Sales and Operations Planning (S&OP)",
    "desc": "Long-term demand planning at product group level",
    "longDesc": "S&OP creates production plan based on sales plan. Transfers to Demand Management",
    "subModule": "PP-SOP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "MC87"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMJ1",
        "desc": "Define Planning Type",
        "path": "Production → SOP → Planning → Define Planning Types"
      },
      {
        "tcode": "OMJ3",
        "desc": "Define Period Profile",
        "path": "Production → SOP → Planning → Define Period Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MC21E0001",
        "desc": "SOP Planning Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f5c1y8a3-9e6c-4b5z-w8a3-2e4a7b9c6e3f"
  },
  {
    "id": "demand-management",
    "module": "pp",
    "element": "bp",
    "name": "Demand Management",
    "desc": "Planned independent requirements (PIR) for materials",
    "longDesc": "Creates PIRs manually or transferred from S&OP",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "MD61"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPP6",
        "desc": "Define Planning Strategy",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Planning Strategies"
      },
      {
        "tcode": "OMIQ",
        "desc": "Define Consumption Mode",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Consumption"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MD100004",
        "desc": "PIR Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6d2z9b4-0f7d-4c6a-x9b4-3f5b8a0d7f4g"
  },
  {
    "id": "sop-transfer-to-pir",
    "module": "pp",
    "element": "bp",
    "name": "Transfer to Demand Management",
    "desc": "Transfer S&OP plan to Demand Management as planned independent requirements",
    "longDesc": "",
    "subModule": "PP-SOP",
    "refModule": "",
    "level": "2",
    "parentID": "sop",
    "grouping": "Planning",
    "tcode": [
      "MC8V"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "MC61",
        "desc": "Define SOP Parameters",
        "path": "Production → Sales and Operations Planning → Planning Parameters → Define Planning Parameters"
      },
      {
        "tcode": "MD61",
        "desc": "Maintain PIR",
        "path": "Production → Demand Management → Planned Independent Requirements → Create PIR"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MC21E0002",
        "desc": "SOP to PIR Transfer"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b7e3a0c5-1g8e-4d7b-y0c5-4g6c9b1e8g5h"
  },
  {
    "id": "mps",
    "module": "pp",
    "element": "bp",
    "name": "Master Production Scheduling (MPS)",
    "desc": "Production scheduling for critical materials",
    "longDesc": "Runs MRP for master schedule items (critical materials). Isolates planning for bottlenecks",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "MD43"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMD8",
        "desc": "Define MPS Profile",
        "path": "Production → MRP → MPS → Define MPS Profile"
      },
      {
        "tcode": "OMJ8",
        "desc": "Define MRP Area for MPS",
        "path": "Production → MRP → Master Data → Define MRP Areas"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MRP00001",
        "desc": "MPS Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c8f4b1d6-2h9f-4e8c-z1d6-5h7d0c2f9h6i"
  },
  {
    "id": "mrp",
    "module": "pp",
    "element": "bp",
    "name": "Material Requirements Planning (MRP)",
    "desc": "Net requirement calculation and BOM explosion",
    "longDesc": "Runs net requirements calculation, BOM explosion, considering stock, receipts, issues",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "MD01",
      "MD02"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMDU",
        "desc": "Define MRP Profile",
        "path": "Production → MRP → Master Data → Define MRP Profile"
      },
      {
        "tcode": "OPPR",
        "desc": "Define MRP Group",
        "path": "Production → MRP → Master Data → Define MRP Groups"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MD_MRP_BADI",
        "desc": "BADI for MRP"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d9g5c2e7-3i0g-4f9d-a2e7-6i8e1d3g0i7j"
  },
  {
    "id": "net-requirements-calculation",
    "module": "pp",
    "element": "bp",
    "name": "Net Requirements Calculation",
    "desc": "Calculate net requirements",
    "longDesc": "",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "2",
    "parentID": "mrp",
    "grouping": "Planning",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OMDQ",
        "desc": "Define Net Requirements Calculation",
        "path": "Production → Material Requirements Planning → Planning Parameters → Define Net Requirements Calculation"
      },
      {
        "tcode": "OMDW",
        "desc": "Define MRP Groups",
        "path": "Production → Material Requirements Planning → Planning Parameters → Define MRP Groups"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MRP00001",
        "desc": "Net Requirements"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e0h6d3f8-4j1h-4g0e-b3f8-7j9f2e4h1j8k"
  },
  {
    "id": "lot-size-calculation",
    "module": "pp",
    "element": "bp",
    "name": "Lot Size Calculation",
    "desc": "Calculate lot size based on lot sizing procedure",
    "longDesc": "",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "2",
    "parentID": "mrp",
    "grouping": "Planning",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OLMS",
        "desc": "Define Lot Size Procedure",
        "path": "Production Planning → MRP → Planning → Define Lot Size Procedures"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MRP00001",
        "desc": "Lot Size"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f1i7e4g9-5k2i-4h1f-c4g9-8k0g3f5i2k9l"
  },
  {
    "id": "procurement-proposal-generation",
    "module": "pp",
    "element": "bp",
    "name": "Procurement Proposal Generation",
    "desc": "Generate planned orders or purchase requisitions from MRP",
    "longDesc": "",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "2",
    "parentID": "mrp",
    "grouping": "Planning",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OPPQ",
        "desc": "Define Conversion of Planned Orders"
      },
      {
        "tcode": "OME8",
        "desc": "Define Document Types for Purchase Orders"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MRP00001",
        "desc": "Procurement Proposal"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a2j8f5h0-6l3j-4i2g-d5h0-9l1h4g6j3l0m"
  },
  {
    "id": "bom-explosion",
    "module": "pp",
    "element": "bp",
    "name": "BOM Explosion",
    "desc": "Explode bill of material",
    "longDesc": "",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "2",
    "parentID": "mrp",
    "grouping": "Planning",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OS27",
        "desc": "Define Modification Parameters",
        "path": "Production → Basic Data → Bill of Material → Control Data → Define Modification Parameters"
      },
      {
        "tcode": "OS20",
        "desc": "Define BOM Usage",
        "path": "Production → Basic Data → Bill of Material → General Data → BOM Usage → Define BOM Usage"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MRP00001",
        "desc": "BOM Explosion"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b3k9g6i1-7m4k-4j3h-e6i1-0m2i5h7k4m1n"
  },
  {
    "id": "scheduling",
    "module": "pp",
    "element": "bp",
    "name": "Scheduling",
    "desc": "Calculate dates based on routing and work center formulas",
    "longDesc": "",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "order-creation",
    "grouping": "Control",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OPKP",
        "desc": "Define Production Scheduling Profile",
        "path": "Production → Shop Floor Control → Master Data → Define Production Scheduling Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CAPSRV01",
        "desc": "Capacity Scheduling"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c4l0h7j2-8n5l-4k4i-f7j2-1n3j6i8l5n2o"
  },
  {
    "id": "order-creation",
    "module": "pp",
    "element": "bp",
    "name": "Order Creation",
    "desc": "Create production order from planned order or manually",
    "longDesc": "Production orders control the whole process of in-house production",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Control",
    "tcode": [
      "CO01"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPJH",
        "desc": "Define Order Type",
        "path": "Production → Shop Floor Control → Master Data → Define Production Order Types"
      },
      {
        "tcode": "OPKP",
        "desc": "Define Production Scheduling Profile",
        "path": "Production → Shop Floor Control → Master Data → Define Production Scheduling Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "COPA0001",
        "desc": "CO-PA Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d5m1i8k3-9o6m-4l5j-g8k3-2o4k7j9m6o3p"
  },
  {
    "id": "order-release",
    "module": "pp",
    "element": "bp",
    "name": "Order Release",
    "desc": "Release production order for execution",
    "longDesc": "Order release is the basis for further processing of the production order",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Control",
    "tcode": [
      "CO02"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPL8",
        "desc": "Define Order Type Parameters",
        "path": "Production → Shop Floor Control → Master Data → Order → Define Order Type Dependent Parameters"
      },
      {
        "tcode": "OPKP",
        "desc": "Define Production Scheduling Profile",
        "path": "Production → Shop Floor Control → Master Data → Order → Define Production Scheduling Profile"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for work order release"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e6n2j9l4-0p7n-4m6k-h9l4-3p5l8k0n7p4q"
  },
  {
    "id": "collective-release",
    "module": "pp",
    "element": "bp",
    "name": "Collective Release",
    "desc": "Release multiple production orders at once",
    "longDesc": "",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "order-release",
    "grouping": "Control",
    "tcode": [
      "CO05"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPL8",
        "desc": "Define Order Type Parameters",
        "path": "Production → Shop Floor Control → Master Data → Order → Define Order Type Dependent Parameters"
      },
      {
        "tcode": "OPKP",
        "desc": "Define Production Scheduling Profile",
        "path": "Production → Shop Floor Control → Master Data → Order → Define Production Scheduling Profile"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for collective release"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f7o3k0m5-1q8o-4n7l-i0m5-4q6m9l1o8q5r"
  },
  {
    "id": "confirmation",
    "module": "pp",
    "element": "bp",
    "name": "Confirmation",
    "desc": "Confirm production operations",
    "longDesc": "Confirmation is the premise for progress control and basis for entering internal activities",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Control",
    "tcode": [
      "CO11N",
      "CO13"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPK4",
        "desc": "Define Confirmation Profile",
        "path": "Production → Shop Floor Control → Execution → Define Confirmation Profiles"
      },
      {
        "tcode": "OPK5",
        "desc": "Define Time Ticket Profile",
        "path": "Production → Shop Floor Control → Execution → Define Time Ticket Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AFRU0001",
        "desc": "Confirmation User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a8p4l1n6-2s9p-4o8m-j1n6-5s7n0m2p9s6t"
  },
  {
    "id": "material-staging",
    "module": "pp",
    "element": "bp",
    "name": "Material Staging",
    "desc": "Stage components at production supply area for production order",
    "longDesc": "Material staging transfers components from warehouse to production supply area (PSA) based on pick parts in the BOM",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Control",
    "tcode": [
      "LPK1"
    ],
    "table": [
      "LQUA"
    ],
    "cfg": [
      {
        "tcode": "PK04",
        "desc": "Define Staging Areas",
        "path": "Production → Shop Floor Control → Master Data → Staging → Define Staging Areas"
      },
      {
        "tcode": "OPL1",
        "desc": "Define Production Supply Areas",
        "path": "Production → Shop Floor Control → Master Data → Staging → Define Production Supply Areas"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "L_PRODUCTION_SUPPLY",
        "desc": "BADI for material staging"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b9q5m2o7-3t0q-4p9n-k2o7-6t8o1n3q0t7u"
  },
  {
    "id": "goods-issue",
    "module": "pp",
    "element": "bp",
    "name": "Goods Issue",
    "desc": "Issue components to production order",
    "longDesc": "Goods issue posting is executed for consumption of material components for a production order",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Control",
    "tcode": [
      "MIGO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OPK3",
        "desc": "Define Goods Movement Type",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Goods Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for goods issue"
      },
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for material document"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c0r6n3p8-4u1r-4q0o-l3p8-7u9p2o4r1u8v"
  },
  {
    "id": "planned-goods-issue",
    "module": "pp",
    "element": "bp",
    "name": "Planned Goods Issue",
    "desc": "Goods issue with reference to reservation (movement type 261)",
    "longDesc": "System automatically determines 261 as the relevant movement type",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "goods-issue",
    "grouping": "Control",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OPKA",
        "desc": "Define Default Movement Types",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Default Movement Types for Reservations"
      },
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for planned goods issue"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d1s7o4q9-5v2s-4r1p-m4q9-8v0q3p5s2v9w"
  },
  {
    "id": "unplanned-goods-issue",
    "module": "pp",
    "element": "bp",
    "name": "Unplanned Goods Issue",
    "desc": "Goods issue without reservation reference (movement type 261)",
    "longDesc": "You enter this GI without reference to a reservation",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "goods-issue",
    "grouping": "Control",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OPKA",
        "desc": "Define Default Movement Types",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Default Movement Types for Reservations"
      },
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BADI for unplanned goods issue"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e2t8p5r0-6w3t-4s2q-n5r0-9w1r4q6t3w0x"
  },
  {
    "id": "backflush",
    "module": "pp",
    "element": "bp",
    "name": "Backflush",
    "desc": "Automatic goods issue triggered by confirmation",
    "longDesc": "Material consumption is posted automatically during confirmation",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "confirmation",
    "grouping": "Control",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OPK3",
        "desc": "Define Backflush Indicator",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Backflush"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AFRU0001",
        "desc": "Backflush Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f3u9q6s1-7x4u-4t3r-o6s1-0x2s5r7u4x1y"
  },
  {
    "id": "goods-receipt",
    "module": "pp",
    "element": "bp",
    "name": "Goods Receipt",
    "desc": "Receive finished goods from production order",
    "longDesc": "Goods receipt increases stock quantity at standard cost",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Control",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "MKPF",
      "MSEG"
    ],
    "cfg": [
      {
        "tcode": "OPK3",
        "desc": "Define Goods Movement Type",
        "path": "Production → Shop Floor Control → Master Data → Goods Movement → Define Goods Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MB_MIGO_BADI",
        "desc": "BADI for production goods receipt"
      },
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for order GR"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a4v0r7t2-8y5v-4u4s-p7t2-1y3t6s8v5y2z"
  },
  {
    "id": "availability-check",
    "module": "pp",
    "element": "bp",
    "name": "Availability Check",
    "desc": "Check material and capacity availability",
    "longDesc": "Availability check during release ensures required materials are available",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "order-release",
    "grouping": "Control",
    "tcode": [
      "CO09"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVZ9",
        "desc": "Define Checking Groups",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Configure Availability Check → Define Checking Groups"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MDLB0010",
        "desc": "Availability Check"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b5w1s8u3-9z6w-4v5t-q8u3-2z4u7t9w6z3a"
  },
  {
    "id": "crp",
    "module": "pp",
    "element": "bp",
    "name": "Capacity Requirements Planning (CRP)",
    "desc": "Analysis and leveling of work center capacity requirements",
    "longDesc": "Calculates capacity requirements from planned/process/production orders",
    "subModule": "PP-CRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "CM01",
      "CM25"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OP12",
        "desc": "Define Capacity Planning Profile",
        "path": "Production → Capacity Planning → Define Capacity Planning Profile"
      },
      {
        "tcode": "OP40",
        "desc": "Define Leveling Strategy",
        "path": "Production → Capacity Planning → Capacity Leveling → Maintain Strategy Profiles"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CAP00001",
        "desc": "Capacity Planning"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c6x2t9v4-0a7x-4w6u-r9v4-3a5v8u0x7a4b"
  },
  {
    "id": "long-term-planning-ltp",
    "module": "pp",
    "element": "bp",
    "name": "Long-term Planning LTP",
    "desc": "Simulate long-term material and capacity requirements",
    "longDesc": "LTP uses planned independent requirements from S&OP to simulate procurement and capacity needs over extended horizons without affecting operative MRP",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "MS38",
        "desc": "Define Planning Scenario",
        "path": "Production → Material Requirements Planning → Long-Term Planning → Define Planning Scenario"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7y3u0w5-1b8y-4x7v-s0w5-4b6w9v1y8b5c"
  },
  {
    "id": "planning-scenario",
    "module": "pp",
    "element": "bp",
    "name": "Planning Scenario",
    "desc": "Define LTP planning scenario parameters",
    "longDesc": "Planning scenario defines which plant, materials and PIR versions are included in the simulation run",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "2",
    "parentID": "long-term-planning-ltp",
    "grouping": "Planning",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8z4v1x6-2c9z-4y8w-t1x6-5c7x0w2z9c6d"
  },
  {
    "id": "simulative-mrp",
    "module": "pp",
    "element": "bp",
    "name": "Simulative MRP",
    "desc": "Run simulative MRP within planning scenario",
    "longDesc": "Executes MRP in simulation mode using planning scenario data; results do not affect operative planning",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "2",
    "parentID": "long-term-planning-ltp",
    "grouping": "Planning",
    "tcode": [
      "MS02"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9a5w2y7-3d0a-4z9x-u2y7-6d8y1x3a0d7e"
  },
  {
    "id": "rework-processing",
    "module": "pp",
    "element": "bp",
    "name": "Rework Processing",
    "desc": "Handle defective production via rework orders",
    "longDesc": "Rework order created from original production order to process defective items. Rework costs collected on rework order and settled separately",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "order-creation",
    "grouping": "Control",
    "tcode": [
      "CO01",
      "CO13"
    ],
    "table": [
      "AUFK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0b6x3z8-4e1b-4a0y-v3z8-7e9z0y4b1e8f"
  },
  {
    "id": "collective-order-processing",
    "module": "pp",
    "element": "bp",
    "name": "Collective Order Processing",
    "desc": "Linked production orders across BOM levels",
    "longDesc": "Header and component orders linked via collective order. Goods receipt of component automatically goods issues to header order",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "order-creation",
    "grouping": "Control",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1c7y4a9-5f2c-4b1z-w4a9-8f0a1z5c2f9g"
  },
  {
    "id": "order-status",
    "module": "pp",
    "element": "bp",
    "name": "Technical Completion (TECO)",
    "desc": "Technically complete production order for cost settlement",
    "longDesc": "Sets order status to TECO, deleting open reservations and capacity requirements. Required before final variance calculation and settlement",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "2",
    "parentID": "order-creation",
    "grouping": "Control",
    "tcode": [
      "CO02"
    ],
    "table": [
      "AUFK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2d8z5b0-6g3d-4c2a-x5b0-9g1b2a6d3g0h"
  },
  {
    "id": "material",
    "module": "pp",
    "element": "md",
    "name": "Material (MRP/Work Scheduling)",
    "desc": "Material master data for MRP and scheduling",
    "longDesc": "PP uses MRP view and Work Scheduling view. Controls MRP type, lot size, procurement type",
    "subModule": "PP-MRP",
    "refModule": "mm",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MM01"
    ],
    "table": [
      "MARA",
      "MARC",
      "MBEW"
    ],
    "cfg": [
      {
        "tcode": "OMI4",
        "desc": "Define MRP Type",
        "path": "Production Planning → MRP → Master Data → Define MRP Types"
      },
      {
        "tcode": "OMI8",
        "desc": "Define MRP Controller",
        "path": "Production Planning → MRP → Master Data → Define MRP Controllers"
      },
      {
        "tcode": "OPPR",
        "desc": "Define MRP Group",
        "path": "Production Planning → MRP → Master Data → Define MRP Groups"
      },
      {
        "tcode": "OLMS",
        "desc": "Define Lot Size Procedure",
        "path": "Production Planning → MRP → Planning → Define Lot Size Procedures"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3e9a6c1-7h4e-4d3b-y6c1-0h2c3b7e4h1i"
  },
  {
    "id": "bom",
    "module": "pp",
    "element": "md",
    "name": "Bill of Material (BOM)",
    "desc": "Product structure and components",
    "longDesc": "Multi-level BOM explodes via CS01/CS11. BOM alternative (OPR7) controls component selection. BOM usage (OS27) determines where BOM is valid: production, engineering, costing, etc",
    "subModule": "PP-BD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CS01"
    ],
    "table": [
      "MAST",
      "STPO"
    ],
    "cfg": [
      {
        "tcode": "OS27",
        "desc": "Define BOM Usage",
        "path": "Production → Basic Data → Bill of Material → BOM Usage"
      },
      {
        "tcode": "OPRM",
        "desc": "Define Alternative BOM",
        "path": "Production → Basic Data → Bill of Material → Alternative BOM"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "BOM_UPDATE",
        "desc": "BADI for BOM update processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4f0b7d2-8i5f-4e4c-z7d2-1i3d4c8f5i2j"
  },
  {
    "id": "work-center-resource",
    "module": "pp",
    "element": "md",
    "name": "Work Center / Resource",
    "desc": "Work center (discrete) or resource (process)",
    "longDesc": "Work center assigned to Cost Center (CRHD-KOSTL). Contains capacity data (CRHD), formulas for scheduling (CRCO-KAPAZ), and cost rate for labor/machine. Control key (CRCO-STEUS) determines confirmation and capacity planning",
    "subModule": "PP-BD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CR01",
      "CRC1"
    ],
    "table": [
      "CRHD",
      "KAKO"
    ],
    "cfg": [
      {
        "tcode": "OP08",
        "desc": "Define Work Center/Resource Category",
        "path": "Production → Basic Data → Work Center → Define Work Center Categories"
      },
      {
        "tcode": "OP21",
        "desc": "Define Scheduling Formula",
        "path": "Production → Basic Data → Work Center → Define Work Center Formulas"
      },
      {
        "tcode": "OP12",
        "desc": "Define Capacity Planning Profile",
        "path": "Production → Capacity Planning → Define Capacity Planning Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CR000001",
        "desc": "Work center enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f5g1c8e3-9j6g-4f5d-a8e3-2j4e5d9g6j3k"
  },
  {
    "id": "routing-master-recipe",
    "module": "pp",
    "element": "md",
    "name": "Routing / Master Recipe",
    "desc": "Routing (discrete) or master recipe (process)",
    "longDesc": "Task list linked to Material via MAPL. Operations (PLKO/PLPO) contain work center, control key, standard values for time and quantities. Routing alternative controls operation selection",
    "subModule": "PP-BD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CA01",
      "C201"
    ],
    "table": [
      "MAPL",
      "PLKO",
      "PLPO"
    ],
    "cfg": [
      {
        "tcode": "OPKC",
        "desc": "Define Task List Type",
        "path": "Production → Basic Data → Routing → Define Task List Types"
      },
      {
        "tcode": "OPL1",
        "desc": "Define Operation/Phase Control Key",
        "path": "Production → Basic Data → Routing → Define Operation Control Key"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CA01_ROUTING",
        "desc": "User Exit for routing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6h2d9f4-0k7h-4g6e-b9f4-3k5f6e0h7k4l"
  },
  {
    "id": "production-version",
    "module": "pp",
    "element": "md",
    "name": "Production Version",
    "desc": "Links BOM and Routing/Master Recipe; mandatory in S/4HANA for order creation",
    "longDesc": "Links BOM alternative with Routing group via MKAL. Valid from/to dates and lot size range control production version selection. In S/4HANA, Production Version is mandatory for all order types — orders cannot be created without a valid production version assigned to the material",
    "subModule": "PP-BD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "C223"
    ],
    "table": [
      "MKAL"
    ],
    "cfg": [
      {
        "tcode": "OPV1",
        "desc": "Define Production Version Profile",
        "path": "Production → Master Data → Production Version → Determine Default Production Version"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7i3e0g5-1l8i-4h7f-c0g5-4l6g7f1i8l5m"
  },
  {
    "id": "plant",
    "module": "pp",
    "element": "os",
    "name": "Plant",
    "desc": "Production plant",
    "longDesc": "A Plant is assigned to one Company Code. Multiple Plants can belong to the same Company Code. Plant is the MRP area for production planning",
    "subModule": "PP-BD",
    "refModule": "mm",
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
        "path": "Enterprise Structure → Definition → Logistics - General → Define, Copy, Delete Plant"
      },
      {
        "tcode": "OX18",
        "desc": "Assign Plant to Company Code",
        "path": "Enterprise Structure → Assignment → Logistics - General → Assign Plant to Company Code"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8j4f1h6-2m9j-4i8g-d1h6-5m7h8g2j9m6n"
  },
  {
    "id": "storage-location",
    "module": "pp",
    "element": "os",
    "name": "Storage Location",
    "desc": "Inventory storage point within a plant",
    "longDesc": "A Storage Location belongs to a Plant. Used in PP for staging areas and production supply",
    "subModule": "PP-BD",
    "refModule": "mm",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OX09"
    ],
    "table": [
      "T001L"
    ],
    "cfg": [
      {
        "tcode": "OX09",
        "desc": "Define Storage Location",
        "path": "Enterprise Structure → Definition → Logistics - General → Define Storage Location"
      },
      {
        "tcode": "OX10",
        "desc": "Assign Storage Location to Plant",
        "path": "Enterprise Structure → Assignment → Logistics - General → Assign Storage Location to Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9k5g2i7-3n0k-4j9h-e2i7-6n8i9h3k0n7o"
  },
  {
    "id": "mrp-area",
    "module": "pp",
    "element": "os",
    "name": "MRP Area",
    "desc": "MRP planning scope",
    "longDesc": "An MRP Area is assigned to a Plant or to a Storage Location within a Plant. Used to run MRP separately for specific stock segments",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OMD1"
    ],
    "table": [
      "MDVL"
    ],
    "cfg": [
      {
        "tcode": "OMD1",
        "desc": "Define MRP Area",
        "path": "Production Planning → MRP → Master Data → Define MRP Areas"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0l6h3j8-4o1l-4k0i-f3j8-7o9j0i4l1o8p"
  },
  {
    "id": "cm01",
    "module": "pp",
    "element": "ra",
    "name": "Capacity Evaluation",
    "desc": "Work center capacity load analysis",
    "longDesc": "",
    "subModule": "PP-CRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "CM01"
    ],
    "table": [
      "KBED",
      "CRHD"
    ],
    "cfg": [
      {
        "tcode": "OP12",
        "desc": "Define Capacity Planning Profile",
        "path": "Production → Capacity Planning → Define Capacity Planning Profile"
      },
      {
        "tcode": "OP13",
        "desc": "Define Capacity Category",
        "path": "Production → Capacity Planning → Define Capacity Category"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1m7i4k9-5p2m-4l1j-g4k9-8p0k1j5m2p9q"
  },
  {
    "id": "cofc",
    "module": "pp",
    "element": "ra",
    "name": "Confirmation Errors",
    "desc": "Failed confirmations processing",
    "longDesc": "",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "COFC"
    ],
    "table": [
      "AFRU"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2n8j5l0-6q3n-4m2k-h5l0-9q1l2k6n3q0r"
  },
  {
    "id": "cogi",
    "module": "pp",
    "element": "ra",
    "name": "Goods Issue Errors",
    "desc": "Failed goods issues processing",
    "longDesc": "",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "COGI"
    ],
    "table": [
      "MSEG"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3o9k6m1-7r4o-4n3l-i6m1-0r2m3l7o4r1s"
  },
  {
    "id": "co24",
    "module": "pp",
    "element": "ra",
    "name": "Missing Parts List",
    "desc": "Component shortage analysis",
    "longDesc": "",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "CO24"
    ],
    "table": [
      "RESB"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4p0l7n2-8s5p-4o4m-j7n2-1s3n4m8p5s2t"
  },
  {
    "id": "kkbc_ord",
    "module": "pp",
    "element": "ra",
    "name": "Production Order Cost Analysis",
    "desc": "Actual vs target cost breakdown",
    "longDesc": "",
    "subModule": "CO-PC",
    "refModule": "co",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "KKBC_ORD"
    ],
    "table": [
      "AUFK",
      "AFKO",
      "COEP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5q1m8o3-9t6q-4p5n-k8o3-2t4o5n9q6t3u"
  },
  {
    "id": "coois",
    "module": "pp",
    "element": "ra",
    "name": "Production Order Information System",
    "desc": "Collective display of production orders",
    "longDesc": "",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "COOIS"
    ],
    "table": [
      "AUFK",
      "AFKO",
      "JEST"
    ],
    "cfg": [
      {
        "tcode": "OPCO",
        "desc": "Define Order Information System Profile",
        "path": "Production → Plant Data Collection → Order Information System → Define Profile"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6r2n9p4-0u7r-4q6o-l9p4-3u5p6o0r7u4v"
  },
  {
    "id": "md04",
    "module": "pp",
    "element": "ra",
    "name": "Stock/Requirements List",
    "desc": "Real‑time stock and MRP elements",
    "longDesc": "",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "MD04"
    ],
    "table": [
      "RESB",
      "PLAF",
      "MDEZ"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7s3o0q5-1v8s-4r7p-m0q5-4v6q7p1s8v5w"
  },
  {
    "id": "planned-order",
    "module": "pp",
    "element": "td",
    "name": "Planned Order",
    "desc": "MRP-generated production proposal",
    "longDesc": "Contains planned quantity and dates. Can be converted into a production order",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MD13"
    ],
    "table": [
      "PLAF"
    ],
    "cfg": [
      {
        "tcode": "OPPQ",
        "desc": "Define Conversion Parameters",
        "path": "Production → MRP → MRP-MRP-Based Production → Planned Order → Conversion"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MRP00001",
        "desc": "Planned Order Document"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a8t4p1r6-2w9t-4s8q-n1r6-5w7r8q2t9w6x"
  },
  {
    "id": "production-order-process-order",
    "module": "pp",
    "element": "td",
    "name": "Production Order / Process Order",
    "desc": "Production order (discrete) or process order (PP‑PI)",
    "longDesc": "Created by converting a planned order or manually. Used to execute production",
    "subModule": "PP-SFC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CO03",
      "COR3"
    ],
    "table": [
      "AUFK",
      "AFKO"
    ],
    "cfg": [
      {
        "tcode": "OPJH",
        "desc": "Define Order Type",
        "path": "Production → Shop Floor Control → Master Data → Define Production Order Types"
      },
      {
        "tcode": "OPKP",
        "desc": "Define Production Scheduling Profile",
        "path": "Production → Shop Floor Control → Master Data → Define Production Scheduling Profile"
      },
      {
        "tcode": "OKO6",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Settlement → Define Settlement Profiles"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "WORKORDER_UPDATE",
        "desc": "BADI for Work Order - CREATE/MODIFY/BEFORE_UPDATE methods"
      },
      {
        "type": "SMOD",
        "name": "AFRU0001",
        "desc": "Confirmation Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b9u5q2s7-3x0u-4t9r-o2s7-6x8s9r3u0x7y"
  },
  {
    "id": "confirmation-document",
    "module": "pp",
    "element": "td",
    "name": "Confirmation Document",
    "desc": "Document recording production order confirmations",
    "longDesc": "Confirmation Document records the confirmation of work performed on a production order, including actual quantities, activities, and duration. It updates order status and posts costs.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CO11N",
      "CO13",
      "CO14"
    ],
    "table": [
      "AFRU"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0v6r3t8-4y1v-4u0s-p3t8-7y9t0s4v1y8z"
  },
  {
    "id": "sd-pp-demand-passing",
    "module": "sd-pp",
    "element": "ip",
    "name": "Demand Passing",
    "desc": "Sales order requirements transfer to PP as planned independent requirements or production orders",
    "longDesc": "Make-to-order (MTO) scenario: VA01 creates sales order, system generates PIR or direct production order based on planning strategy",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "PP Integration",
    "tcode": [
      "VA01",
      "MD04",
      "MD61"
    ],
    "table": [
      "VBAP",
      "VBEP",
      "PBIM"
    ],
    "cfg": [
      {
        "tcode": "OPP6",
        "desc": "Define Planning Strategy",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Planning Strategies"
      },
      {
        "tcode": "OPPH",
        "desc": "Define Strategy Group",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Strategy Groups"
      },
      {
        "tcode": "OMIQ",
        "desc": "Define Consumption Mode",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Consumption"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "SD_SOURCING",
        "desc": "BADI for demand passing to PP"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d1w7s4u9-5z2w-4v1t-q4u9-8z0u1t5w2z9a"
  },
  {
    "id": "gl-posting",
    "module": "fi",
    "element": "bp",
    "name": "G/L Posting",
    "desc": "Manual posting to general ledger accounts",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "GL",
    "tcode": [
      "FB50"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OBA7",
        "desc": "Define Document Types",
        "path": "Financial Accounting → Financial Accounting Global Settings → Document → Document Types → Define Document Types"
      },
      {
        "tcode": "OB41",
        "desc": "Define Posting Keys",
        "path": "Financial Accounting → Financial Accounting Global Settings → Document → Posting Keys → Define Posting Keys"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RFAVIS01",
        "desc": "Document Change Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e2x8t5v0-6a3x-4w2u-r5v0-9a1v2w6x3a0b"
  },
  {
    "id": "gl-periodic-processing",
    "module": "fi",
    "element": "bp",
    "name": "Periodic Processing",
    "desc": "Accruals, interest calculation, and recurring entries",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "GL",
    "tcode": [
      "F.81",
      "F.56"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OB84",
        "desc": "Define Document Types for Recurring Entries",
        "path": "Financial Accounting → Financial Accounting Global Settings → Document → Recurring Entry → Define Document Types for Recurring Entries"
      },
      {
        "tcode": "OAAO",
        "desc": "Define Accrual Engine Rules",
        "path": "Financial Accounting → General Ledger → Periodic Processing → Accruals"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RGBR0001",
        "desc": "Periodic Processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f3y9u6w1-7b4y-4x3v-s6w1-0b2w3v7y4b1c"
  },
  {
    "id": "gl-foreign-currency-valuation",
    "module": "fi",
    "element": "bp",
    "name": "Foreign Currency Valuation",
    "desc": "Valuation of foreign currency balances",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "GL",
    "tcode": [
      "FAGL_FCV",
      "F.05"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OBBU",
        "desc": "Define Valuation Methods",
        "path": "Financial Accounting → General Ledger → Business Transactions → Foreign Currency Valuation → Define Valuation Methods"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "FAGL_FCV",
        "desc": "Foreign Currency Valuation BADI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a4z0v7x2-8c5z-4y4w-t7x2-1c3x4w8z5c2d"
  },
  {
    "id": "gl-balance-carryforward",
    "module": "fi",
    "element": "bp",
    "name": "Balance Carryforward",
    "desc": "Carry forward balances to next fiscal year",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "GL",
    "tcode": [
      "FAGLGVTR"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OB53",
        "desc": "Define Retained Earnings Account",
        "path": "Financial Accounting → General Ledger → Master Records → G/L Accounts → Define Retained Earnings Account"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "FAGL_GLVTR",
        "desc": "Balance carryforward enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b5a1w8y3-9d6a-4z5x-u8y3-2d4y5x9a6d3e"
  },
  {
    "id": "gl-closing",
    "module": "fi",
    "element": "bp",
    "name": "Period-End Closing",
    "desc": "Period-end closing activities for General Ledger",
    "longDesc": "",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "GL",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OB52",
        "desc": "Open/Close Posting Periods",
        "path": "Financial Accounting → Financial Accounting Global Settings → Posting Periods → Open and Close Posting Periods"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RGBS0001",
        "desc": "Period Closing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c6b2x9z4-0e7b-4a6y-v9z4-3e5z6y0b7e4f"
  },
  {
    "id": "credit-management",
    "module": "fi",
    "element": "bp",
    "name": "Credit Management",
    "desc": "Monitor and control customer credit limits",
    "longDesc": "",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AR",
    "tcode": [
      "FD32"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OB45",
        "desc": "Define Credit Control Area",
        "path": "Financial Accounting → Accounts Receivable → Credit Management → Credit Control Area → Define Credit Control Area"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "FI_LC_0100",
        "desc": "Credit Management"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d7c3y0a5-1f8c-4b7z-w0a5-4f6a7z1c8f5g"
  },
  {
    "id": "customer-invoice",
    "module": "fi",
    "element": "bp",
    "name": "Customer Invoice",
    "desc": "Post customer invoice",
    "longDesc": "",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AR",
    "tcode": [
      "FB70"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VKOA",
        "desc": "Revenue Account Determination",
        "path": "Sales and Distribution → Billing → Billing → Revenue Account Determination → Maintain Pricing Account Determination"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RFAVIS01",
        "desc": "Customer Invoice Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e8d4z1b6-2g9d-4c8a-x1b6-5g7b8a2d9g6h"
  },
  {
    "id": "incoming-payment",
    "module": "fi",
    "element": "bp",
    "name": "Incoming Payment",
    "desc": "Post incoming customer payment",
    "longDesc": "",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AR",
    "tcode": [
      "F-28"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "FI12",
        "desc": "Define House Banks",
        "path": "Financial Accounting → General Ledger → Business Transactions → House Banks → Edit House Banks"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "F110_USEREXIT1",
        "desc": "Payment program enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f9e5a2c7-3h0e-4d9b-y2c7-6h8c9b3e0h7i"
  },
  {
    "id": "vendor-invoice",
    "module": "fi",
    "element": "bp",
    "name": "Vendor Invoice",
    "desc": "Post vendor invoice",
    "longDesc": "",
    "subModule": "FI-AP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AP",
    "tcode": [
      "FB60"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Invoice Verification Settings",
        "path": "Materials Management → Logistics Invoice Verification → Incoming Invoice → Define Attributes"
      }
    ],
    "enh": [
      {
        "type": "SE19",
        "name": "MRM_ERS_HDAT_MODIFY",
        "desc": "BADI for invoice header modification"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a0f6b3d8-4i1f-4e0c-z3d8-7i9d0c4f1i8j"
  },
  {
    "id": "outgoing-payment",
    "module": "fi",
    "element": "bp",
    "name": "Outgoing Payment",
    "desc": "Post outgoing vendor payment",
    "longDesc": "",
    "subModule": "FI-AP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AP",
    "tcode": [
      "F-53",
      "F110"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "FI12",
        "desc": "Define House Banks",
        "path": "Financial Accounting → General Ledger → Business Transactions → House Banks → Edit House Banks"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "F110_USEREXIT1",
        "desc": "Payment program enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b1g7c4e9-5j2g-4f1d-a4e9-8j0e1d5g2j9k"
  },
  {
    "id": "dunning",
    "module": "fi",
    "element": "bp",
    "name": "Dunning Processing",
    "desc": "Run dunning program to send payment reminders to customers",
    "longDesc": "",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AR",
    "tcode": [
      "F150"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OBVU",
        "desc": "Define Dunning Procedures",
        "path": "Financial Accounting → Accounts Receivable → Dunning → Define Dunning Procedures"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "F150_USEREXIT",
        "desc": "Dunning Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c2h8d5f0-6k3h-4g2e-b5f0-9k1f2e6h3k0l"
  },
  {
    "id": "bank-reconciliation",
    "module": "fi",
    "element": "bp",
    "name": "Bank Reconciliation",
    "desc": "Reconcile bank statements with bank G/L accounts",
    "longDesc": "",
    "subModule": "FI-BL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "BL",
    "tcode": [
      "FF67"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "FI12",
        "desc": "Define House Banks",
        "path": "Financial Accounting → General Ledger → Business Transactions → House Banks → Edit House Banks"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "FF68_USEREXIT",
        "desc": "Bank Reconciliation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d3i9e6g1-7l4i-4h3f-c6g1-0l2g3f7i4l1m"
  },
  {
    "id": "asset-accounting",
    "module": "fi",
    "element": "bp",
    "name": "Asset Accounting",
    "desc": "Asset Accounting master process",
    "longDesc": "",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "AA",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OABD",
        "desc": "Define Asset Classes",
        "path": "Financial Accounting → Asset Accounting → Organizational Structures → Asset Classes → Define Asset Classes"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AA200001",
        "desc": "Asset Accounting Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4j0f7h2-8m5j-4i4g-d7h2-1m3h4g8j5m2n"
  },
  {
    "id": "asset-acquisition",
    "module": "fi",
    "element": "bp",
    "name": "Asset Acquisition",
    "desc": "Capitalization of fixed assets",
    "longDesc": "",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "2",
    "parentID": "asset-accounting",
    "grouping": "AA",
    "tcode": [
      "AS01",
      "AB01"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "AS01",
        "desc": "Create Asset",
        "path": "Financial Accounting → Asset Accounting → Master Data → Create Asset"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AA200001",
        "desc": "Asset Acquisition"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f5k1g8i3-9n6k-4j5h-e8i3-2n4i5h9k6n3o"
  },
  {
    "id": "depreciation",
    "module": "fi",
    "element": "bp",
    "name": "Depreciation Run",
    "desc": "Periodic depreciation posting",
    "longDesc": "",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "2",
    "parentID": "asset-accounting",
    "grouping": "AA",
    "tcode": [
      "AFAB"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "AFAMA",
        "desc": "Define Depreciation Areas",
        "path": "Financial Accounting → Asset Accounting → Master Data → Depreciation Areas → Define Depreciation Areas"
      },
      {
        "tcode": "OABW",
        "desc": "Define Depreciation Keys",
        "path": "Financial Accounting → Asset Accounting → Valuation → Determine Depreciation Keys"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AA200001",
        "desc": "Depreciation Run"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6l2h9j4-0o7l-4k6i-f9j4-3o5j6i0l7o4p"
  },
  {
    "id": "asset-retirement",
    "module": "fi",
    "element": "bp",
    "name": "Asset Retirement",
    "desc": "Asset disposal through sale or scrapping",
    "longDesc": "",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "2",
    "parentID": "asset-accounting",
    "grouping": "AA",
    "tcode": [
      "ABAON"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "ABAON",
        "desc": "Asset Retirement",
        "path": "Financial Accounting → Asset Accounting → Transactions → Retirement"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AA200001",
        "desc": "Asset Retirement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b7m3i0k5-1p8m-4l7j-g0k5-4p6k7j1m8p5q"
  },
  {
    "id": "inquiry-processing",
    "module": "sd",
    "element": "bp",
    "name": "Inquiry Processing",
    "desc": "Handle customer inquiries",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA11"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Document Types for Inquiries",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60F0001",
        "desc": "SD User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c8n4j1l6-2q9n-4m8k-h1l6-5q7l8k2n9q6r"
  },
  {
    "id": "quotation-processing",
    "module": "sd",
    "element": "bp",
    "name": "Quotation Processing",
    "desc": "Create binding quotations",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA21"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Document Types for Quotations",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60F0001",
        "desc": "SD User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d9o5k2m7-3r0o-4n9l-i2m7-6r8m9l3o0r7s"
  },
  {
    "id": "sales-order-processing",
    "module": "sd",
    "element": "bp",
    "name": "Sales Order Processing",
    "desc": "Create and process sales orders",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA01",
      "VA02"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Order Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      },
      {
        "tcode": "VOV6",
        "desc": "Define Item Categories",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Item → Define Item Categories"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60F0001",
        "desc": "SD User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e0p6l3n8-4s1p-4o0m-j3n8-7s9n0m4p1s8t"
  },
  {
    "id": "pricing-determination",
    "module": "sd",
    "element": "bp",
    "name": "Pricing Determination",
    "desc": "Determine prices using condition technique",
    "longDesc": "",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "2",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [
      "VK11"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "V/06",
        "desc": "Define Condition Types",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Condition Types"
      },
      {
        "tcode": "V/08",
        "desc": "Define Pricing Procedures",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Pricing Procedures"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60F0001",
        "desc": "Pricing User Exit"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f1q7m4o9-5t2q-4p1n-k4o9-8t0o1n5q2t9u"
  },
  {
    "id": "availability-check",
    "module": "sd",
    "element": "bp",
    "name": "Availability Check (ATP)",
    "desc": "Check material availability",
    "longDesc": "",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "2",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [
      "CO09"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVZ9",
        "desc": "Define Checking Groups",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Configure Availability Check → Define Checking Groups"
      },
      {
        "tcode": "OVZ8",
        "desc": "Define Checking Rules",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Configure Availability Check → Define Checking Rules"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "LE_SHP_DELIVERY_PROC",
        "desc": "Availability Check BADI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a2r8n5p0-6u3r-4q2o-l5p0-9u1p2o6r3u0v"
  },
  {
    "id": "rescheduling",
    "module": "sd",
    "element": "bp",
    "name": "Rescheduling",
    "desc": "?",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "2",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [
      "V_V2"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVLI",
        "desc": "Define Item Category Determination for Deliveries",
        "path": "Logistics Execution → Shipping → Deliveries → Define Item Category Determination"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3s9o6q1-7v4s-4r3p-m6q1-0v2q3p7s4v1w"
  },
  {
    "id": "credit-check",
    "module": "sd",
    "element": "bp",
    "name": "Credit Check",
    "desc": "?",
    "longDesc": "",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "2",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [
      "FD32"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVAK",
        "desc": "Define Automatic Credit Control",
        "path": "Sales and Distribution → Basic Functions → Credit Management → Define Automatic Credit Control"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4t0p7r2-8w5t-4s4q-n7r2-1w3r4q8t5w2x"
  },
  {
    "id": "outbound-delivery-processing",
    "module": "sd",
    "element": "bp",
    "name": "Outbound Delivery Processing",
    "desc": "Create and process outbound deliveries",
    "longDesc": "",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VL01N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVL8",
        "desc": "Define Delivery Types",
        "path": "Logistics Execution → Shipping → Deliveries → Define Delivery Types"
      },
      {
        "tcode": "OVLI",
        "desc": "Define Item Category Determination for Deliveries",
        "path": "Logistics Execution → Shipping → Deliveries → Define Item Category Determination"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "VL01N_PICKING",
        "desc": "Picking Enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d5u1q8s3-9x6u-4t5r-o8s3-2x4s5r9u6x3y"
  },
  {
    "id": "picking",
    "module": "sd",
    "element": "bp",
    "name": "Picking",
    "desc": "Creation of picking lists and warehouse tasks",
    "longDesc": "",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "2",
    "parentID": "outbound-delivery-processing",
    "grouping": "",
    "tcode": [
      "VL01N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "LS26",
        "desc": "Define Picking Type",
        "path": "Warehouse Management → Define Picking Type"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "VL01N_PICKING",
        "desc": "User Exit for picking processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e6v2r9t4-0y7v-4u6s-p9t4-3y5t6s0v7y4z"
  },
  {
    "id": "packing",
    "module": "sd",
    "element": "bp",
    "name": "Packing",
    "desc": "Pack goods into handling units",
    "longDesc": "",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "2",
    "parentID": "outbound-delivery-processing",
    "grouping": "",
    "tcode": [
      "VL01N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "PKMC",
        "desc": "Define Packing Material Type",
        "path": "Logistics Execution → Shipping → Packing → Define Packing Material Type"
      },
      {
        "tcode": "VHU",
        "desc": "Define Handling Unit Types",
        "path": "Logistics Execution → Shipping → Handling Unit → Define Handling Unit Types"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "VL01N_PACKING",
        "desc": "User Exit for packing enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f7w3s0u5-1z8w-4v7t-q0u5-4z6u7t1w8z5a"
  },
  {
    "id": "goods-issue",
    "module": "sd",
    "element": "bp",
    "name": "Goods Issue",
    "desc": "Post goods issue from delivery (movement type 601)",
    "longDesc": "",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "2",
    "parentID": "outbound-delivery-processing",
    "grouping": "",
    "tcode": [
      "VL02N"
    ],
    "table": [],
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
        "desc": "BADI for goods movement - goods issue"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a8x4t1v6-2a9x-4w8u-r1v6-5a7v8u2x9a6b"
  },
  {
    "id": "billing-processing",
    "module": "sd",
    "element": "bp",
    "name": "Billing Processing",
    "desc": "Creation of billing documents",
    "longDesc": "",
    "subModule": "SD-BIL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VF01"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VKOA",
        "desc": "Revenue Account Determination",
        "path": "Sales and Distribution → Billing → Billing → Revenue Account Determination → Maintain Pricing Account Determination"
      },
      {
        "tcode": "OB40",
        "desc": "Assign Tax Codes",
        "path": "Sales and Distribution → Billing → Billing → Taxes → Assign Tax Codes"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RV60AFZZ",
        "desc": "User Exit for Billing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b9y5u2w7-3b0y-4x9v-s2w7-6b8w9v3y0b7c"
  },
  {
    "id": "billing-due-list",
    "module": "sd",
    "element": "bp",
    "name": "Billing Due List",
    "desc": "Process billing due list for deliveries or orders",
    "longDesc": "",
    "subModule": "SD-BIL",
    "refModule": "",
    "level": "2",
    "parentID": "billing-processing",
    "grouping": "",
    "tcode": [
      "VF04"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVL8",
        "desc": "Define Billing Due List Profile",
        "path": "Sales and Distribution → Billing → Billing → Billing Due List → Define Billing Due List Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60F0001",
        "desc": "User Exit for billing due list processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c0z6v3x8-4c1z-4y0w-t3x8-7c9x0w4z1c8d"
  },
  {
    "id": "billing-correction",
    "module": "sd",
    "element": "bp",
    "name": "Billing Correction",
    "desc": "Correct billing errors via credit/debit memo",
    "longDesc": "Process cancellations and credit/debit memos to correct billing mistakes",
    "subModule": "SD-BIL",
    "refModule": "",
    "level": "2",
    "parentID": "billing-processing",
    "grouping": "",
    "tcode": [
      "VF01",
      "VF04"
    ],
    "table": [
      "VBRK",
      "VBRP"
    ],
    "cfg": [
      {
        "tcode": "OVA7",
        "desc": "Define Credit Memo Types",
        "path": "Sales and Distribution → Billing → Credit Memo → Define Credit Memo Request Types"
      },
      {
        "tcode": "OVLX",
        "desc": "Define Debit Memo Types",
        "path": "Sales and Distribution → Billing → Debit Memo → Define Debit Memo Request Types"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "RV60BTTC",
        "desc": "Billing correction enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d1a7w4y9-5d2a-4z1x-u4y9-8d0y1x5a2d9e"
  },
  {
    "id": "returns-processing",
    "module": "sd",
    "element": "bp",
    "name": "Returns Processing",
    "desc": "Handle customer returns and complaints",
    "longDesc": "Process inbound returns, create return delivery, and credit memo for customer",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA01",
      "VL01N"
    ],
    "table": [
      "VBAK",
      "LIKP"
    ],
    "cfg": [
      {
        "tcode": "OVA7",
        "desc": "Define Return Order Types",
        "path": "Sales and Distribution → Shipping → Returns → Define Return Order Types"
      },
      {
        "tcode": "OVLZ",
        "desc": "Define Returns Management Settings",
        "path": "Logistics Execution → Shipping → Returns → Define Returns Management Settings"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2b8x5z0-6e3b-4a2y-v5z0-9e1z2y6b3e0f"
  },
  {
    "id": "special-sales-processing",
    "module": "sd",
    "element": "bp",
    "name": "Special Sales Processing",
    "desc": "Non-standard sales order processing",
    "longDesc": "Covers consignment sales, third-party order processing, and intercompany sales scenarios",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3c9y6a1-7f4c-4b3z-w6a1-0f2a3z7c4f1g"
  },
  {
    "id": "consignment-processing",
    "module": "sd",
    "element": "bp",
    "name": "Consignment Processing",
    "desc": "Sales from consignment stock at customer site",
    "longDesc": "Four-step process: consignment fill-up (KB), consignment issue (KE), consignment pickup (KR), consignment return (KBRE)",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "2",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4d0z7b2-8g5d-4c4a-x7b2-1g3b4a8d5g2h"
  },
  {
    "id": "third-party-processing",
    "module": "sd",
    "element": "bp",
    "name": "Third-Party Processing",
    "desc": "Vendor ships directly to customer",
    "longDesc": "Sales order triggers purchase order to vendor. Vendor delivers directly to customer. Billing based on sales order",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "2",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5e1a8c3-9h6e-4d5b-y8c3-2h4c5b9e6h3i"
  },
  {
    "id": "intercompany-sales",
    "module": "sd",
    "element": "bp",
    "name": "Intercompany Sales",
    "desc": "Sales between company codes within corporate group",
    "longDesc": "Selling organization belongs to one company code, delivering plant belongs to another. Intercompany billing (IV) generated automatically",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "2",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6f2b9d4-0i7f-4e6c-z9d4-3i5d6c0f7i4j"
  },
  {
    "id": "settlement-management",
    "module": "sd",
    "element": "bp",
    "name": "Settlement Management",
    "desc": "Condition contract-based settlement",
    "longDesc": "Settlement Management replaces traditional rebates in S/4HANA. Condition contracts define terms and conditions for customer/vendor settlements",
    "subModule": "SD-AB",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "WCOCO",
        "desc": "Condition Contract",
        "path": "Sales and Distribution → Settlement Management → Condition Contract Management → Condition Contract"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7g3c0e5-1j8g-4f7d-a0e5-4j6e7d1g8j5k"
  },
  {
    "id": "condition-contract-management",
    "module": "sd",
    "element": "bp",
    "name": "Condition Contract Management",
    "desc": "Create and manage condition contracts",
    "longDesc": "Define settlement terms, business volume selection, and settlement dates in condition contracts",
    "subModule": "SD-AB",
    "refModule": "",
    "level": "2",
    "parentID": "settlement-management",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8h4d1f6-2k9h-4g8e-b1f6-5k7f8e2h9k6l"
  },
  {
    "id": "condition-contract-settlement",
    "module": "sd",
    "element": "bp",
    "name": "Condition Contract Settlement",
    "desc": "Execute settlement for condition contracts",
    "longDesc": "Settlement run creates credit memo or debit memo based on accumulated business volume and contract conditions",
    "subModule": "SD-AB",
    "refModule": "",
    "level": "2",
    "parentID": "settlement-management",
    "grouping": "",
    "tcode": [
      "WB2R"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9i5e2g7-3l0i-4h9f-c2g7-6l8g9f3i0l7m"
  },
  {
    "id": "material",
    "module": "sd",
    "element": "md",
    "name": "Material (Sales Views)",
    "desc": "Sales-specific material data",
    "longDesc": "Contains base unit of measure, delivery unit, pricing groups, and tax data for sales",
    "subModule": "SD-MD",
    "refModule": "mm",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MM01"
    ],
    "table": [
      "MARA",
      "MVKE"
    ],
    "cfg": [
      {
        "tcode": "V/40",
        "desc": "Define Material Groups",
        "path": "Sales and Distribution → Master Data → Conditions → Condition Groups for Material → Define Material Groups"
      },
      {
        "tcode": "OB40",
        "desc": "Assign Tax Codes",
        "path": "Sales and Distribution → Billing → Billing → Taxes → Assign Tax Codes"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0j6f3h8-4m1j-4i0g-d3h8-7m9h0i4j1m8n"
  },
  {
    "id": "customer",
    "module": "sd",
    "element": "md",
    "name": "Customer",
    "desc": "Data for sales and distribution",
    "longDesc": "Sales area data determines pricing procedure, shipping point determination, and billing type. General data in BP/BUT000, company code data for AR, sales area data (MVKE) for SD",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "BP"
    ],
    "table": [
      "BUT000"
    ],
    "cfg": [
      {
        "tcode": "BP",
        "desc": "Create Business Partner",
        "path": "Cross-Application Components → SAP Business Partner → Business Partner → Create Business Partner"
      },
      {
        "tcode": "OVF2",
        "desc": "Define Sales Area for Customer Master",
        "path": "Sales and Distribution → Master Data → Business Partners → Customer → Customer Master Data → Prepare Customer Master Data → Define Sales Areas"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1k7g4i9-5n2k-4j1h-e4i9-8n0i1h5k2n9o"
  },
  {
    "id": "condition-master",
    "module": "sd",
    "element": "md",
    "name": "Condition",
    "desc": "Repository for pricing condition records",
    "longDesc": "Condition records (KONP) store actual values for condition types. Accessed by access sequences in pricing procedure (V/06). Condition type determines calculation type (percentage, quantity, formula)",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VK11"
    ],
    "table": [
      "KONP"
    ],
    "cfg": [
      {
        "tcode": "V/06",
        "desc": "Define Condition Types",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Condition Types"
      },
      {
        "tcode": "V/07",
        "desc": "Define Access Sequences",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Access Sequences"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2l8h5j0-6o3l-4k2i-f5j0-9o1j2i6l3o0p"
  },
  {
    "id": "customer-material-info",
    "module": "sd",
    "element": "md",
    "name": "Customer-Material Info",
    "desc": "Customer-specific material reference",
    "longDesc": "Maps customer material number (KNMT-KDMAT) to internal material (KNMT-MATNR). Allows sales order to display customer-specific material ID. Used in SD document printing",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VD51"
    ],
    "table": [
      "KNMT",
      "MARA",
      "MARC",
      "MBEW"
    ],
    "cfg": [
      {
        "tcode": "OVS1",
        "desc": "Define Customer-Material Info",
        "path": "Sales and Distribution → Master Data → Conditions → Customer Material Info → Define Customer-Material Info"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3m9i6k1-7p4m-4l3j-g6k1-0p2k3j7m4p1q"
  },
  {
    "id": "sales-org",
    "module": "sd",
    "element": "os",
    "name": "Sales Organization",
    "desc": "Legal/strategic unit for selling",
    "longDesc": "Responsible for sales processes, pricing, and revenue reporting. Assigned to company code",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OVX1"
    ],
    "table": [
      "TVKO"
    ],
    "cfg": [
      {
        "tcode": "OVX1",
        "desc": "Define Sales Organization",
        "path": "Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Sales Organization"
      },
      {
        "tcode": "OVX3",
        "desc": "Assign Sales Org to Company Code",
        "path": "Enterprise Structure → Assignment → Sales and Distribution → Assign Sales Organization to Company Code"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4n0j7l2-8q5n-4m4k-h7l2-1q3l4k8n5q2r"
  },
  {
    "id": "distribution-channel",
    "module": "sd",
    "element": "os",
    "name": "Distribution Channel",
    "desc": "Route to market for products",
    "longDesc": "Used in pricing, availability check, and reporting",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OVXA"
    ],
    "table": [
      "TVTW"
    ],
    "cfg": [
      {
        "tcode": "OVXA",
        "desc": "Define Distribution Channel",
        "path": "Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Distribution Channels"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5o1k8m3-9r6o-4n5l-i8m3-2r4m5l9o6r3s"
  },
  {
    "id": "division",
    "module": "sd",
    "element": "os",
    "name": "Division",
    "desc": "Product or service grouping",
    "longDesc": "Often corresponds to product lines. Used in pricing, reporting, and BOM determination",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OVXB"
    ],
    "table": [
      "TSPA"
    ],
    "cfg": [
      {
        "tcode": "OVXB",
        "desc": "Define Division",
        "path": "Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Divisions"
      },
      {
        "tcode": "OVXK",
        "desc": "Assign Division to Sales Area",
        "path": "Enterprise Structure → Assignment → Sales and Distribution → Assign Division to Sales Organization/Distribution Channel"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6p2l9n4-0s7p-4o6m-j9n4-3s5n6m0p7s4t"
  },
  {
    "id": "sales-office",
    "module": "sd",
    "element": "os",
    "name": "Sales Office",
    "desc": "Subdivision of sales organization",
    "longDesc": "Geographic or functional unit. Assigned to a sales area",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OVX5"
    ],
    "table": [
      "TVBUR"
    ],
    "cfg": [
      {
        "tcode": "OVX5",
        "desc": "Define Sales Office",
        "path": "Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Sales Office"
      },
      {
        "tcode": "OVXG",
        "desc": "Assign Sales Office to Sales Area",
        "path": "Enterprise Structure → Assignment → Sales and Distribution → Assign Sales Office to Sales Area"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7q3m0o5-1t8q-4p7n-k0o5-4t6o7n1q8t5u"
  },
  {
    "id": "sales-group",
    "module": "sd",
    "element": "os",
    "name": "Sales Group",
    "desc": "Subdivision of sales office",
    "longDesc": "Group of sales people. Assigned to a sales office",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OVX6"
    ],
    "table": [
      "TVKGR"
    ],
    "cfg": [
      {
        "tcode": "OVX6",
        "desc": "Define Sales Group",
        "path": "Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Sales Group"
      },
      {
        "tcode": "OVXH",
        "desc": "Assign Sales Group to Sales Office",
        "path": "Enterprise Structure → Assignment → Sales and Distribution → Assign Sales Group to Sales Office"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8r4n1p6-2u9r-4q8o-l1p6-5u7p8o2r9u6v"
  },
  {
    "id": "shipping-point",
    "module": "sd",
    "element": "os",
    "name": "Shipping Point",
    "desc": "Organizational unit for outbound delivery processing",
    "longDesc": "Responsible for scheduling deliveries, picking, packing, and goods issue",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OVXD"
    ],
    "table": [
      "TVST"
    ],
    "cfg": [
      {
        "tcode": "OVXD",
        "desc": "Define Shipping Point",
        "path": "Enterprise Structure → Definition → Logistics Execution → Define, Copy, Delete, Check Shipping Point"
      },
      {
        "tcode": "OVXF",
        "desc": "Assign Shipping Point to Plant",
        "path": "Enterprise Structure → Assignment → Logistics Execution → Assign Shipping Point to Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9s5o2q7-3v0s-4r9p-m2q7-6v8q9p3s0v7w"
  },
  {
    "id": "credit-control-area",
    "module": "sd",
    "element": "os",
    "name": "Credit Control Area",
    "desc": "Defines credit limits for customers",
    "longDesc": "Credit Control Area is an organizational unit in SAP that represents the area where credit management is carried out. It defines the credit limit for customers and is used to monitor credit exposure.",
    "subModule": "",
    "refModule": "fi",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "OB45"
    ],
    "table": [
      "T014"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0t6p3r8-4w1t-4s0q-n3r8-7w9r0q4t1w8x"
  },
  {
    "id": "loading-point",
    "module": "sd",
    "element": "os",
    "name": "Loading Point",
    "desc": "Sub-unit of Shipping Point for loading operations",
    "longDesc": "Loading Point is a subordinate organizational unit of a Shipping Point. It represents the exact location within a shipping point where goods are loaded onto vehicles for delivery.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1u7q4s9-5x2u-4t1r-o4s9-8x0s1r5u2x9y"
  },
  {
    "id": "transportation-planning-point",
    "module": "sd",
    "element": "os",
    "name": "Transportation Planning Point",
    "desc": "Organizational unit for transportation planning",
    "longDesc": "Transportation Planning Point is an organizational unit that groups together transportation planning activities. It is responsible for planning and monitoring shipments.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "TVM1",
      "TVM2"
    ],
    "table": [
      "TVST"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2v8r5t0-6y3v-4u2s-p5t0-9y1t2s6v3y0z"
  },
  {
    "id": "vf04",
    "module": "sd",
    "element": "ra",
    "name": "Billing Due List",
    "desc": "Orders/deliveries ready for billing",
    "longDesc": "",
    "subModule": "SD-BIL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "VF04"
    ],
    "table": [
      "VBRK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3w9s6u1-7z4w-4v3t-q6u1-0z2u3t7w4z1a"
  },
  {
    "id": "vl06o",
    "module": "sd",
    "element": "ra",
    "name": "Outbound Delivery Monitor",
    "desc": "Delivery execution monitoring",
    "longDesc": "",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "VL06O"
    ],
    "table": [
      "LIKP",
      "LIPS"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4x0t7v2-8a5x-4w4u-r7v2-1a3v4u8x5a2b"
  },
  {
    "id": "va05",
    "module": "sd",
    "element": "ra",
    "name": "Sales Order List",
    "desc": "Sales order monitoring list",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "VA05"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5y1u8w3-9b6y-4x5v-s8w3-2b4w5v9y6b3c"
  },
  {
    "id": "va-incomplete-items",
    "module": "sd",
    "element": "ra",
    "name": "Sales Incomplete Items",
    "desc": "Orders/deliveries with incomplete data",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "VA45"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6z2v9x4-0c7z-4y6w-t9x4-3c5x6w0z7c4d"
  },
  {
    "id": "sd-order-history",
    "module": "sd",
    "element": "ra",
    "name": "Sales Order History",
    "desc": "?",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "?"
    ],
    "table": [
      "CDHDR",
      "CDPOS"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7a3w0y5-1d8a-4z7x-u0y5-4d6y7x1a8d5e"
  },
  {
    "id": "v_ra",
    "module": "sd",
    "element": "ra",
    "name": "Backorder Analysis",
    "desc": "Backorder analysis for open delivery items",
    "longDesc": "Lists sales documents with open quantities due for delivery, supporting prioritization and rescheduling",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "V_RA"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8b4x1z6-2e9b-4a8y-v1z6-5e7z8y2b9e6f"
  },
  {
    "id": "inquiry",
    "module": "sd",
    "element": "td",
    "name": "Inquiry",
    "desc": "Non-binding customer request for information",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA13"
    ],
    "table": [
      "VBAK"
    ],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Document Types for Inquiries",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "MV45AFZZ",
        "name": "SD_SALES_INQUIRY",
        "desc": "User Exit for Inquiry"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b9c5y2a7-3f0c-4b9z-w2a7-6f8a9z3c0f7g"
  },
  {
    "id": "quotation",
    "module": "sd",
    "element": "td",
    "name": "Quotation",
    "desc": "Binding offer to customer",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA23"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Document Types for Quotations",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "MV45AFZZ",
        "name": "SD_SALES_QUOTATION",
        "desc": "User Exit for Quotation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c0d6z3b8-4g1d-4c0a-x3b8-7g9b0a4d1g8h"
  },
  {
    "id": "sales-order",
    "module": "sd",
    "element": "td",
    "name": "Sales Order",
    "desc": "Confirmed sales contract",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA03"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Order Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      },
      {
        "tcode": "VOV6",
        "desc": "Define Item Categories",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Item → Define Item Categories"
      }
    ],
    "enh": [
      {
        "type": "MV45AFZZ",
        "name": "SD_SALES_ORDER",
        "desc": "User Exit for Sales Order - USEREXIT_SAVE_DOCUMENT, USEREXIT_MOVE_FIELD"
      },
      {
        "type": "SMOD",
        "name": "V60F0001",
        "desc": "Field Modifications"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d1e7a4c9-5h2e-4d1b-y4c9-8h0c1b5e2h9i"
  },
  {
    "id": "outbound-delivery",
    "module": "sd",
    "element": "td",
    "name": "Outbound Delivery",
    "desc": "Shipping document for customer delivery",
    "longDesc": "",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VL03N"
    ],
    "table": [
      "LIKP",
      "LIPS"
    ],
    "cfg": [
      {
        "tcode": "OVL8",
        "desc": "Define Delivery Types",
        "path": "Logistics Execution → Shipping → Deliveries → Define Delivery Types"
      },
      {
        "tcode": "OVLI",
        "desc": "Define Item Category Determination for Deliveries",
        "path": "Logistics Execution → Shipping → Deliveries → Define Item Category Determination"
      }
    ],
    "enh": [
      {
        "type": "MV50AFZ1",
        "name": "SD_DELIVERY",
        "desc": "User Exit for Delivery - USEREXIT_SAVE_DOCUMENT_PREPARE"
      },
      {
        "type": "SE19",
        "name": "LE_SHP_DELIVERY_UPDATE",
        "desc": "BADI for Delivery Update"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e2f8b5d0-6i3f-4e2c-z5d0-9i1d2c6f3i0j"
  },
  {
    "id": "billing-document",
    "module": "sd",
    "element": "td",
    "name": "Billing Document",
    "desc": "Invoice or credit memo to customer",
    "longDesc": "",
    "subModule": "SD-BIL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VF03"
    ],
    "table": [
      "VBRK",
      "VBRP"
    ],
    "cfg": [
      {
        "tcode": "VKOA",
        "desc": "Revenue Account Determination",
        "path": "Sales and Distribution → Billing → Billing → Revenue Account Determination → Maintain Pricing Account Determination"
      },
      {
        "tcode": "OB40",
        "desc": "Assign Tax Codes",
        "path": "Sales and Distribution → Billing → Billing → Taxes → Assign Tax Codes"
      }
    ],
    "enh": [
      {
        "type": "RV60AFZZ",
        "name": "SD_BILLING",
        "desc": "User Exit for Billing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f3g9c6e1-7j4g-4f3d-a6e1-0j2e3d7g4j1k"
  },
  {
    "id": "material-reservation",
    "module": "mm-pp",
    "element": "ip",
    "name": "Material Reservation",
    "desc": "Automatic stock reservation triggered by production order",
    "longDesc": "Material Reservation is an integration point where a production order automatically creates a reservation in MM for required components, ensuring material availability for production.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4h0d7f2-8k5h-4g4e-b7f2-1k3f4e8h5k2l"
  },
  {
    "id": "backflush",
    "module": "mm-pp",
    "element": "ip",
    "name": "Backflush",
    "desc": "Automatic inventory deduction during production confirmation",
    "longDesc": "Backflush is an integration point where production order confirmation automatically triggers goods issue in MM for consumed components, based on the BOM and production version.",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5i1e8g3-9l6i-4h5f-c8g3-2l4g5f9i6l3m"
  },
  {
    "id": "engineering-change-management",
    "module": "plm",
    "element": "bp",
    "name": "Engineering Change Management (ECM)",
    "desc": "Manage engineering changes through change masters with version control and approval workflow",
    "longDesc": "ECM controls engineering changes via change masters (CC01/CC02/CC03). Change masters link to BOMs, routings, and document info records, enabling structured change propagation with effectivity parameters (date, lot size, serial number)",
    "subModule": "PLM-ECN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CC01",
      "CC02",
      "CC03"
    ],
    "table": [
      "AENR"
    ],
    "cfg": [
      {
        "tcode": "CC01",
        "desc": "Create Change Master",
        "path": "Logistics → Engineering Change Management → Change Master → Create"
      }
    ],
    "enh": [
      {
        "type": "BADI_ECM_CHANGE",
        "name": "Change Master BAdI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c6j2f9h4-0m7j-4i6g-d9h4-3m5h6g0j7m4n"
  },
  {
    "id": "document-management",
    "module": "plm",
    "element": "bp",
    "name": "Document Management (DMS)",
    "desc": "Manage engineering documents with version control, status management, and object linking",
    "longDesc": "DMS provides document info records (CV01N/CV02N) with version control, status management (release, in-check), and linking to materials, BOMs, change masters. Supports original file storage via content repositories (HTTP/FTP/SAP DB)",
    "subModule": "PLM-DMS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CV01N",
      "CV02N"
    ],
    "table": [
      "DRAW"
    ],
    "cfg": [
      {
        "tcode": "OAC0",
        "desc": "Define Document Types",
        "path": "Cross-Application Components → Document Management → Document Data → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "BADI_DOCUMENT_MAIN01",
        "name": "DMS BAdI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d7k3g0i5-1n8k-4j7h-e0i5-4n6i7h1k8n5o"
  },
  {
    "id": "engineering-bom-management",
    "module": "plm",
    "element": "bp",
    "name": "Engineering BOM Management",
    "desc": "Create and maintain engineering BOMs for product design and prototyping",
    "longDesc": "Engineering BOMs (CS01/CS02) represent the product structure from design perspective, linking components with engineering change numbers for revision tracking. Can be transferred to production BOMs via CS61 or change masters",
    "subModule": "PLM-BOM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CS01",
      "CS02"
    ],
    "table": [
      "MAST"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8l4h1j6-2o9l-4k8i-f1j6-5o7j8i2l9o6p"
  },
  {
    "id": "product-structure-management",
    "module": "plm",
    "element": "bp",
    "name": "Product Structure Management",
    "desc": "Manage multi-level product structures with configurable assemblies and variants",
    "longDesc": "Product Structure Management (C201/C202) organizes complex product hierarchies with configurable assemblies. Supports structure navigation, where-used lists, and integration with variant configuration for product families",
    "subModule": "PLM-PSM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "C201",
      "C202"
    ],
    "table": [
      "RC29N"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9m5i2k7-3p0m-4l9j-g2k7-6p8k9j3m0p7q"
  },
  {
    "id": "variant-configuration",
    "module": "plm",
    "element": "bp",
    "name": "Variant Configuration",
    "desc": "Configure product variants using characteristics, classes, and dependency logic",
    "longDesc": "Variant Configuration (CU01/CU02) defines configurable products using characteristics (values), classes (grouping), and object dependencies (procedures, constraints, actions, selection conditions). Links to sales BOM and production BOM for order-specific configuration",
    "subModule": "PLM-VC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CU01",
      "CU02"
    ],
    "table": [
      "CUCO"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0n6j3l8-4q1n-4m0k-h3l8-7q9l0k4n1q8r"
  },
  {
    "id": "eng-bom-to-prod-bom",
    "module": "plm-pp",
    "element": "ip",
    "name": "Engineering BOM -> Production BOM Transfer",
    "desc": "Engineering BOMs are transferred to production BOMs via change masters, enabling controlled release from design to manufacturing",
    "longDesc": "Engineering BOMs maintained in PLM are released to Production BOMs used by PP through ECM change masters. The change number controls effectivity (date/lot/serial), ensuring manufacturing uses the correct BOM revision at the right time",
    "subModule": "PLM-BOM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CS61"
    ],
    "table": [
      "MAST",
      "STKO"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1o7k4m9-5r2o-4n1l-i4m9-8r0m1l5o2r9s"
  },
  {
    "id": "change-order-impact-production",
    "module": "plm-pp",
    "element": "ip",
    "name": "Change Order Impact on Production Orders",
    "desc": "Engineering changes propagate to existing production orders based on effectivity parameters",
    "longDesc": "When an engineering change is released, it can impact in-process production orders. Change master effectivity (date, lot size, serial number) determines when the change takes effect in production, preventing mid-production disruptions",
    "subModule": "PLM-ECN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2p8l5n0-6s3p-4o2m-j5n0-9s1n2m6p3s0t"
  },
  {
    "id": "material-master-engineering",
    "module": "plm-mm",
    "element": "ip",
    "name": "Material Master Data Integration",
    "desc": "PLM engineering data links to MM material master for procurement and inventory management",
    "longDesc": "Engineering materials created in PLM are linked to MM material master records. Document info records from DMS can be attached to material masters, providing engineering drawings and specs to procurement and warehouse teams",
    "subModule": "PLM-DMS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MM01",
      "MM02"
    ],
    "table": [
      "MARA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3q9m6o1-7t4q-4p3n-k6o1-0t2o3n7q4t1u"
  },
  {
    "id": "document-info-record-linking",
    "module": "plm-mm",
    "element": "ip",
    "name": "Document Info Record Linking",
    "desc": "DMS document info records linked to material masters and purchasing info records",
    "longDesc": "DMS document info records (drawings, specs, certificates) can be linked to material masters and purchasing info records, ensuring procurement teams have access to current engineering documentation",
    "subModule": "PLM-DMS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CV01N",
      "CV02N"
    ],
    "table": [
      "DRAW"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4r0n7p2-8u5r-4q4o-l7p2-1u3p4o8r5u2v"
  },
  {
    "id": "quality-specs-engineering",
    "module": "plm-qm",
    "element": "ip",
    "name": "Quality Specs from Engineering",
    "desc": "Engineering specifications and tolerances transferred to QM inspection plans and specs",
    "longDesc": "Engineering specifications defined in PLM (tolerances, material characteristics, test methods) are transferred to QM inspection specifications and plans, ensuring manufactured products meet design requirements",
    "subModule": "PLM-ECN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5s1o8q3-9v6s-4r5p-m8q3-2v4q5p9s6v3w"
  },
  {
    "id": "inspection-plan-change-master",
    "module": "plm-qm",
    "element": "ip",
    "name": "Inspection Plan from Change Master",
    "desc": "ECM change masters trigger updates to QM inspection plans when engineering changes are released",
    "longDesc": "When an engineering change master is released, linked QM inspection plans and specs can be automatically updated via the change number, ensuring quality inspection reflects the latest engineering revision",
    "subModule": "PLM-ECN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6t2p9r4-0w7t-4s6q-n9r4-3w5r6q0t7w4x"
  },
  {
    "id": "product-development-projects",
    "module": "plm-ps",
    "element": "ip",
    "name": "Product Development Projects",
    "desc": "PLM engineering activities managed as PS projects with milestones, resources, and budgeting",
    "longDesc": "New product development and engineering change projects are structured as PS projects, linking PLM deliverables (BOMs, drawings, change orders) to project activities, milestones, and resource assignments",
    "subModule": "PLM-PSM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7u3q0s5-1x8u-4t7r-o0s5-4x6s7r1u8x5y"
  },
  {
    "id": "product-specifications",
    "module": "plm-sd",
    "element": "ip",
    "name": "Product Specifications",
    "desc": "Engineering product specs and variant configuration data flow to SD for order processing",
    "longDesc": "Product specifications from PLM (characteristics, values, dependencies) flow to SD via variant configuration, enabling sales orders to capture customer-specific requirements that drive engineering and production",
    "subModule": "PLM-VC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8v4r1t6-2y9v-4u8s-p1t6-5y7t8s2v9y6z"
  },
  {
    "id": "customer-specific-requirements",
    "module": "plm-sd",
    "element": "ip",
    "name": "Customer-Specific Requirements",
    "desc": "SD customer requirements drive engineering changes and custom BOM configurations",
    "longDesc": "Customer-specific requirements captured in SD sales orders can trigger engineering change requests in PLM, or drive variant configuration to create customer-specific BOMs and routings for make-to-order scenarios",
    "subModule": "PLM-VC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9w5s2u7-3z0w-4v9t-q2u7-6z8u9t3w0z7a"
  },
  {
    "id": "investment-program-planning",
    "module": "im",
    "element": "bp",
    "name": "Investment Program Planning",
    "desc": "Define and maintain investment program structures with budget hierarchy for capital expenditure planning",
    "longDesc": "Investment Program Planning (IM01/IM02/IM03) creates multi-year investment programs with hierarchical position structures. Each program defines budget availability at various levels (program/position), enabling top-down budget distribution and bottom-up appropriation requests. Programs can span multiple fiscal years with version management",
    "subModule": "IM-IP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "IM01",
      "IM02",
      "IM03"
    ],
    "table": [
      "IMAK",
      "IMAKZ"
    ],
    "cfg": [
      {
        "tcode": "OIM1",
        "desc": "Define Investment Program Types",
        "path": "Investment Management → Investment Program → Define Investment Program Types"
      },
      {
        "tcode": "OIM2",
        "desc": "Define Program Status",
        "path": "Investment Management → Investment Program → Define Program Status"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "SAPLIMAK",
        "desc": "Investment program enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e0x6t3v8-4a1x-4w0u-r3v8-7a9v0u4x1a8b"
  },
  {
    "id": "budget-distribution",
    "module": "im",
    "element": "bp",
    "name": "Budget Distribution",
    "desc": "Distribute and manage budgets across investment program positions with annual and overall budget control",
    "longDesc": "Budget Distribution (IM34/IM35/IM36) allocates budget amounts to individual positions within the investment program hierarchy. Supports original budget, supplements, returns, and transfers. Budget can be distributed by year or as overall budget, with availability control preventing over-allocation",
    "subModule": "IM-BD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "IM34",
      "IM35",
      "IM36"
    ],
    "table": [
      "IVBP",
      "IVPD"
    ],
    "cfg": [
      {
        "tcode": "OIM3",
        "desc": "Define Budget Profile",
        "path": "Investment Management → Budget → Define Budget Profile"
      },
      {
        "tcode": "OIM4",
        "desc": "Define Budget Type",
        "path": "Investment Management → Budget → Define Budget Type"
      }
    ],
    "enh": [
      {
        "type": "BADI_IM_BUDGET",
        "name": "Budget distribution BAdI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f1y7u4w9-5b2y-4x1v-s4w9-8b0w1v5y2b9c"
  },
  {
    "id": "appropriation-request",
    "module": "im",
    "element": "bp",
    "name": "Appropriation Request",
    "desc": "Create and process appropriation requests for capital investment approval workflow",
    "longDesc": "Appropriation Requests (IMR1/IMR2/IMR3) serve as planning objects for proposed investments before actual measures are created. They capture estimated costs, planned dates, and approval status. Requests can be assigned to investment program positions for budget reservation and undergo multi-level approval workflow",
    "subModule": "IM-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "IMR1",
      "IMR2",
      "IMR3"
    ],
    "table": [
      "IMRA",
      "IMRZ"
    ],
    "cfg": [
      {
        "tcode": "OIM5",
        "desc": "Define Appropriation Request Types",
        "path": "Investment Management → Appropriation Request → Define Appropriation Request Types"
      },
      {
        "tcode": "OIM6",
        "desc": "Define Approval Profile",
        "path": "Investment Management → Appropriation Request → Define Approval Profile"
      }
    ],
    "enh": [
      {
        "type": "BADI_IM_AR",
        "name": "Appropriation request BAdI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a2z8v5x0-6c3z-4y2w-t5x0-9c1x2w6z3c0d"
  },
  {
    "id": "investment-measure-order",
    "module": "im",
    "element": "bp",
    "name": "Investment Measure / Order",
    "desc": "Manage capital investment measures (internal orders or WBS elements) with settlement to fixed assets",
    "longDesc": "Investment Measures (KO01/KO02/IW31) are CO internal orders or PS WBS elements designated as investment measures. They track actual costs during capital projects and settle to asset under construction (AuC) or completed fixed assets upon completion. Integration with FI for capitalization, CO for cost tracking, and AA for asset management",
    "subModule": "IM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KO01",
      "KO02",
      "KO03"
    ],
    "table": [
      "AUFK",
      "COBK",
      "PRPS"
    ],
    "cfg": [
      {
        "tcode": "OIOA",
        "desc": "Define Investment Measure Profile",
        "path": "Investment Management → Investment Measure → Define Investment Measure Profile"
      },
      {
        "tcode": "OIOB",
        "desc": "Define Settlement Profile",
        "path": "Investment Management → Investment Measure → Define Settlement Profile"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "SAPLKO71",
        "desc": "Investment measure settlement enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b3a9w6y1-7d4a-4z3x-u6y1-0d2y3x7a4d1e"
  },
  {
    "id": "im-fi-budget-posting",
    "module": "im-fi",
    "element": "ip",
    "name": "Budget Posting and Settlement",
    "desc": "IM investment measures post actual costs to FI and settle to fixed assets or G/L accounts upon completion",
    "longDesc": "Investment measures create FI postings for actual costs (invoices, material withdrawals). Upon settlement (KO88/AIBU), capitalized costs transfer from AuC to completed fixed assets (FI-AA posting), while non-capitalizable costs settle to expense accounts. Budget consumption updates in IM program positions via FI document integration",
    "subModule": "IM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KO88",
      "AIBU"
    ],
    "table": [
      "IMAK",
      "AUFK",
      "ANEK"
    ],
    "cfg": [
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Internal Orders → Settlement → Define Settlement Profile"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4b0x7z2-8e5b-4a4y-v7z2-1e3z4y8b5e2f"
  },
  {
    "id": "im-fi-auc-capitalization",
    "module": "im-fi",
    "element": "ip",
    "name": "Asset Under Construction Capitalization",
    "desc": "Investment measures capitalize costs to AuC via automatic settlement and transfer to completed assets",
    "longDesc": "During capital projects, periodic settlement posts accumulated costs from investment measures to Asset under Construction (AuC) in FI-AA. Upon project completion, full settlement transfers AuC balance to completed fixed assets with appropriate depreciation terms. This enables line-item settlement and partial capitalization",
    "subModule": "IM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AIAB",
      "AIBU"
    ],
    "table": [
      "ANLA",
      "ANLZ",
      "ANEK"
    ],
    "cfg": [
      {
        "tcode": "OAYZ",
        "desc": "Define Asset Classes for AuC",
        "path": "Financial Accounting → Asset Accounting → Master Data → Define Asset Classes"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5c1y8a3-9f6c-4b5z-w8a3-2f4a5z9c6f3g"
  },
  {
    "id": "im-co-cost-allocation",
    "module": "im-co",
    "element": "ip",
    "name": "Cost Allocation and Order Settlement",
    "desc": "IM investment measures use CO cost objects for actual cost tracking and allocation between CO objects",
    "longDesc": "Investment measures are CO internal orders that collect actual costs from FI and MM postings. CO assessments and distributions can allocate overhead costs to investment measures. Period-end settlement distributes costs from measures to CO receivers (cost centers, profit centers) for non-capitalizable expenses",
    "subModule": "IM-CO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KO88",
      "KO8G"
    ],
    "table": [
      "COBK",
      "COEP",
      "AUFK"
    ],
    "cfg": [
      {
        "tcode": "OKO7",
        "desc": "Define Settlement Profile",
        "path": "Controlling → Internal Orders → Settlement → Define Settlement Profile"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6d2z9b4-0g7d-4c6a-x9b4-3g5b6a0d7g4h"
  },
  {
    "id": "im-co-order-planning",
    "module": "im-co",
    "element": "ip",
    "name": "Investment Order Planning",
    "desc": "Investment measures use CO order planning for budget and cost estimation with integration to IM program budget",
    "longDesc": "Investment measure orders use CO planning (KO12/KO14) for detailed cost planning by cost element and period. Planned costs integrate with IM investment program budget positions, enabling budget comparison (plan vs actual) and availability control. Planned costs feed into capital expenditure forecasts",
    "subModule": "IM-CO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KO12",
      "KO14"
    ],
    "table": [
      "COSPA",
      "COSP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7e3a0c5-1h8e-4d7b-y0c5-4h6c7b1e8h5i"
  },
  {
    "id": "im-ps-project-investment",
    "module": "im-ps",
    "element": "ip",
    "name": "Project Investment Linkage",
    "desc": "PS WBS elements designated as investment measures link project costs to IM investment program for capitalization",
    "longDesc": "PS projects with investment measure WBS elements connect project execution to IM investment program budget. Project actual costs flow through WBS elements designated as investment measures, enabling capitalization settlement to AuC and assets. Budget from IM program positions can be assigned to WBS elements",
    "subModule": "IM-PS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "CJ20N",
      "CJ02"
    ],
    "table": [
      "PRPS",
      "IMAK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8f4b1d6-2i9f-4e8c-z1d6-5i7d8c2f9i6j"
  },
  {
    "id": "vfx3",
    "module": "sd",
    "element": "ra",
    "name": "Billing Docs Not Transferred to Accounting",
    "desc": "Display billing documents that have not been transferred to Financial Accounting",
    "longDesc": "",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "VFX3"
    ],
    "table": [
      "VBRK",
      "VBRP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9g5c2e7-3j0g-4f9d-a2e7-6j8e9d3g0j7k"
  },
  {
    "id": "budget",
    "module": "fi-fm",
    "element": "ip",
    "name": "Budget Posting",
    "desc": "FI budget documents posted to FM funds centers",
    "longDesc": "",
    "subModule": "FI-GL,FM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0h6d3f8-4k1h-4g0e-b3f8-7k9f0e4h1k8l"
  },
  {
    "id": "funds",
    "module": "fi-fm",
    "element": "ip",
    "name": "Funds Reservation",
    "desc": "FM funds reservation checked during FI posting",
    "longDesc": "",
    "subModule": "FI-GL,FM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1i7e4g9-5l2i-4h1f-c4g9-8l0g1f5i2l9m"
  },
  {
    "id": "availability",
    "module": "fi-fm",
    "element": "ip",
    "name": "Availability Control",
    "desc": "FM availability control blocks FI postings exceeding budget",
    "longDesc": "",
    "subModule": "FI-GL,FM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2j8f5h0-6m3j-4i2g-d5h0-9m1h2g6j3m0n"
  },
  {
    "id": "cc-budget",
    "module": "co-fm",
    "element": "ip",
    "name": "Cost Center Budget",
    "desc": "CO cost center budgets synchronized with FM budget structure",
    "longDesc": "",
    "subModule": "CO-OM-CCA,FM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3k9g6i1-7n4k-4j3h-e6i1-0n2i3h7k4n1o"
  },
  {
    "id": "commitment",
    "module": "co-fm",
    "element": "ip",
    "name": "Commitment Integration",
    "desc": "CO commitments (purchase requisitions, orders) update FM commitment budget",
    "longDesc": "",
    "subModule": "CO-OM,FM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4l0h7j2-8o5l-4k4i-f7j2-1o3j4i8l5o2p"
  },
  {
    "id": "budget-carrier",
    "module": "co-fm",
    "element": "ip",
    "name": "Budget Carrier Assignment",
    "desc": "FM budget carrier objects linked to CO cost objects for budget control",
    "longDesc": "",
    "subModule": "CO-OM,FM-FI",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5m1i8k3-9p6m-4l5j-g8k3-2p4k5j9m6p3q"
  },
  {
    "id": "maint-order",
    "module": "pp-pm",
    "element": "ip",
    "name": "Maintenance Order",
    "desc": "PM maintenance orders integrated with PP production scheduling",
    "longDesc": "",
    "subModule": "PP-SFC,PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6n2j9l4-0q7n-4m6k-h9l4-3q5l6k0n7q4r"
  },
  {
    "id": "work-center",
    "module": "pp-pm",
    "element": "ip",
    "name": "Work Center Sharing",
    "desc": "Shared work centers between production and maintenance planning",
    "longDesc": "",
    "subModule": "PP-CRP,PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7o3k0m5-1r8o-4n7l-i0m5-4r6m7l1o8r5s"
  },
  {
    "id": "downtime",
    "module": "pp-pm",
    "element": "ip",
    "name": "Planned Downtime",
    "desc": "PM planned maintenance downtime reflected in PP capacity planning",
    "longDesc": "",
    "subModule": "PP-SFC,PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8p4l1n6-2s9p-4o8m-j1n6-5s7n8m2p9s6t"
  },
  {
    "id": "in-process",
    "module": "pp-qm",
    "element": "ip",
    "name": "In-Process Inspection",
    "desc": "Quality inspection during production operation at defined inspection points",
    "longDesc": "",
    "subModule": "PP-SFC,QM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9q5m2o7-3t0q-4p9n-k2o7-6t8o9n3q0t7u"
  },
  {
    "id": "notification",
    "module": "pp-qm",
    "element": "ip",
    "name": "Quality Notification",
    "desc": "Production defects trigger QM notifications linked to production orders",
    "longDesc": "",
    "subModule": "PP-SFC,QM-NO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0r6n3p8-4u1r-4q0o-l3p8-7u9p0o4r1u8v"
  },
  {
    "id": "result-recording",
    "module": "pp-qm",
    "element": "ip",
    "name": "Result Recording",
    "desc": "QM inspection results recorded against production order operations",
    "longDesc": "",
    "subModule": "PP-SFC,QM-RR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1s7o4q9-5v2s-4r1p-m4q9-8v0q1p5s2v9w"
  },
  {
    "id": "spares",
    "module": "mm-pm",
    "element": "ip",
    "name": "Maintenance Spare Parts",
    "desc": "PM work orders generate material reservations for spare parts in MM",
    "longDesc": "",
    "subModule": "MM-IM,PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2t8p5r0-6w3t-4s2q-n5r0-9w1r2q6t3w0x"
  },
  {
    "id": "service-proc",
    "module": "mm-pm",
    "element": "ip",
    "name": "Service Procurement",
    "desc": "External maintenance services procured via MM service entry sheets linked to PM orders",
    "longDesc": "",
    "subModule": "MM-PUR,PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3u9q6s1-7x4u-4t3r-o6s1-0x2s3r7u4x1y"
  },
  {
    "id": "goods-issue",
    "module": "mm-pm",
    "element": "ip",
    "name": "Goods Issue to Maintenance Order",
    "desc": "Spare parts issued from MM inventory against PM maintenance orders",
    "longDesc": "",
    "subModule": "MM-IM,PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4v0r7t2-8y5v-4u4s-p7t2-1y3t4s8v5y2z"
  },
  {
    "id": "project-cost",
    "module": "co-ps",
    "element": "ip",
    "name": "Project Cost Posting",
    "desc": "Project costs posted from PS to CO cost objects in real time",
    "longDesc": "",
    "subModule": "CO-OM,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5w1s8u3-9z6w-4v5t-q8u3-2z4u5t9w6z3a"
  },
  {
    "id": "wbs-settlement",
    "module": "co-ps",
    "element": "ip",
    "name": "WBS Settlement",
    "desc": "WBS elements settle costs to CO cost centers, profitability segments, or assets",
    "longDesc": "",
    "subModule": "CO-OM,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6x2t9v4-0a7x-4w6u-r9v4-3a5v6u0x7a4b"
  },
  {
    "id": "overhead",
    "module": "co-ps",
    "element": "ip",
    "name": "Project Overhead Calculation",
    "desc": "CO overhead calculation applied to PS project costs at period-end",
    "longDesc": "",
    "subModule": "CO-OM,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7y3u0w5-1b8y-4x7v-s0w5-4b6w7v1y8b5c"
  },
  {
    "id": "cash-mgmt",
    "module": "fi-tr",
    "element": "ip",
    "name": "Cash Management",
    "desc": "TR cash position and liquidity forecast derived from FI posting data",
    "longDesc": "",
    "subModule": "FI-GL,TR-CM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8z4v1x6-2c9z-4y8w-t1x6-5c7x8w2z9c6d"
  },
  {
    "id": "payment",
    "module": "fi-tr",
    "element": "ip",
    "name": "Payment Integration",
    "desc": "FI payment program integrated with TR cash management for payment scheduling",
    "longDesc": "",
    "subModule": "FI-AP,TR-CM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9a5w2y7-3d0a-4z9x-u2y7-6d8y9x3a0d7e"
  },
  {
    "id": "ebs",
    "module": "fi-tr",
    "element": "ip",
    "name": "Electronic Bank Statement",
    "desc": "TR electronic bank statement processing generates FI posting documents",
    "longDesc": "",
    "subModule": "FI-GL,TR-CM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0b6x3z8-4e1b-4a0y-v3z8-7e9z0y4b1e8f"
  },
  {
    "id": "inbound",
    "module": "mm-ewm",
    "element": "ip",
    "name": "Inbound Delivery",
    "desc": "MM goods receipt process triggers EWM inbound delivery and putaway",
    "longDesc": "",
    "subModule": "MM-IM,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1c7y4a9-5f2c-4b1z-w4a9-8f0a1z5c2f9g"
  },
  {
    "id": "outbound",
    "module": "mm-ewm",
    "element": "ip",
    "name": "Outbound Delivery",
    "desc": "MM goods issue integrated with EWM outbound delivery and picking",
    "longDesc": "",
    "subModule": "MM-IM,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2d8z5b0-6g3d-4c2a-x5b0-9g1b2a6d3g0h"
  },
  {
    "id": "stock-transfer",
    "module": "mm-ewm",
    "element": "ip",
    "name": "Stock Transfer",
    "desc": "MM stock transfer postings synchronized with EWM stock movements",
    "longDesc": "",
    "subModule": "MM-IM,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3e9a6c1-7h4e-4d3b-y6c1-0h2c3b7e4h1i"
  },
  {
    "id": "production-supply",
    "module": "pp-ewm",
    "element": "ip",
    "name": "Production Supply",
    "desc": "EWM production supply provides components to PP production supply areas",
    "longDesc": "",
    "subModule": "PP-SFC,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4f0b7d2-8i5f-4e4c-z7d2-1i3d4c8f5i2j"
  },
  {
    "id": "staging",
    "module": "pp-ewm",
    "element": "ip",
    "name": "Staging",
    "desc": "EWM staging of materials at production work centers based on PP pick parts",
    "longDesc": "",
    "subModule": "PP-SFC,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5g1c8e3-9j6g-4f5d-a8e3-2j4e5d9g6j3k"
  },
  {
    "id": "packing",
    "module": "pp-ewm",
    "element": "ip",
    "name": "Packing & Reporting",
    "desc": "EWM reports goods receipt from production and handles finished goods packing",
    "longDesc": "",
    "subModule": "PP-SFC,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6h2d9f4-0k7h-4g6e-b9f4-3k5f6e0h7k4l"
  },
  {
    "id": "outbound-dlv",
    "module": "sd-ewm",
    "element": "ip",
    "name": "Outbound Delivery",
    "desc": "SD outbound delivery replicated to EWM for warehouse processing",
    "longDesc": "",
    "subModule": "SD-BF-DLV,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7i3e0g5-1l8i-4h7f-c0g5-4l6g7f1i8l5m"
  },
  {
    "id": "picking",
    "module": "sd-ewm",
    "element": "ip",
    "name": "Picking & Packing",
    "desc": "EWM picks and packs SD delivery items; status updates flow back to SD",
    "longDesc": "",
    "subModule": "SD-BF-DLV,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8j4f1h6-2m9j-4i8g-d1h6-5m7h8g2j9m6n"
  },
  {
    "id": "pgi",
    "module": "sd-ewm",
    "element": "ip",
    "name": "Post Goods Issue",
    "desc": "EWM confirmation triggers SD post goods issue and FI posting",
    "longDesc": "",
    "subModule": "SD-BF-DLV,EWM-DLV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9k5g2i7-3n0k-4j9h-e2i7-6n8i9h3k0n7o"
  },
  {
    "id": "shipment",
    "module": "sd-tm",
    "element": "ip",
    "name": "Shipment Integration",
    "desc": "SD deliveries form the basis for TM shipment planning and execution",
    "longDesc": "",
    "subModule": "SD-BF-DLV,TM-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0l6h3j8-4o1l-4k0i-f3j8-7o9j0i4l1o8p"
  },
  {
    "id": "transport-plan",
    "module": "sd-tm",
    "element": "ip",
    "name": "Transportation Planning",
    "desc": "TM transportation planning based on SD delivery requirements and routes",
    "longDesc": "",
    "subModule": "SD-BF-DLV,TM-PLN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1m7i4k9-5p2m-4l1j-g4k9-8p0k1j5m2p9q"
  },
  {
    "id": "freight-settlement",
    "module": "sd-tm",
    "element": "ip",
    "name": "Freight Settlement",
    "desc": "TM freight cost settlement integrated with SD billing and FI",
    "longDesc": "",
    "subModule": "SD-BF,TM-SET",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2n8j5l0-6q3n-4m2k-h5l0-9q1l2k6n3q0r"
  },
  {
    "id": "freight",
    "module": "mm-tm",
    "element": "ip",
    "name": "Freight Cost",
    "desc": "MM freight costs from TM integrated into purchase order pricing",
    "longDesc": "",
    "subModule": "MM-IV,TM-SET",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3o9k6m1-7r4o-4n3l-i6m1-0r2m3l7o4r1s"
  },
  {
    "id": "transport",
    "module": "mm-tm",
    "element": "ip",
    "name": "Transport Planning",
    "desc": "TM transport planning for inbound MM purchase orders and deliveries",
    "longDesc": "",
    "subModule": "MM-PUR,TM-PLN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4p0l7n2-8s5p-4o4m-j7n2-1s3n4m8p5s2t"
  },
  {
    "id": "credit",
    "module": "fi-fscm",
    "element": "ip",
    "name": "Credit Management",
    "desc": "FSCM credit management replaces traditional SD credit checks with FI-centric credit control",
    "longDesc": "",
    "subModule": "FI-AR,FSCM-CR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5q1m8o3-9t6q-4p5n-k8o3-2t4o5n9q6t3u"
  },
  {
    "id": "cash",
    "module": "fi-fscm",
    "element": "ip",
    "name": "Cash Management",
    "desc": "FSCM cash management provides enhanced liquidity planning from FI data",
    "longDesc": "",
    "subModule": "FI-GL,FSCM-CM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6r2n9p4-0u7r-4q6o-l9p4-3u5p6o0r7u4v"
  },
  {
    "id": "biller-direct",
    "module": "fi-fscm",
    "element": "ip",
    "name": "Biller Direct",
    "desc": "FSCM Biller Direct enables customer self-service for FI receivables",
    "longDesc": "",
    "subModule": "FI-AR,FSCM-BD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7s3o0q5-1v8s-4r7p-m0q5-4v6q7p1s8v5w"
  },
  {
    "id": "credit-check",
    "module": "sd-fscm",
    "element": "ip",
    "name": "Credit Check",
    "desc": "SD sales order and delivery credit check integrated with FSCM credit management",
    "longDesc": "",
    "subModule": "SD-BF,FSCM-CR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8t4p1r6-2w9t-4s8q-n1r6-5w7r8q2t9w6x"
  },
  {
    "id": "dispute",
    "module": "sd-fscm",
    "element": "ip",
    "name": "Dispute Management",
    "desc": "SD billing disputes managed through FSCM dispute management cases linked to FI documents",
    "longDesc": "",
    "subModule": "SD-BIL,FSCM-DM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9u5q2s7-3x0u-4t9r-o2s7-6x8s9r3u0x7y"
  },
  {
    "id": "consolidation",
    "module": "fi-gr",
    "element": "ip",
    "name": "Consolidation Posting",
    "desc": "FI document data flows to GR for group consolidation reporting",
    "longDesc": "",
    "subModule": "FI-GL,GR-CONS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0v6r3t8-4y1v-4u0s-p3t8-7y9t0s4v1y8z"
  },
  {
    "id": "ic-elimination",
    "module": "fi-gr",
    "element": "ip",
    "name": "Intercompany Elimination",
    "desc": "GR intercompany elimination based on FI intercompany postings",
    "longDesc": "",
    "subModule": "FI-GL,GR-CONS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1w7s4u9-5z2w-4v1t-q4u9-8z0u1t5w2z9a"
  },
  {
    "id": "currency-trans",
    "module": "fi-gr",
    "element": "ip",
    "name": "Currency Translation",
    "desc": "GR currency translation using FI exchange rate data for group reporting",
    "longDesc": "",
    "subModule": "FI-GL,GR-CONS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2x8t5v0-6a3x-4w2u-r5v0-9a1v2u6x3a0b"
  },
  {
    "id": "import",
    "module": "mm-gts",
    "element": "ip",
    "name": "Import Compliance",
    "desc": "GTS import compliance checks on MM purchase orders for restricted vendors/materials",
    "longDesc": "",
    "subModule": "MM-PUR,GTS-CUS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3y9u6w1-7b4y-4x3v-s6w1-0b2w3v7y4b1c"
  },
  {
    "id": "po-block",
    "module": "mm-gts",
    "element": "ip",
    "name": "PO/GR Block",
    "desc": "GTS customs compliance blocks MM purchase order or goods receipt until cleared",
    "longDesc": "",
    "subModule": "MM-PUR,GTS-CUS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4z0v7x2-8c5z-4y4w-t7x2-1c3x4w8z5c2d"
  },
  {
    "id": "export",
    "module": "sd-gts",
    "element": "ip",
    "name": "Export Control",
    "desc": "GTS export control checks on SD sales orders and deliveries for sanctioned parties/goods",
    "longDesc": "",
    "subModule": "SD-BF,GTS-EXP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5a1w8y3-9d6a-4z5x-u8y3-2d4y5x9a6d3e"
  },
  {
    "id": "customs",
    "module": "sd-gts",
    "element": "ip",
    "name": "Customs Declaration",
    "desc": "GTS customs declaration generated from SD outbound delivery data",
    "longDesc": "",
    "subModule": "SD-BF-DLV,GTS-CUS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6b2x9z4-0e7b-4a6y-v9z4-3e5z6y0b7e4f"
  },
  {
    "id": "preference",
    "module": "sd-gts",
    "element": "ip",
    "name": "Preference Handling",
    "desc": "GTS determines preferential trade agreements applicable to SD sales documents",
    "longDesc": "",
    "subModule": "SD-BF,GTS-EXP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7c3y0a5-1f8c-4b7z-w0a5-4f6a7z1c8f5g"
  },
  {
    "id": "contract",
    "module": "mm-arb",
    "element": "ip",
    "name": "Purchase Contract Sync",
    "desc": "Ariba sourcing contracts synchronized with MM purchase contracts (cloud integration, no T-code)",
    "longDesc": "",
    "subModule": "MM-PUR,ARB-SRC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8d4z1b6-2g9d-4c8a-x1b6-5g7b8a2d9g6h"
  },
  {
    "id": "catalog",
    "module": "mm-arb",
    "element": "ip",
    "name": "Catalog Integration",
    "desc": "Ariba catalogs accessible from MM shopping cart and purchase requisition (cloud, no T-code)",
    "longDesc": "",
    "subModule": "MM-PUR,ARB-CAT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9e5a2c7-3h0e-4d9b-y2c7-6h8c9b3e0h7i"
  },
  {
    "id": "supplier",
    "module": "mm-arb",
    "element": "ip",
    "name": "Supplier Integration",
    "desc": "Ariba supplier master and qualification data synced with MM vendor master (cloud, no T-code)",
    "longDesc": "",
    "subModule": "MM-PUR,ARB-SUP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0f6b3d8-4i1f-4e0c-z3d8-7i9d0c4f1i8j"
  },
  {
    "id": "periodic",
    "module": "fi-re",
    "element": "ip",
    "name": "Periodic Rent Posting",
    "desc": "RE contract periodic posting generates FI receivables/payables for rent and service charges",
    "longDesc": "",
    "subModule": "FI-GL,RE-FX",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1g7c4e9-5j2g-4f1d-a4e9-8j0e1d5g2j9k"
  },
  {
    "id": "accrual",
    "module": "fi-re",
    "element": "ip",
    "name": "Accrual/Deferral",
    "desc": "RE accruals and deferrals posted via Accrual Engine to FI for advance/arrears rent",
    "longDesc": "",
    "subModule": "FI-GL,RE-FX",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2h8d5f0-6k3h-4g2e-b5f0-9k1f2e6h3k0l"
  },
  {
    "id": "asset",
    "module": "fi-re",
    "element": "ip",
    "name": "Asset Accounting Posting",
    "desc": "Real estate objects linked to fixed assets in FI-AA for depreciation and valuation",
    "longDesc": "",
    "subModule": "FI-AA,RE-FX",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3i9e6g1-7l4i-4h3f-c6g1-0l2g3f7i4l1m"
  },
  {
    "id": "procurement",
    "module": "mm-re",
    "element": "ip",
    "name": "Service Procurement",
    "desc": "Maintenance and service purchase orders for real estate objects",
    "longDesc": "",
    "subModule": "MM-PUR,RE-FX",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4j0f7h2-8m5j-4i4g-d7h2-1m3h4g8j5m2n"
  },
  {
    "id": "commitment",
    "module": "mm-re",
    "element": "ip",
    "name": "Commitment Management",
    "desc": "Purchase order commitments tracked against real estate budget",
    "longDesc": "",
    "subModule": "MM-PUR,RE-FX",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5k1g8i3-9n6k-4j5h-e8i3-2n4i5h9k6n3o"
  },
  {
    "id": "revenue",
    "module": "fi-ps",
    "element": "ip",
    "name": "Project Revenue Posting",
    "desc": "PS project revenue posted to FI general ledger and profitability analysis",
    "longDesc": "",
    "subModule": "FI-GL,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6l2h9j4-0o7l-4k6i-f9j4-3o5j6i0l7o4p"
  },
  {
    "id": "capitalization",
    "module": "fi-ps",
    "element": "ip",
    "name": "Project Asset Capitalization",
    "desc": "PS project costs capitalized as FI fixed assets upon project completion",
    "longDesc": "",
    "subModule": "FI-AA,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7m3i0k5-1p8m-4l7j-g0k5-4p6k7j1m8p5q"
  },
  {
    "id": "results-analysis",
    "module": "fi-ps",
    "element": "ip",
    "name": "Results Analysis",
    "desc": "PS results analysis generates FI postings for work in process and reserves",
    "longDesc": "",
    "subModule": "FI-GL,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8n4j1l6-2q9n-4m8k-h1l6-5q7l8k2n9q6r"
  },
  {
    "id": "material-proc",
    "module": "mm-ps",
    "element": "ip",
    "name": "Project Material Procurement",
    "desc": "PS network activities generate MM purchase requisitions for project materials",
    "longDesc": "",
    "subModule": "MM-PUR,PS-MAT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9o5k2m7-3r0o-4n9l-i2m7-6r8m9l3o0r7s"
  },
  {
    "id": "goods-issue",
    "module": "mm-ps",
    "element": "ip",
    "name": "Goods Issue to Project",
    "desc": "MM goods issue posted to PS WBS elements or network activities",
    "longDesc": "",
    "subModule": "MM-IM,PS-MAT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0p6l3n8-4s1p-4o0m-j3n8-7s9n0m4p1s8t"
  },
  {
    "id": "project-sales",
    "module": "sd-ps",
    "element": "ip",
    "name": "Project Sales",
    "desc": "SD sales orders linked to PS projects for make-to-order and project-driven sales",
    "longDesc": "",
    "subModule": "SD-BF,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1q7m4o9-5t2q-4p1n-k4o9-8t0o1n5q2t9u"
  },
  {
    "id": "billing",
    "module": "sd-ps",
    "element": "ip",
    "name": "Project Billing",
    "desc": "SD billing from project milestones integrated with PS revenue recognition",
    "longDesc": "",
    "subModule": "SD-BIL,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2r8n5p0-6u3r-4q2o-l5p0-9u1p2o6r3u0v"
  },
  {
    "id": "manufacturing",
    "module": "pp-ps",
    "element": "ip",
    "name": "Project Manufacturing",
    "desc": "PP production orders created from PS network activities for project-specific manufacturing",
    "longDesc": "",
    "subModule": "PP-SFC,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3s9o6q1-7v4s-4r3p-m6q1-0v2q3p7s4v1w"
  },
  {
    "id": "capacity",
    "module": "pp-ps",
    "element": "ip",
    "name": "Project Capacity Planning",
    "desc": "PS project activities consume PP capacity at shared work centers",
    "longDesc": "",
    "subModule": "PP-CRP,PS-COS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4t0p7r2-8w5t-4s4q-n7r2-1w3r4q8t5w2x"
  },
  {
    "id": "sales-cloud",
    "module": "sd-cx",
    "element": "ip",
    "name": "Sales Cloud Integration",
    "desc": "CX Sales Cloud opportunities and quotes replicated to SD sales orders",
    "longDesc": "",
    "subModule": "SD-BF,CX-SAL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5u1q8s3-9x6u-4t5r-o8s3-2x4s5r9u6x3y"
  },
  {
    "id": "service-cloud",
    "module": "sd-cx",
    "element": "ip",
    "name": "Service Cloud Integration",
    "desc": "CX Service Cloud service requests integrated with SD service processing",
    "longDesc": "",
    "subModule": "SD-BF,CX-SVC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6v2r9t4-0y7v-4u6s-p9t4-3y5t6s0v7y4z"
  },
  {
    "id": "master-data",
    "module": "pp-ibp",
    "element": "ip",
    "name": "Master Data Sync",
    "desc": "IBP synchronizes production-relevant master data (BOM, work centers, planning calendar) from PP",
    "longDesc": "",
    "subModule": "PP-MRP,IBP-Master",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7w3s0u5-1z8w-4v7t-q0u5-4z6u7t1w8z5a"
  },
  {
    "id": "planning",
    "module": "pp-ibp",
    "element": "ip",
    "name": "Supply Planning",
    "desc": "IBP supply planning results transferred to PP as planned orders or purchase requisitions",
    "longDesc": "",
    "subModule": "PP-MRP,IBP-SUP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8x4t1v6-2a9x-4w8u-r1v6-5a7v8u2x9a6b"
  },
  {
    "id": "demand",
    "module": "sd-ibp",
    "element": "ip",
    "name": "Demand Forecast",
    "desc": "IBP demand forecast transferred to SD for sales planning and demand management",
    "longDesc": "",
    "subModule": "SD-BF,IBP-DEM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9y5u2w7-3b0y-4x9v-s2w7-6b8w9v3y0b7c"
  },
  {
    "id": "consensus",
    "module": "sd-ibp",
    "element": "ip",
    "name": "Consensus Planning",
    "desc": "SD historical sales data feeds IBP demand planning for consensus forecast",
    "longDesc": "",
    "subModule": "SD-BF,IBP-DEM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0z6v3x8-4c1z-4y0w-t3x8-7c9x0w4z1c8d"
  },
  {
    "id": "ps-bp-project-planning",
    "module": "ps",
    "element": "bp",
    "name": "Project Planning",
    "desc": "Define project structures with WBS elements and network activities",
    "longDesc": "Create project definitions, WBS element hierarchies, and network activities to structure capital and customer projects",
    "subModule": "PS-OP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1a7w4y9-5d2a-4z1x-u4y9-8d0y1x5a2d9e"
  },
  {
    "id": "ps-bp-project-execution",
    "module": "ps",
    "element": "bp",
    "name": "Project Execution",
    "desc": "Execute project activities with confirmations and progress tracking",
    "longDesc": "Confirm network activities, post actual costs and dates, track project milestones through execution phase",
    "subModule": "PS-OP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2b8x5z0-6e3b-4a2y-v5z0-9e1z2y6b3e0f"
  },
  {
    "id": "ps-bp-cost-planning",
    "module": "ps",
    "element": "bp",
    "name": "Project Cost Planning",
    "desc": "Plan costs and budgets at WBS element level",
    "longDesc": "Define planned costs by cost element on WBS elements, integrate with CO cost center and internal order planning",
    "subModule": "PS-CST",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3c9y6a1-7f4c-4b3z-w6a1-0f2a3z7c4f1g"
  },
  {
    "id": "ps-bp-revenue-planning",
    "module": "ps",
    "element": "bp",
    "name": "Project Revenue Planning",
    "desc": "Plan revenues and settlement rules for customer projects",
    "longDesc": "Plan billing elements and revenue distribution across WBS elements for customer projects with results analysis",
    "subModule": "PS-REV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4d0z7b2-8g5d-4c4a-x7b2-1g3b4a8d5g2h"
  },
  {
    "id": "ps-bp-milestone-billing",
    "module": "ps",
    "element": "bp",
    "name": "Milestone Billing",
    "desc": "Bill customers based on milestone completion in WBS elements",
    "longDesc": "Define billing milestones on WBS elements that trigger SD billing requests upon completion or confirmation",
    "subModule": "PS-MIL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5e1a8c3-9h6e-4d5b-y8c3-2h4c5b9e6h3i"
  },
  {
    "id": "ps-bp-progress-analysis",
    "module": "ps",
    "element": "bp",
    "name": "Progress Analysis",
    "desc": "Measure and report project progress using evaluation methods",
    "longDesc": "Calculate earned value, planned value, and actual costs using progress versions and measurement methods",
    "subModule": "PS-PNT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6f2b9d4-0i7f-4e6c-z9d4-3i5d6c0f7i4j"
  },
  {
    "id": "ps-bp-project-settlement",
    "module": "ps",
    "element": "bp",
    "name": "Project Settlement",
    "desc": "Settle project costs to receivers such as cost centers and profitability segments",
    "longDesc": "Period-end settlement of WBS elements and networks to FI, CO cost centers, or CO-PA profitability segments",
    "subModule": "PS-CST",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7g3c0e5-1j8g-4f7d-a0e5-4j6e7d1g8j5k"
  },
  {
    "id": "ps-bp-network-scheduling",
    "module": "ps",
    "element": "bp",
    "name": "Network Scheduling",
    "desc": "Schedule project activities with forward and backward scheduling",
    "longDesc": "Determine project dates using network scheduling with relationships, floats, and critical path analysis",
    "subModule": "PS-OP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8h4d1f6-2k9h-4g8e-b1f6-5k7f8e2h9k6l"
  },
  {
    "id": "ps-bp-resource-planning",
    "module": "ps",
    "element": "bp",
    "name": "Resource Planning",
    "desc": "Assign resources and capacity to project activities",
    "longDesc": "Plan internal and external resources for network activities with capacity evaluation and leveling",
    "subModule": "PS-OP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9i5e2g7-3l0i-4h9f-c2g7-6l8g9f3i0l7m"
  },
  {
    "id": "pm-bp-work-order-mgmt",
    "module": "pm",
    "element": "bp",
    "name": "Work Order Management",
    "desc": "Create and process maintenance work orders",
    "longDesc": "Manage the full lifecycle of maintenance work orders from creation through completion and settlement",
    "subModule": "PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0j6f3h8-4m1j-4i0g-d3h8-7m9h0i4j1m8n"
  },
  {
    "id": "pm-bp-preventive-maintenance",
    "module": "pm",
    "element": "bp",
    "name": "Preventive Maintenance",
    "desc": "Schedule and execute planned maintenance based on maintenance plans",
    "longDesc": "Define maintenance plans with cycles and strategies to automatically generate maintenance order calls",
    "subModule": "PM-PR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1k7g4i9-5n2k-4j1h-e4i9-8n0i1h5k2n9o"
  },
  {
    "id": "pm-bp-maintenance-notification",
    "module": "pm",
    "element": "bp",
    "name": "Maintenance Notification",
    "desc": "Report and track equipment malfunctions and maintenance requests",
    "longDesc": "Create malfunction reports and maintenance requests with priority, damage codes, and object references",
    "subModule": "PM-NO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2l8h5j0-6o3l-4k2i-f5j0-9o1j2i6l3o0p"
  },
  {
    "id": "pm-bp-maintenance-job-cards",
    "module": "pm",
    "element": "bp",
    "name": "Maintenance Job Cards",
    "desc": "Document detailed task lists for maintenance execution",
    "longDesc": "Define task lists with operations, component assignments, and work center allocations for standardized maintenance",
    "subModule": "PM-JC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3m9i6k1-7p4m-4l3j-g6k1-0p2k3j7m4p1q"
  },
  {
    "id": "pm-bp-equipment-inspection",
    "module": "pm",
    "element": "bp",
    "name": "Equipment Inspection",
    "desc": "Perform inspection rounds and record equipment conditions",
    "longDesc": "Execute inspection plans and record measurement readings and condition codes for technical objects",
    "subModule": "PM-IS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4n0j7l2-8q5n-4m4k-h7l2-1q3l4k8n5q2r"
  },
  {
    "id": "pm-bp-breakdown-maintenance",
    "module": "pm",
    "element": "bp",
    "name": "Breakdown Maintenance",
    "desc": "Handle unplanned equipment failures with urgent work orders",
    "longDesc": "Respond to unplanned breakdowns with emergency notifications, immediate work order creation, and priority execution",
    "subModule": "PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5o1k8m3-9r6o-4n5l-i8m3-2r4m5l9o6r3s"
  },
  {
    "id": "pm-bp-maintenance-planning",
    "module": "pm",
    "element": "bp",
    "name": "Maintenance Planning",
    "desc": "Plan maintenance tasks with material and resource requirements",
    "longDesc": "Plan maintenance orders with component reservations, external service procurement, and capacity scheduling",
    "subModule": "PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e6p2l9n4-0s7p-4o6m-j9n4-3s5n6m0p7s4t"
  },
  {
    "id": "pm-bp-calibration-processing",
    "module": "pm",
    "element": "bp",
    "name": "Calibration Processing",
    "desc": "Manage calibration of measuring instruments and test equipment",
    "longDesc": "Schedule and execute calibration orders for measuring points with tolerance checks and certification",
    "subModule": "PM-IS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7q3m0o5-1t8q-4p7n-k0o5-4t6o7n1q8t5u"
  },
  {
    "id": "pm-bp-refurbishment-processing",
    "module": "pm",
    "element": "bp",
    "name": "Refurbishment Processing",
    "desc": "Repair and restore damaged spare parts to usable condition",
    "longDesc": "Process refurbishment orders to repair defective spare parts and return them to warehouse as refurbished stock",
    "subModule": "PM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a8r4n1p6-2u9r-4q8o-l1p6-5u7p8o2r9u6v"
  },
  {
    "id": "qm-bp-inspection-planning",
    "module": "qm",
    "element": "bp",
    "name": "Inspection Planning",
    "desc": "Define inspection plans with characteristics and sampling procedures",
    "longDesc": "Create inspection plans with master inspection characteristics, sampling procedures, and inspection methods",
    "subModule": "QM-PT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b9s5o2q7-3v0s-4r9p-m2q7-6v8q9p3s0v7w"
  },
  {
    "id": "qm-bp-inspection-processing",
    "module": "qm",
    "element": "bp",
    "name": "Inspection Processing",
    "desc": "Execute inspections and record results for inspection lots",
    "longDesc": "Record inspection results against characteristics, valuate characteristics and lots, and document defects",
    "subModule": "QM-IN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c0t6p3r8-4w1t-4s0q-n3r8-7w9r0q4t1w8x"
  },
  {
    "id": "qm-bp-quality-notification",
    "module": "qm",
    "element": "bp",
    "name": "Quality Notification",
    "desc": "Document and process quality defects and complaints",
    "longDesc": "Record quality problems, customer complaints, or vendor complaints with defect codes, causes, and corrective tasks",
    "subModule": "QM-QN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1u7q4s9-5x2u-4t1r-o4s9-8x0s1r5u2x9y"
  },
  {
    "id": "qm-bp-sample-management",
    "module": "qm",
    "element": "bp",
    "name": "Sample Management",
    "desc": "Determine and manage inspection samples using sampling procedures",
    "longDesc": "Define sampling schemes and procedures to calculate sample sizes based on lot size and inspection severity",
    "subModule": "QM-SP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e2v8r5t0-6y3v-4u2s-p5t0-9y1t2s6v3y0z"
  },
  {
    "id": "qm-bp-test-certificate",
    "module": "qm",
    "element": "bp",
    "name": "Test Certificate Management",
    "desc": "Generate and manage quality certificates for customers",
    "longDesc": "Create test certificates from inspection lot results to certify material quality to customers or vendors",
    "subModule": "QM-TC",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f3w9s6u1-7z4w-4v3t-q6u1-0z2u3t7w4z1a"
  },
  {
    "id": "qm-bp-inspection-lot-mgmt",
    "module": "qm",
    "element": "bp",
    "name": "Inspection Lot Management",
    "desc": "Create and manage inspection lots for materials and operations",
    "longDesc": "Automatic or manual creation of inspection lots triggered by goods receipt, goods issue, or production order",
    "subModule": "QM-IN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4x0t7v2-8a5x-4w4u-r7v2-1a3v4u8x5a2b"
  },
  {
    "id": "qm-bp-usage-decision",
    "module": "qm",
    "element": "bp",
    "name": "Usage Decision",
    "desc": "Make acceptance or rejection decisions for inspection lots",
    "longDesc": "Record usage decision with selected codes to accept, reject, or conditionally accept inspection lots with stock posting",
    "subModule": "QM-IN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b5y1u8w3-9b6y-4x5v-s8w3-2b4w5v9y6b3c"
  },
  {
    "id": "qm-bp-quality-score",
    "module": "qm",
    "element": "bp",
    "name": "Quality Score Calculation",
    "desc": "Calculate vendor and material quality scores based on inspection results",
    "longDesc": "Compute quality scores for vendors and materials based on inspection lot results, defect records, and complaint history",
    "subModule": "QM-PT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c6z2v9x4-0c7z-4y6w-t9x4-3c5x6w0z7c4d"
  },
  {
    "id": "qm-bp-stability-testing",
    "module": "qm",
    "element": "bp",
    "name": "Stability Testing",
    "desc": "Manage stability studies and shelf-life testing for pharmaceuticals",
    "longDesc": "Plan and execute stability studies with storage conditions, test intervals, and evaluation of shelf-life data",
    "subModule": "QM-PT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d7a3w0y5-1d8a-4z7x-u0y5-4d6y7x1a8d5e"
  },
  {
    "id": "ewm-bp-inbound-processing",
    "module": "ewm",
    "element": "bp",
    "name": "Inbound Processing",
    "desc": "Receive goods from vendors and manage putaway",
    "longDesc": "Process inbound deliveries with unloading, goods receipt, and putaway into warehouse bins",
    "subModule": "EWM-IN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e8b4x1z6-2e9b-4a8y-v1z6-5e7z8y2b9e6f"
  },
  {
    "id": "ewm-bp-outbound-processing",
    "module": "ewm",
    "element": "bp",
    "name": "Outbound Processing",
    "desc": "Process outbound deliveries with picking, packing, and loading",
    "longDesc": "Execute wave-based outbound processing including picking, consolidation, packing, and loading for shipment",
    "subModule": "EWM-OB",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f9c5y2a7-3f0c-4b9z-w2a7-6f8a9z3c0f7g"
  },
  {
    "id": "ewm-bp-warehouse-order",
    "module": "ewm",
    "element": "bp",
    "name": "Warehouse Order Management",
    "desc": "Create and manage warehouse orders and tasks",
    "longDesc": "Group warehouse tasks into warehouse orders for efficient resource allocation and execution",
    "subModule": "EWM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a0d6z3b8-4g1d-4c0a-x3b8-7g9b0a4d1g8h"
  },
  {
    "id": "ewm-bp-stock-management",
    "module": "ewm",
    "element": "bp",
    "name": "Stock Management",
    "desc": "Monitor and manage warehouse stock at bin level",
    "longDesc": "Track stock quantities, handle stock transfers, and manage stock removal strategies at storage bin level",
    "subModule": "EWM-ST",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b1e7a4c9-5h2e-4d1b-y4c9-8h0c1b5e2h9i"
  },
  {
    "id": "ewm-bp-rf-framework",
    "module": "ewm",
    "element": "bp",
    "name": "RF Framework",
    "desc": "Execute warehouse operations via mobile RF devices",
    "longDesc": "Radio frequency framework for real-time warehouse task execution using handheld or vehicle-mounted devices",
    "subModule": "EWM-RF",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c2f8b5d0-6i3f-4e2c-z5d0-9i1d2c6f3i0j"
  },
  {
    "id": "ewm-bp-goods-receipt",
    "module": "ewm",
    "element": "bp",
    "name": "Goods Receipt Processing",
    "desc": "Process goods receipts with inspection and putaway",
    "longDesc": "Handle goods receipt from purchase orders or inbound deliveries with optional QM inspection and automatic putaway",
    "subModule": "EWM-IN",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d3g9c6e1-7j4g-4f3d-a6e1-0j2e3d7g4j1k"
  },
  {
    "id": "ewm-bp-slotting-rearrangement",
    "module": "ewm",
    "element": "bp",
    "name": "Slotting & Rearrangement",
    "desc": "Optimize bin assignment and warehouse rearrangement",
    "longDesc": "Determine optimal storage bins based on demand frequency and product dimensions, and execute warehouse rearrangement",
    "subModule": "EWM-ST",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e4h0d7f2-8k5h-4g4e-b7f2-1k3f4e8h5k2l"
  },
  {
    "id": "ewm-bp-physical-inventory",
    "module": "ewm",
    "element": "bp",
    "name": "Physical Inventory",
    "desc": "Count and reconcile warehouse stock",
    "longDesc": "Execute physical inventory counts with adjustment posting to reconcile system stock with actual counts",
    "subModule": "EWM-ST",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5i1e8g3-9l6i-4h5f-c8g3-2l4g5f9i6l3m"
  },
  {
    "id": "ewm-bp-value-added-services",
    "module": "ewm",
    "element": "bp",
    "name": "Value-Added Services",
    "desc": "Execute packaging, labeling, and kitting services in warehouse",
    "longDesc": "Perform value-added services such as repacking, labeling, kit building, and quality checks during warehouse processes",
    "subModule": "EWM-WO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a6j2f9h4-0m7j-4i6g-d9h4-3m5h6g0j7m4n"
  },
  {
    "id": "ewm-bp-cross-docking",
    "module": "ewm",
    "element": "bp",
    "name": "Cross-Docking",
    "desc": "Route inbound goods directly to outbound without putaway",
    "longDesc": "Bypass warehouse storage by directing received goods immediately to outbound delivery staging areas",
    "subModule": "EWM-OB",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b7k3g0i5-1n8k-4j7h-e0i5-4n6i7h1k8n5o"
  },
  {
    "id": "tm-bp-order-mgmt",
    "module": "tm",
    "element": "bp",
    "name": "Transportation Order Management",
    "desc": "Create and manage transportation orders and requirements",
    "longDesc": "Process transportation requirements from sales orders, purchase orders, and deliveries into transportation orders",
    "subModule": "TM-OD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c8l4h1j6-2o9l-4k8i-f1j6-5o7j8i2l9o6p"
  },
  {
    "id": "tm-bp-shipment-planning",
    "module": "tm",
    "element": "bp",
    "name": "Shipment Planning",
    "desc": "Plan and optimize shipments across carriers and routes",
    "longDesc": "Consolidate transportation requirements into shipments with route determination and carrier assignment optimization",
    "subModule": "TM-PL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d9m5i2k7-3p0m-4l9j-g2k7-6p8k9j3m0p7q"
  },
  {
    "id": "tm-bp-freight-order",
    "module": "tm",
    "element": "bp",
    "name": "Freight Order Management",
    "desc": "Create and execute freight orders with carrier assignment",
    "longDesc": "Build freight orders from transportation requirements, assign carriers, and manage execution with subcontracting",
    "subModule": "TM-FO",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e0n6j3l8-4q1n-4m0k-h3l8-7q9l0k4n1q8r"
  },
  {
    "id": "tm-bp-charge-calculation",
    "module": "tm",
    "element": "bp",
    "name": "Charge Calculation",
    "desc": "Calculate transportation charges using pricing profiles",
    "longDesc": "Determine freight charges using calculation profiles with rates, surcharges, and discounts based on transportation lanes",
    "subModule": "TM-CH",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1o7k4m9-5r2o-4n1l-i4m9-8r0m1l5o2r9s"
  },
  {
    "id": "tm-bp-shipment-execution",
    "module": "tm",
    "element": "bp",
    "name": "Shipment Execution",
    "desc": "Execute and monitor shipments with tracking events",
    "longDesc": "Track shipment execution with event-based milestones, carrier confirmations, and delivery proof",
    "subModule": "TM-SH",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a2p8l5n0-6s3p-4o2m-j5n0-9s1n2m6p3s0t"
  },
  {
    "id": "tm-bp-carrier-selection",
    "module": "tm",
    "element": "bp",
    "name": "Carrier Selection",
    "desc": "Select optimal carriers based on cost and service criteria",
    "longDesc": "Evaluate and assign carriers using selection profiles based on price, transit time, and service quality",
    "subModule": "TM-PL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b3q9m6o1-7t4q-4p3n-k6o1-0t2o3n7q4t1u"
  },
  {
    "id": "tm-bp-freight-settlement",
    "module": "tm",
    "element": "bp",
    "name": "Freight Settlement",
    "desc": "Settle freight charges with carriers via settlement documents",
    "longDesc": "Create settlement documents from freight orders for carrier invoicing and FI/CO integration",
    "subModule": "TM-CH",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c4r0n7p2-8u5r-4q4o-l7p2-1u3p4o8r5u2v"
  },
  {
    "id": "tm-bp-transport-planning",
    "module": "tm",
    "element": "bp",
    "name": "Transportation Planning",
    "desc": "Consolidate shipments and optimize transport capacity",
    "longDesc": "Optimize transport planning with vehicle routing, load consolidation, and capacity utilization across transportation lanes",
    "subModule": "TM-PL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d5s1o8q3-9v6s-4r5p-m8q3-2v4q5p9s6v3w"
  },
  {
    "id": "tm-bp-embargo-checking",
    "module": "tm",
    "element": "bp",
    "name": "Embargo and Compliance Checking",
    "desc": "Verify transportation compliance with legal and trade restrictions",
    "longDesc": "Check shipments against embargo lists, denied party screening, and trade compliance regulations before execution",
    "subModule": "TM-OD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "    uuid": "e6t2p9r4-0w7t-4s6q-n9r4-3w5r6q0t7w4x"
  }
];
if (typeof window !== "undefined") window.SAPFE_META = SAPFE_META;
