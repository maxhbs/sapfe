/* ===== data/sapfe-meta.js ===== */
// SAPfe Meta table — generated from SAPfe_meta_263.json; keep in sync.
const SAPFE_META = [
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
    "uuid": "6b888fca-83e0-4bd3-82fc-12d9caf92938"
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
      },
      {
        "tcode": "OKEQ",
        "desc": "Define CO Versions",
        "path": "Controlling → General Controlling → Organization → Maintain Versions"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "bf75bcb4-d9dc-44f1-b90a-9d8cc54891a4"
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
        "tcode": "OB62",
        "desc": "Assign Company Code to Chart of Accounts",
        "path": "Financial Accounting → General Ledger Accounting → Master Data → G/L Accounts → Preparations → Assign Company Code to Chart of Accounts"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "11da6e92-9005-4d09-8e67-1e00433273d5"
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
      },
      {
        "tcode": "OB29",
        "desc": "Define Fiscal Year Variant",
        "path": "Financial Accounting → Financial Accounting Global Settings → Fiscal Year → Define Fiscal Year Variant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "5c535f38-fdaa-4d45-99a4-72ba427633e7"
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
      "FAGL_SEGM"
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
    "uuid": "0db930b4-47c1-49de-94d6-26b54a9670ae"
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
      "OKBD"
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
    "uuid": "08844cf0-18c9-4e62-9641-f77fd3b34512"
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
    "uuid": "f3191cd4-9b13-41d7-aef4-bafb0f64cbca"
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
      },
      {
        "tcode": "EC08",
        "desc": "Define Chart of Depreciation",
        "path": "Financial Accounting → Asset Accounting → Organizational Structures → Copy Chart of Depreciation"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "84cefd36-a809-4181-9e80-3af2ca8e56a7"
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
    "uuid": "18c81194-18ed-4892-be0e-71593986ff99"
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
    "uuid": "7bd7131f-804c-4bdf-b08e-6453d7de725e"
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
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "bd91e01e-e3c5-4fe9-aa3d-9acac99d6d4b"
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
    "uuid": "62b5cacf-4eb6-456a-95fc-920f419bed1d"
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
      "OME4"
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
    "uuid": "19ead167-4d03-4246-a733-367cba331fc8"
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
    "uuid": "2d4e254a-74e3-4053-8d4a-381f90a571b9"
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
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "9f03601c-64f1-4ba3-b395-b621c3a1f34f"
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
      "MDLV"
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
    "uuid": "77998c20-e84a-4eaa-8ce7-03bb24c80987"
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
    "uuid": "077183b4-6e3c-4ac7-8cd3-22673ac15a9e"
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
    "uuid": "7f86ea97-d33a-4ac3-87e3-d57deadfa6bf"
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
    "uuid": "22cc9dfb-0a40-4403-bb19-a05add6c86c6"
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
    "uuid": "12b8b4fc-f1f8-42e7-bac0-59d5672e99d9"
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
        "tcode": "OVXJ",
        "desc": "Assign Sales Group to Sales Office",
        "path": "Enterprise Structure → Assignment → Sales and Distribution → Assign Sales Group to Sales Office"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "5c392111-6ee0-4c8f-80ca-9c3fe7a723f5"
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
        "tcode": "OVXC",
        "desc": "Assign Shipping Point to Plant",
        "path": "Enterprise Structure → Assignment → Logistics Execution → Assign Shipping Point to Plant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "88ae3488-1cbf-4f23-a24a-9b67ba5a3b3f"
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
    "tcode": [
      "OVX7"
    ],
    "table": [
      "TVLA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "4b6ed1b2-9f41-44cc-95ba-d11dd926e70d"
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
      "OVXT"
    ],
    "table": [
      "TTDS"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c978e01b-5022-45d3-b635-37ef9595faa4"
  },
  {
    "id": "credit-control-area",
    "module": "sd",
    "element": "os",
    "name": "Credit Control Area",
    "desc": "Organizational unit defining the scope of credit management",
    "longDesc": "Credit Control Area is an organizational unit that defines the scope of credit management. Customer credit limits are checked within this area during sales and distribution.",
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
    "cfg": [
      {
        "tcode": "OB45",
        "desc": "Define Credit Control Area",
        "path": "Enterprise Structure → Definition → Financial Accounting → Define Credit Control Area"
      },
      {
        "tcode": "OB38",
        "desc": "Assign Company Code to Credit Control Area",
        "path": "Enterprise Structure → Assignment → Financial Accounting → Assign Company Code to Credit Control Area"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "90ccd94b-156f-4f73-a890-f38f0fdd995e"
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
      "CSKA",
      "CSKB"
    ],
    "cfg": [
      {
        "tcode": "OBYE",
        "desc": "Create Cost Elements Automatically",
        "path": "Controlling → General Settings → Cost Element Accounting → Create Cost Elements Automatically"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "450cb032-20e0-46fa-9a02-68768ace3974"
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
      "CSKS",
      "CSSL"
    ],
    "cfg": [
      {
        "tcode": "OKA2",
        "desc": "Define Standard Hierarchy",
        "path": "Controlling → Cost Center Accounting → Master Data → Standard Hierarchy → Create Standard Hierarchy"
      },
      {
        "tcode": "OKB9",
        "desc": "Edit Automatic Account Assignment",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Manual Actual Postings → Edit Automatic Account Assignment"
      },
      {
        "tcode": "OKEON",
        "desc": "Define Standard Hierarchy (Reorganization)",
        "path": "Controlling → Cost Center Accounting → Master Data → Standard Hierarchy → Reorganize Standard Hierarchy"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "COOMKS01",
        "desc": "Customer fields for cost center master data"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e711a7cf-4cdb-4289-9da7-b2917cff0697"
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
      "AUFK",
      "COBRA"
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
      },
      {
        "tcode": "BS02",
        "desc": "Define Status Profile for Orders",
        "path": "Controlling → Internal Orders → Master Data → Define Status Profiles"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "COOPA003",
        "desc": "User-defined fields in internal order master data"
      },
      {
        "type": "SE18",
        "name": "BADI_ORDER_CK_COST",
        "desc": "BAdI for cost collection and settlement logic on internal orders; recommended in EHP5+ for order costing extensions"
      },
      {
        "type": "SE18",
        "name": "BADI_ORDER_VALIDITY",
        "desc": "BAdI for order number assignment and validity checks based on business rules for internal orders"
      },
      {
        "type": "SE18",
        "name": "COOM_AUTH_CHECK",
        "desc": "BAdI for granular authorization checks on internal orders, commonly used for project-code-level permission control"
      },
      {
        "type": "SMOD",
        "name": "COOPA002",
        "desc": "Customer function for master data maintenance of internal orders; SMOD enhancement for order master checks"
      },
      {
        "type": "SMOD",
        "name": "COOPA_01",
        "desc": "Customer check modules for internal orders; SMOD enhancement for order validation logic"
      },
      {
        "type": "SMOD",
        "name": "COOPA001",
        "desc": "User exit for internal order processing (order master checks at save)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "ed2194cb-c719-4a15-a34d-d91d6860bfaf"
  },
  {
    "id": "profit-center",
    "module": "co",
    "element": "md",
    "name": "Profit Center",
    "desc": "Internal profit responsibility unit",
    "longDesc": "Used for internal segment reporting (CO-PCA). Assigned to controlling area and can be mapped to a G/L account segment",
    "subModule": "CO-PCA",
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
      },
      {
        "tcode": "KE59",
        "desc": "Maintain Dummy Profit Center",
        "path": "Controlling → Profit Center Accounting → Master Data → Profit Centers → Maintain Dummy Profit Center"
      },
      {
        "tcode": "",
        "desc": "Define Profit Center Groups",
        "path": "Controlling → Profit Center Accounting → Master Data → Define Profit Center Groups"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "1642c61b-b6a9-4cac-a42a-fc983b3e3bb1"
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
    "enh": [
      {
        "type": "SE18",
        "name": "CRM_CHG_ACT_TYPE",
        "desc": "BAdI for changing the derivation of activity type when time confirmations are transferred into CO"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "7bc7b311-4c47-4b43-a90f-18449acf4839"
  },
  {
    "id": "statistical-key-figure",
    "module": "co",
    "element": "md",
    "name": "Statistical Key Figure",
    "desc": "Non-monetary metric for cost allocation",
    "longDesc": "Used as allocation base in assessment cycles (KSU1) and distribution cycles (KSV1). Can be maintained as fixed value or periodically updated from FI/HR data",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "KK01"
    ],
    "table": [
      "TKA03",
      "TKA07"
    ],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Statistical Key Figure Groups",
        "path": "Controlling → Cost Center Accounting → Master Data → Statistical Key Figures → Define Statistical Key Figure Groups"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "STAT_KEY_FIG_DET_ON_SAVE",
        "desc": "BDEF extension point for determining and validating statistical key figure field values during save"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e2d520ee-7b8e-42ad-946f-59d4353c7fa2"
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
      "SKA1",
      "SKB1",
      "SKAT"
    ],
    "cfg": [
      {
        "tcode": "OB53",
        "desc": "Define Retained Earnings Account",
        "path": "Financial Accounting → General Ledger → Master Records → G/L Accounts → Define Retained Earnings Account"
      },
      {
        "tcode": "OBC4",
        "desc": "Define Field Status Variant",
        "path": "Financial Accounting → Financial Accounting Global Settings → Field Status → Define Field Status Variants"
      },
      {
        "tcode": "OBD4",
        "desc": "Define G/L Account Group",
        "path": "Financial Accounting → Financial Accounting Global Settings → G/L Accounts → Define Account Groups"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "0fdbd1f7-7c70-48f8-afb5-23508843abf7"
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
      "ANLA",
      "ANLB",
      "ANLH",
      "ANLZ"
    ],
    "cfg": [
      {
        "tcode": "OAOA",
        "desc": "Define Asset Classes",
        "path": "Financial Accounting → Asset Accounting → Organizational Structures → Define Asset Classes"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "AIST0002",
        "desc": "Customer fields in asset master record"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "9058b7b8-5211-47c7-80a5-6e67dbe964ef"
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
        "tcode": "FI12",
        "desc": "Define House Banks",
        "path": "Financial Accounting → Bank Accounting → Bank Accounts → Define House Banks"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "1a6bffa9-510d-478e-82e1-1efc49c6fee0"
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
      "BUT000",
      "KNA1",
      "KNB1"
    ],
    "cfg": [
      {
        "tcode": "OBD2",
        "desc": "Define Account Groups with Screen Layout (Customers)",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Customer Accounts → Master Data → Preparations for Creating Customer Master Data → Define Account Groups with Screen Layout (Customers)"
      },
      {
        "tcode": "OBAR",
        "desc": "Define Account Groups with Screen Layout (Customers)",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Customer Accounts → Master Data → Define Account Groups"
      },
      {
        "tcode": "OBA3",
        "desc": "Define Customer Tolerance Groups",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Business Transactions → Tolerance Groups → Define Tolerance Groups for Customers/Vendors"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "CVI_CUSTOM_MAPPER",
        "desc": "BAdI for Customer Vendor Integration data mapping during BP maintenance"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "bd1fe0cb-f0c1-4afe-a293-4409e5946d64"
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
      "LFA1",
      "BUT000",
      "LFB1",
      "LFC1"
    ],
    "cfg": [
      {
        "tcode": "OBD3",
        "desc": "Define Account Groups with Screen Layout (Vendors)",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Vendor Accounts → Master Data → Preparations for Creating Vendor Master Data → Define Account Groups with Screen Layout (Vendors)"
      },
      {
        "tcode": "OBB8",
        "desc": "Define Terms of Payment",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Vendor Accounts → Master Data → Terms of Payment"
      },
      {
        "tcode": "OBA3",
        "desc": "Define Vendor Tolerance Groups",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Business Transactions → Tolerance Groups → Define Tolerance Groups for Customers/Vendors"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "VENDOR_ADD_DATA",
        "desc": "BAdI for additional vendor master data checks and screens"
      },
      {
        "type": "SE18",
        "name": "CVI_CUSTOM_MAPPER",
        "desc": "BAdI for Customer Vendor Integration mapping in S/4HANA BP"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e87d1300-bbc6-4cdc-9eb2-f4809d528543"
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
        "tcode": "OMS2",
        "desc": "Define Attributes of Material Types",
        "path": "Logistics - General → Material Master → Basic Settings → Material Types → Define Attributes of Material Types"
      },
      {
        "tcode": "OMSF",
        "desc": "Define Material Groups",
        "path": "Logistics - General → Material Master → Settings for Key Fields → Define Material Groups"
      },
      {
        "tcode": "OMSK",
        "desc": "Define Valuation Classes",
        "path": "Materials Management → Valuation and Account Assignment → Account Determination → Account Determination Without Wizard → Define Valuation Classes"
      },
      {
        "tcode": "OMWM",
        "desc": "Define Valuation Control",
        "path": "Materials Management → Valuation and Account Assignment → Account Determination → Define Valuation Control"
      },
      {
        "tcode": "",
        "desc": "Define Split Valuation",
        "path": "Materials Management → Valuation and Account Assignment → Split Valuation → Define Split Valuation"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_MATERIAL_CHECK",
        "desc": "BAdI for additional checks on material master data"
      },
      {
        "type": "SMOD",
        "name": "MGA00001",
        "desc": "Material Master: Checks and Enhancements"
      },
      {
        "type": "SMOD",
        "name": "MGA00002",
        "desc": "Enhancement for material master (customer subscreens for additional data)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "835960e0-75ce-4ada-85a0-cb7eb2d0de82"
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
      "LFA1",
      "BUT000",
      "LFM1",
      "LFB1"
    ],
    "cfg": [
      {
        "tcode": "OBD3",
        "desc": "Define Account Groups with Screen Layout (Vendors)",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Vendor Accounts → Master Data → Preparations for Creating Vendor Master Data → Define Account Groups with Screen Layout (Vendors)"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "VENDOR_ADD_DATA",
        "desc": "BAdI for additional vendor master data checks and screens"
      },
      {
        "type": "SE18",
        "name": "CVI_CUSTOM_MAPPER",
        "desc": "BAdI for Customer Vendor Integration mapping in S/4HANA BP"
      },
      {
        "type": "SE18",
        "name": "VENDOR_ADD_DATA_CS",
        "desc": "BAdI for customer-specific vendor master subscreen (company code data)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "4f0ed582-34ab-4af2-a8c1-c3d310801c3d"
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
        "tcode": "OMEV",
        "desc": "Activate Consignment Prices via Info Records",
        "path": "Materials Management → General Settings for Materials Management → Activate Consignment Prices via Info Records"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "MM06E001",
        "desc": "SMOD enhancement for purchasing info record conditions and EDI/price adoption"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "6b6163ed-90b9-451d-b2b9-0d495c34ad86"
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
    "uuid": "a5a472d1-5210-40df-af69-e7f7c7d2d0a8"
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
      "EQUK",
      "EQUP"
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
    "uuid": "1b08f7ae-a813-4326-ae2c-eeb859d7072a"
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
      "MCHA",
      "MCH1"
    ],
    "cfg": [
      {
        "tcode": "OMCE",
        "desc": "Define Batch Level and Activate Status Management",
        "path": "Logistics - General → Batch Management → Specify Batch Level and Activate Status Management"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BATCH_MASTER",
        "desc": "BAdI for batch master data checks and enhancements in MSC1N"
      },
      {
        "type": "SE18",
        "name": "MMIM_BATCH_MASTER",
        "desc": "BAdI for changing batch master data when posting a material document (e.g., country of origin); S/4HANA batch management enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "9ee9d494-ecfe-4f0b-97c0-57125cbbcc3d"
  },
  {
    "id": "service-master",
    "module": "mm",
    "element": "md",
    "name": "Service Master",
    "desc": "Master record for services procured externally",
    "longDesc": "Service Master is a master record that contains the description and basic data for services that are procured externally. It is used in service entry sheets and purchase orders for services.",
    "subModule": "MM-SRV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AC01"
    ],
    "table": [
      "ASMD"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "dcb2d3bc-87f6-4d6a-b8b6-a0e23c157339"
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
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_MATERIAL_CHECK",
        "desc": "BAdI for material master data checks"
      },
      {
        "type": "SMOD",
        "name": "MGA00001",
        "desc": "Material Master: Checks and Enhancements"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "aeb9a4e2-a455-4396-b1c0-ee42a3c2d2dc"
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
      "STPO",
      "STKO",
      "STAS"
    ],
    "cfg": [
      {
        "tcode": "OS27",
        "desc": "Define BOM Usage",
        "path": "Production → Basic Data → Bill of Material → BOM Usage"
      },
      {
        "tcode": "OS24",
        "desc": "Material Types Allowed in BOM Header",
        "path": "Production → Basic Data → Bill of Material → BOM Header → Material Types Allowed"
      },
      {
        "tcode": "OS14",
        "desc": "Material Types Allowed in BOM Items",
        "path": "Production → Basic Data → Bill of Material → BOM Items → Material Types Allowed"
      },
      {
        "tcode": "OS18",
        "desc": "Define BOM Item Categories",
        "path": "Production → Basic Data → Bill of Material → BOM Items → Define BOM Item Categories"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BOM_UPDATE",
        "desc": "BAdI for checking and modifying Bill of Material data on save"
      },
      {
        "type": "SMOD",
        "name": "PCSD0002",
        "desc": "Customer fields in BOM item master data"
      },
      {
        "type": "SE18",
        "name": "DOCUMENT_MAIN01",
        "desc": "BAdI interface for enterprise-specific document processing in order BOMs (PP-BD-BOM); used when customer-specific requirements apply to BOM document links"
      },
      {
        "type": "SE18",
        "name": "DOCUMENT_MAIN02",
        "desc": "BAdI interface for special checks in BOM document processing; complementary to DOCUMENT_MAIN01 for order BOM document handling"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "13b5afe1-724b-4d67-85b3-74c92f981e2f"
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
      },
      {
        "tcode": "OP19",
        "desc": "Define Standard Value Key",
        "path": "Production → Basic Data → Work Center → Standard Values → Define Standard Value Key"
      },
      {
        "tcode": "OP7B",
        "desc": "Define Work Center Standard Parameters",
        "path": "Production → Basic Data → Work Center → General Data → Define Standard Parameters"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CRAP0001",
        "desc": "Customer fields and checks in work center master data"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "dee32183-bd1a-4d77-89c7-f531d0f6136b"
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
      "PLPO",
      "PLAS",
      "PLFL",
      "PLMZ"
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
      },
      {
        "tcode": "OP00",
        "desc": "Define Operation Control Key",
        "path": "Production → Basic Data → Routing → Define Operation Control Key"
      },
      {
        "tcode": "OP50",
        "desc": "Define Material Type Assignment (Routing)",
        "path": "Production → Basic Data → Routing → Define Material Type Assignment"
      },
      {
        "tcode": "OPIS",
        "desc": "Define Routing Selection",
        "path": "Production → Basic Data → Routing → Define Routing Selection"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CPDO0001",
        "desc": "Customer-specific enhancements for routing operation master data"
      },
      {
        "type": "SE18",
        "name": "PPH_MD_SKIP_STD_DRP_RPLCTN",
        "desc": "BAdI in Production Engineering used to skip standard DRF replication of work center, routing or master recipe business objects"
      },
      {
        "type": "SE18",
        "name": "ROUTING_EXIT",
        "desc": "BAdI for customer enhancements in routing processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "717c330a-08b2-420d-9a91-e476d4c5d1ce"
  },
  {
    "id": "production-version",
    "module": "pp",
    "element": "md",
    "name": "Production Version",
    "desc": "Links BOM and Routing/Master Recipe; mandatory in S/4HANA for order creation",
    "longDesc": "Links BOM alternative with Routing group via MKAL. Valid from/to dates and lot size range control production version selection. In S/4HANA, Production Version is mandatory for all order types - orders cannot be created without a valid production version assigned to the material",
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
        "tcode": "",
        "desc": "Define Production Version Profile",
        "path": "Production → Master Data → Production Version → Determine Default Production Version"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "301bad7e-5521-4693-b1b6-c308c3944cf7"
  },
  {
    "id": "customer",
    "module": "sd",
    "element": "md",
    "name": "Customer",
    "desc": "Data for sales and distribution",
    "longDesc": "Sales area data determines pricing procedure, shipping point determination, and billing type. General data in BP/BUT000, company code data for AR, sales area data (KNVV) for SD",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "BP"
    ],
    "table": [
      "BUT000",
      "KNA1",
      "KNVV",
      "KNVI"
    ],
    "cfg": [
      {
        "tcode": "OBD2",
        "desc": "Define Account Groups with Screen Layout (Customers)",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Customer Accounts → Master Data → Preparations for Creating Customer Master Data → Define Account Groups with Screen Layout (Customers)"
      },
      {
        "tcode": "OVF2",
        "desc": "Define Sales Area for Customer Master",
        "path": "Sales and Distribution → Master Data → Business Partners → Customer → Customer Master Data → Prepare Customer Master Data → Define Sales Areas"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "CVI_CUSTOM_MAPPER",
        "desc": "BAdI for Customer Vendor Integration mapping during BP maintenance"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "3515a5f7-d6da-4a1b-b80f-ce8948d3365b"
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
        "tcode": "OVAW",
        "desc": "Define Item Category Groups",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Item → Define Item Category Groups"
      },
      {
        "tcode": "OVSY",
        "desc": "Define Transportation Groups",
        "path": "Logistics Execution → Transportation → Basic Transportation Functions → Routes → Route Determination → Define Transportation Groups"
      },
      {
        "tcode": "",
        "desc": "Define Loading Group",
        "path": "Logistics Execution → Shipping → Basic Shipping Functions → Define Loading Group"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_MATERIAL_CHECK",
        "desc": "BAdI for material master data checks"
      },
      {
        "type": "SMOD",
        "name": "MGA00001",
        "desc": "Material Master: Checks and Enhancements"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "dcfd2f35-fe08-4b13-833f-22134826f0c3"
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
      "KNMT"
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
    "uuid": "09ded2c8-4722-4b0b-9ae8-dab4b750b5ba"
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
      "KONH",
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
      },
      {
        "tcode": "V/V01",
        "desc": "Maintain Condition Exclusion Groups",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Condition Exclusion Groups"
      },
      {
        "tcode": "V/03",
        "desc": "Create Condition Tables",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Condition Tables"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "85c189c8-dbb2-45d5-aa4b-7b563f120354"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c7e3f5a2-4b9d-4e8f-a1c6-3d9b2e7f5a8c"
  },
  {
    "id": "internal-order-budgeting",
    "module": "co",
    "element": "bp",
    "name": "Internal Order Budgeting",
    "desc": "Budget planning and availability control for internal orders",
    "longDesc": "Plan the budget for internal orders and monitor availability control during posting",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "KO22",
      "KO24",
      "KO26"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKOB",
        "desc": "Define Budget Profile",
        "path": "Controlling → Internal Orders → Actual Postings → Budgeting → Define Budget Profile"
      },
      {
        "tcode": "KOAB",
        "desc": "Assign Budget Profile to Order Type",
        "path": "Controlling → Internal Orders → Actual Postings → Budgeting → Assign Budget Profile to Order Type"
      },
      {
        "tcode": "OK11",
        "desc": "Number Ranges for Budgeting",
        "path": "Controlling → Internal Orders → Actual Postings → Budgeting → Number Ranges for Budgeting"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b416ce44-f9f4-5ed8-aebf-9335d8804516"
  },
  {
    "id": "profit-center-planning",
    "module": "co",
    "element": "bp",
    "name": "Profit Center Planning",
    "desc": "Planning of revenue and expense for profit centers",
    "longDesc": "Plan revenue, expense and transfer prices for profit centers for the planning horizon",
    "subModule": "CO-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Planning",
    "tcode": [
      "7KE1"
    ],
    "table": [],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_GL_PLANNING",
        "desc": "BAdI for additional validation of plan data records in profit center planning and G/L planning"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "bb91499a-9088-56cc-994f-3e26463616e8"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d1f6e8b3-5c7a-4f2e-b8d4-9a1c3e5f7b2d"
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
    "grouping": "Planning",
    "tcode": [
      "CK11N",
      "CK24",
      "CK40N"
    ],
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
    "uuid": "a3b42a6c-ec3d-48bf-92a5-e5a29cec3430"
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
    "grouping": "Planning",
    "tcode": [
      "CK11N"
    ],
    "table": [
      "KEKO",
      "KEPH",
      "KIS1"
    ],
    "cfg": [
      {
        "tcode": "OKKN",
        "desc": "Define Costing Variant",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Costing Variants"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "COPCP005",
        "desc": "User exit for material valuation in product cost planning"
      },
      {
        "type": "SE18",
        "name": "COPCP_VALUATION",
        "desc": "BAdI for custom valuation logic in standard cost estimation; used to override standard material valuation during product costing"
      },
      {
        "type": "SMOD",
        "name": "COPCP002",
        "desc": "Enhancement for product costing (valuation variant / cost estimate components)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f65e9c79-249f-4836-8425-5c040be73313"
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
    "grouping": "Planning",
    "tcode": [
      "CK40N"
    ],
    "table": [
      "KEKO",
      "KEPH"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "CK_KALK",
        "desc": "BAdI for hook processing during costing run and hierarchy explosion in product cost planning"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b595b6eb-8c85-48eb-a637-a72df193ee6f"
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
    "grouping": "Planning",
    "tcode": [
      "CK24"
    ],
    "table": [
      "KEKO"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "45d20ce8-709d-469a-b3ad-8ed824c8775b"
  },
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
    "grouping": "Posting",
    "tcode": [
      "KB11N",
      "KB41N"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a3f7c91e-5d8b-4a2c-b6f1-9e7d3c8a4b2f"
  },
  {
    "id": "profit-center-manual-posting",
    "module": "co",
    "element": "bp",
    "name": "Profit Center Manual Posting",
    "desc": "Manual posting and reposting of profit center documents",
    "longDesc": "Manually enter or repost profit center documents to correct actual postings",
    "subModule": "CO-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "9KE0"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d193cdcb-f055-5d9c-bdf8-b3b3760fe165"
  },
  {
    "id": "actual-activity-allocation",
    "module": "co",
    "element": "bp",
    "name": "Actual Activity Allocation",
    "desc": "Allocation of actual activities between CO objects",
    "longDesc": "Allocate actual activity quantities and costs between CO objects such as cost centers and orders",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "KB21N",
      "KB24N"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "2e8b8c69-dbb7-50b0-bf8a-3581a77d476f"
  },
  {
    "id": "allocation",
    "module": "co",
    "element": "bp",
    "name": "Allocation",
    "desc": "Cost allocation between CO objects",
    "longDesc": "Includes assessment and distribution methods for period-end cost allocation",
    "subModule": "CO-OM-CCA / CO-OM-OPA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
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
        "tcode": "KSES",
        "desc": "Maintain Allocation Structures",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Period-End Closing → Assessment → Maintain Allocation Structures"
      },
      {
        "tcode": "KCAU",
        "desc": "Specify Receiver Types for Assessment",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Period-End Closing → Assessment → Specify Receiver Types for Assessment"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "KOMK_FILL",
        "desc": "BAdI for filling internal billing condition fields during allocation and activity allocation processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b8d2e4f1-7a9c-4d3f-b5e6-2c8a1f4e7d9b"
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
    "grouping": "Closing",
    "tcode": [
      "KSU5"
    ],
    "table": [
      "COSP",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "KSES",
        "desc": "Maintain Allocation Structures",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Period-End Closing → Assessment → Maintain Allocation Structures"
      },
      {
        "tcode": "KCAU",
        "desc": "Specify Receiver Types for Assessment",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Period-End Closing → Assessment → Specify Receiver Types for Assessment"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "4b3cc9e1-ab20-4cd2-be71-7b56267ba167"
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
    "grouping": "Closing",
    "tcode": [
      "KSV5"
    ],
    "table": [
      "COSP",
      "COEP"
    ],
    "cfg": [
      {
        "tcode": "KCAU",
        "desc": "Specify Receiver Types for Distribution",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Period-End Closing → Distribution → Specify Receiver Types for Distribution"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e674199f-8c27-4376-a822-aa7575b35aed"
  },
  {
    "id": "template-allocation",
    "module": "co",
    "element": "bp",
    "name": "Template Allocation",
    "desc": "Template-based allocation supporting activity-based costing",
    "longDesc": "Use allocation templates to distribute costs, supporting activity-based costing scenarios",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "CPTA",
      "CPTB",
      "CPTD"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "4b3eb1b7-4311-59a3-83d4-730df0ba9168"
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
    "grouping": "Closing",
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
    "enh": [
      {
        "type": "SE18",
        "name": "FINS_COOM_DYNAMIC_OH_FLDS",
        "desc": "BAdI for activating additional fields as grouping parameters in event-based overhead calculation; enables fields such as Accounting Indicator to be used for overhead grouping"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a4c9e7f2-8f5d-4c3a-b7e2-1d3f6e8a9b5c"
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
    "grouping": "Closing",
    "tcode": [
      "KKAX",
      "KKAO"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Results Analysis Keys",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Results Analysis → Define Results Analysis Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "190bae39-dfac-4db8-bb53-17f451f6f2d0"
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
    "grouping": "Closing",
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
    "uuid": "68b06be8-7fdf-47ea-8724-757023a28c2a"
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
    "grouping": "Closing",
    "tcode": [
      "KO88",
      "CO88"
    ],
    "table": [
      "COBK",
      "COEP",
      "COBRB"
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
    "uuid": "216e9124-7cfc-4ecd-96cb-fdff1ed180bc"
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
    "grouping": "Closing",
    "tcode": [
      "CKMLCP"
    ],
    "table": [
      "CKMLHD",
      "CKMLPP",
      "CKMLCR",
      "CKMLCP"
    ],
    "cfg": [
      {
        "tcode": "OMX1",
        "desc": "Activate Material Ledger",
        "path": "Controlling → Product Cost Controlling → Actual Costing → Material Ledger → Basic Settings → Activate Material Ledger"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_GET_DEF_CCS",
        "desc": "BAdI for modifying actual cost component split during material ledger update; used to reassign variances to cost components and cost elements"
      },
      {
        "type": "SE18",
        "name": "CKML_COST_SPLIT",
        "desc": "BAdI for cost splitting in actual costing and material ledger, including multi-level price determination scenarios"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "91b45a7b-3f32-4dcf-90ee-0c2bdf3b529a"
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
    "grouping": "Closing",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "78bb144c-7d26-4cad-8fa3-0a2c548715d2"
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
    "grouping": "Closing",
    "tcode": [
      "CKMLCP"
    ],
    "table": [
      "MLHD",
      "MLIT"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ddb4ea58-5801-4ebc-8d87-59eb4a139b1f"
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
    "grouping": "Closing",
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
      },
      {
        "tcode": "KEDR",
        "desc": "Characteristic Derivation (CO-PA)",
        "path": "Controlling → Profitability Analysis → Master Data → Characteristic Derivation"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "COPA0002",
        "desc": "Enhancement for value field derivation in CO-PA; activated via KE4U valuation strategy and used for value-side user exits"
      },
      {
        "type": "SMOD",
        "name": "COPA0004",
        "desc": "Enhancement for currency translation in CO-PA; SMOD-based user exit for currency conversion logic"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "080f3913-975d-4a69-8549-6e71e08d1beb"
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
    "grouping": "Closing",
    "tcode": [
      "KE28"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ec90b3c6-3c89-4583-afca-fdc33d351fd7"
  },
  {
    "id": "open-close-co-periods",
    "module": "co",
    "element": "bp",
    "name": "Open/Close CO Periods",
    "desc": "Open and close CO posting periods",
    "longDesc": "Open and close posting periods in Controlling for CO postings",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "OKP1"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OKP1",
        "desc": "Change Period Block (CO Period Close)",
        "path": "Controlling → General Controlling → Period Close → Change Period Block"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "292d94d7-96df-5c5c-bab1-2fcb483cfb57"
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
    "grouping": "Posting",
    "tcode": [
      "FB50",
      "FB08"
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
      },
      {
        "tcode": "OB28",
        "desc": "Define Validation/Substitution",
        "path": "Financial Accounting → Financial Accounting Global Settings → Business Transactions → Validation/Substitution"
      },
      {
        "tcode": "",
        "desc": "Post Automatically Only (Invoices)",
        "path": "Financial Accounting → Accounts Payable → Business Transactions → Incoming Invoices → Post Automatically Only"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "FAGL_POSTING_BADI_50",
        "desc": "BAdI for validation and substitution during G/L posting; commonly used for financial document posting checks in ECC and S/4HANA"
      },
      {
        "type": "SE18",
        "name": "FI_HEADER_SUB_1300",
        "desc": "BAdI for customer invoice header subscreens (enjoy transactions FB70)"
      },
      {
        "type": "SE18",
        "name": "FI_ITEM_SUB_1300",
        "desc": "BAdI for customer invoice item subscreens (enjoy transactions FB70)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f50c406d-b6ed-4212-94d9-78fc2daf31ac"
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
    "grouping": "Posting",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "2f7868c6-de65-49b8-8f96-4cd639aceec0"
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
    "grouping": "Posting",
    "tcode": [
      "F-28",
      "F-32"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "FI12",
        "desc": "Define House Banks",
        "path": "Financial Accounting → General Ledger → Business Transactions → House Banks → Edit House Banks"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c252b510-ce37-4c04-80ab-b6b5fb1d58cb"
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
    "grouping": "Posting",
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
        "type": "SE18",
        "name": "FAGL_ITEMS_SUBSTITUTION",
        "desc": "BAdI for substituting vendor invoice line items during FB60 posting; relevant for AP invoice field derivation"
      },
      {
        "type": "SE18",
        "name": "BADI_FDCB_SUBBAS01",
        "desc": "BAdI for vendor invoice subscreens (enjoy transactions FB60)"
      },
      {
        "type": "SE18",
        "name": "BADI_FDCB_SUBBAS02",
        "desc": "BAdI for vendor invoice subscreens (enjoy transactions FB60)"
      },
      {
        "type": "SE18",
        "name": "BADI_FDCB_SUBBAS03",
        "desc": "BAdI for vendor invoice subscreens (enjoy transactions FB60)"
      },
      {
        "type": "SE18",
        "name": "BADI_FDCB_SUBBAS04",
        "desc": "BAdI for vendor invoice subscreens (enjoy transactions FB60)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "4b367e97-78a6-48b8-b482-913e814074a3"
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
    "grouping": "Posting",
    "tcode": [
      "F-53",
      "F110",
      "F-44"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "FI12",
        "desc": "Define House Banks",
        "path": "Financial Accounting → General Ledger → Business Transactions → House Banks → Edit House Banks"
      },
      {
        "tcode": "FBZP",
        "desc": "Configure Payment Program",
        "path": "Financial Accounting → Accounts Payable → Business Transactions → Outgoing Payments → Automatic Outgoing Payments → Payment Method/Bank Selection for Payment Program"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "5763aa8b-b0a3-4453-a16a-6475017918af"
  },
  {
    "id": "automatic-payment-run",
    "module": "fi",
    "element": "bp",
    "name": "Automatic Payment Run",
    "desc": "Automatic payment run for outgoing payments",
    "longDesc": "Run the automatic payment program to pay open vendor and customer items",
    "subModule": "FI-BL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "F110"
    ],
    "table": [
      "REGUH",
      "REGUP"
    ],
    "cfg": [
      {
        "tcode": "FBZP",
        "desc": "Define Payment Program Settings",
        "path": "Financial Accounting → Accounts Payable → Business Processes → Outgoing Payments → Automatic Outgoing Payments → Configure All Payment Program Settings"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "FI_F110_SCHEDULE_JOB",
        "desc": "BAdI for checks and actions when scheduling payment run F110"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "922ff63a-0283-5c10-bc69-459fc286c3a7"
  },
  {
    "id": "down-payment",
    "module": "fi",
    "element": "bp",
    "name": "Down Payment",
    "desc": "Down payment received and posted",
    "longDesc": "Post down payments received from customers or made to vendors",
    "subModule": "FI-AR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "F-29",
      "F-48"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OBXR",
        "desc": "Define Reconciliation Accounts for Customer Down Payments",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Business Transactions → Down Payment Received → Define Reconciliation Accounts for Customer Down Payments"
      },
      {
        "tcode": "OBYR",
        "desc": "Define Alternative Reconciliation Account for Down Payments",
        "path": "Financial Accounting → Accounts Receivable and Accounts Payable → Business Transactions → Down Payment Made → Define Alternative Reconciliation Account for Down Payments"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "8aa9ec14-2e22-5632-a03d-47f517a0c265"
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
    "grouping": "Posting",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "661b250a-bd9b-443f-a9f5-9ad8781b6e4c"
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
    "grouping": "Posting",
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
        "name": "FEB00001",
        "desc": "User exit for electronic bank statement and bank reconciliation processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "1fd951bb-b126-4e36-834d-5b35ff4c3284"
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
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "AS01",
      "AB01"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "4dbffdea-d31f-4aaf-8ac7-e78e36c1fa13"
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
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "ABUMN",
      "ABAWAN"
    ],
    "table": [
      "ANLA"
    ],
    "cfg": [
      {
        "tcode": "AO75",
        "desc": "Define Transaction Types for Transfers (Acquisition)",
        "path": "Financial Accounting → Asset Accounting → Transactions → Transfers → Define Transaction Types for Transfers (Acquisition)"
      },
      {
        "tcode": "AO76",
        "desc": "Define Transaction Types for Transfers (Retirement)",
        "path": "Financial Accounting → Asset Accounting → Transactions → Transfers → Define Transaction Types for Transfers (Retirement)"
      },
      {
        "tcode": "AO73",
        "desc": "Define Asset Transaction Type",
        "path": "Financial Accounting → Asset Accounting → Transactions → Define Asset Transaction Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_FIAA_NUMBER",
        "desc": "BAdI for controlling number assignment during mass transfer in Asset Accounting"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "883abbc6-9fd2-40b0-b9a0-87c536953e15"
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
    "level": "",
    "parentID": "",
    "grouping": "Posting",
    "tcode": [
      "ABAON"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "AO74",
        "desc": "Define Transaction Types for Retirements",
        "path": "Financial Accounting → Asset Accounting → Transactions → Retirements → Define Transaction Types for Retirements"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "40ed0706-df3b-4aec-86af-42227bd22b5b"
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
    "grouping": "Closing",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "0872f6ed-55a9-41c3-aaa9-6f0d971031de"
  },
  {
    "id": "recurring-entries",
    "module": "fi",
    "element": "bp",
    "name": "Recurring Entries",
    "desc": "Recurring and periodic postings",
    "longDesc": "Post recurring and periodic entries using recurring entry documents",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "FBD1",
      "F.14"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ab21c71c-3edd-5d9f-8021-d418e5b1edfb"
  },
  {
    "id": "accruals-deferrals",
    "module": "fi",
    "element": "bp",
    "name": "Accruals & Deferrals",
    "desc": "Accrual and deferral postings",
    "longDesc": "Post accruals and deferrals to assign expenses and revenues to the correct period",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "FBS1",
      "F.81"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Reason Codes",
        "path": "Financial Accounting → General Ledger Accounting → Business Transactions → Closing → Valuate → Accrual/Deferral Postings → Define Reason Codes"
      },
      {
        "tcode": "",
        "desc": "Define Default Values for Reversal",
        "path": "Financial Accounting → General Ledger Accounting → Business Transactions → Closing → Valuate → Accrual/Deferral Postings → Define Default Values for Reversal"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b29e93ae-739b-523d-a4a1-30f41e456faf"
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
    "level": "",
    "parentID": "",
    "grouping": "Closing",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "65251ce2-5b5f-4b4b-8172-9c2b4652e648"
  },
  {
    "id": "automatic-grir-clearing",
    "module": "fi",
    "element": "bp",
    "name": "Automatic & GR/IR Clearing",
    "desc": "Automatic clearing of GR/IR items",
    "longDesc": "Automatically clear GR/IR open items by assigning invoices to goods receipts",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "F.13",
      "F.19"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (WRX)",
        "path": "Financial Accounting → Financial Accounting Global Settings → Ledgers → Ledger → Posting to the General Ledger → Automatic Postings → Configure Automatic Postings"
      },
      {
        "tcode": "OB74",
        "desc": "Define Automatic Clearing / Open Item Clearing",
        "path": "Financial Accounting → Financial Accounting Global Settings → Business Transactions → Define Automatic Clearing"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a72347e8-1653-5023-aa10-8869fed12ade"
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
    "grouping": "Closing",
    "tcode": [
      "FAGL_FCV"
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
        "type": "SE18",
        "name": "FAGL_FC_VALUATION",
        "desc": "BAdI for foreign currency valuation; interface confirmed in SAP standard for closing activities"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "01f27da0-965c-4aef-bfc2-2624b157fd03"
  },
  {
    "id": "tax-reporting-clearing",
    "module": "fi",
    "element": "bp",
    "name": "Tax Reporting & Clearing",
    "desc": "Tax reporting and clearing postings",
    "longDesc": "Report and clear tax items including input/output tax and withholding tax",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "S_ALR_87012357"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "FTXP",
        "desc": "Define Tax Codes",
        "path": "Financial Accounting → Financial Accounting Global Settings → Tax on Sales/Purchases → Calculation → Define Tax Codes"
      },
      {
        "tcode": "OB40",
        "desc": "Define Tax Accounts",
        "path": "Financial Accounting → Financial Accounting Global Settings → Tax on Sales/Purchases → Posting → Define Tax Accounts"
      },
      {
        "tcode": "OBWW",
        "desc": "Define Withholding Tax",
        "path": "Financial Accounting → Financial Accounting Global Settings → Withholding Tax → Define Withholding Tax Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ab4b0706-25c5-5ec3-a085-f8c9875ba6da"
  },
  {
    "id": "open-close-posting-periods",
    "module": "fi",
    "element": "bp",
    "name": "Open/Close Posting Periods",
    "desc": "Open and close FI posting periods",
    "longDesc": "Open and close posting periods in Financial Accounting",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "OB52"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OB52",
        "desc": "Open and Close Posting Periods",
        "path": "Financial Accounting → Financial Accounting Global Settings → Tools → Open and Close Posting Periods"
      },
      {
        "tcode": "OBBO",
        "desc": "Define Posting Period Variant",
        "path": "Financial Accounting → Financial Accounting Global Settings → Tools → Define Posting Period Variants"
      },
      {
        "tcode": "OBBP",
        "desc": "Assign Posting Period Variant",
        "path": "Financial Accounting → Financial Accounting Global Settings → Tools → Assign Posting Period Variant"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "41fc8c8f-ee83-51f2-b842-1a55d21009ed"
  },
  {
    "id": "asset-year-end-closing",
    "module": "fi",
    "element": "bp",
    "name": "Asset Year-End Closing",
    "desc": "Asset accounting year-end closing",
    "longDesc": "Perform asset accounting year-end closing including depreciation and asset balance carryforward",
    "subModule": "FI-AA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Closing",
    "tcode": [
      "AJAB",
      "AJRW"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "8f544183-0864-5950-aa43-63bfc03c251d"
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
    "grouping": "Closing",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "71e05954-5aad-4364-8077-5a5fc5e99cdf"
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
        "tcode": "",
        "desc": "Define PO Document Types",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f1ca5398-bdc1-4cb0-8a31-48d6248259a9"
  },
  {
    "id": "purchase-requisition-create",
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
      },
      {
        "tcode": "OMEB",
        "desc": "Define Document Types for PR",
        "path": "Materials Management → Purchasing → Purchase Requisition → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_REQ_CUST",
        "desc": "BAdI for purchase requisition processing: header, item and account assignment"
      },
      {
        "type": "SMOD",
        "name": "MEREQ001",
        "desc": "Customers own data in purchase requisition"
      },
      {
        "type": "SE18",
        "name": "ME_REQ_POSTED",
        "desc": "BAdI triggered after a purchase requisition is posted"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f4e3f404-f69f-4204-8989-31306d155837"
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
        "tcode": "",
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
        "name": "MM06E005",
        "desc": "Customer fields in purchasing document including RFQ"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c82efdfe-f4bd-4e9d-95aa-eaaee8a0b504"
  },
  {
    "id": "contract",
    "module": "mm",
    "element": "bp",
    "name": "Contract",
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
        "tcode": "",
        "desc": "Define Contract Document Types",
        "path": "Materials Management → Purchasing → Contract → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BAdI for purchasing document processing including contracts"
      },
      {
        "type": "SMOD",
        "name": "MM06E005",
        "desc": "Customer fields and checks in purchasing documents"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "20dee96c-9bca-42e7-ace3-e4a36f078ef8"
  },
  {
    "id": "scheduling-agreement",
    "module": "mm",
    "element": "bp",
    "name": "Scheduling Agreement",
    "desc": "Scheduling agreement purchasing process",
    "longDesc": "Create and manage purchasing scheduling agreements with delivery schedules",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [
      "ME31L"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Document Types for Scheduling Agreement",
        "path": "Materials Management → Purchasing → Scheduling Agreement → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BAdI for scheduling agreement processing in ME31L"
      },
      {
        "type": "SMOD",
        "name": "MM06E005",
        "desc": "Customer fields in purchasing scheduling agreements"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "120237f9-b974-5265-b231-6f0e02f2eac3"
  },
  {
    "id": "purchase-order",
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
      "ME21N",
      "ME29N",
      "ME57",
      "ME59N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Document Types for PO",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      },
      {
        "tcode": "OME2",
        "desc": "Define Purchasing Document Type",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      },
      {
        "tcode": "",
        "desc": "Define Field Selection for Purchasing",
        "path": "Materials Management → Purchasing → Purchase Order → Define Field Selection"
      },
      {
        "tcode": "",
        "desc": "Release Procedure for Purchase Orders",
        "path": "Materials Management → Purchasing → Purchase Order → Edit Release Procedure"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BAdI for PO processing: header, item and account assignment"
      },
      {
        "type": "SMOD",
        "name": "MM06E005",
        "desc": "Customer fields in purchasing document"
      },
      {
        "type": "SMOD",
        "name": "MM06E003",
        "desc": "Number range and document number for purchasing documents; SMOD enhancement for custom number assignment logic"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "151dc39d-1b96-4fed-87e7-a5663c1615a8"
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
    "level": "2",
    "parentID": "purchasing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OMD9",
        "desc": "Define Special Procurement Types",
        "path": "Production → Material Requirements Planning → Master Data → Define Special Procurement Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f5f42017-a310-49ba-b642-095407420c7a"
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
    "level": "3",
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
        "tcode": "OMD9",
        "desc": "Define Special Procurement Types",
        "path": "Production → Material Requirements Planning → Master Data → Define Special Procurement Types"
      },
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings",
        "path": "Materials Management → Valuation and Account Assignment → Account Determination → Account Determination Without Wizard → Configure Automatic Postings"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "2393a4e3-7813-40f5-9db2-f2e0eaa93187"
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
    "level": "3",
    "parentID": "special-procurement",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d8e9e219-4f12-4b25-b571-59a71905c689"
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
    "level": "3",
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
    "enh": [
      {
        "type": "SMOD",
        "name": "SRVESLL",
        "desc": "User exit for service entry sheet line item checks and modifications"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b6581822-0966-4452-86d2-8c2d5f1bfd1e"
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
        "type": "SE18",
        "name": "ME_CHECK_SOURCES",
        "desc": "BAdI for additional checks during source determination"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e195cba7-e80c-4244-adde-dc1e4a0da026"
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
      "ELBK",
      "ELBP"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d0902e29-6a1d-4659-8474-4c521a3d1edf"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "7a03f013-df65-432d-b022-4669abd9a16b"
  },
  {
    "id": "goods-receipt-posting",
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
      "MSEG",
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
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO goods receipt processing"
      },
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation during goods receipt"
      },
      {
        "type": "SE18",
        "name": "MB_MIGO_ITEM_BADI",
        "desc": "BAdI in MIGO for changing item data during goods movements; used for item-level validation and modification"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a4080da8-d8e9-4738-9753-e6bc11590bfc"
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
        "type": "SE18",
        "name": "MB_RESERVATION_BADI",
        "desc": "BAdI for checking and changing material reservation data in MB21"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "79ae08bf-1777-4de7-8733-683baeaf6b8c"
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
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document processing during goods issue"
      },
      {
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO goods issue checks and custom fields"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a4c50b00-b257-45be-9b2c-51030ab0098c"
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
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO stock transfer goods movement"
      },
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation during stock transfer"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "228dd6fc-c574-4439-ba2c-3f23b9cbce7f"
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
        "type": "SE18",
        "name": "BADI_MB_PHYSICAL_INVENTORY",
        "desc": "BAdI interface for physical inventory processing; used for custom logic in count and adjustment scenarios"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "4e4bd0c4-b64d-4ff5-b7d5-05fffe0cfb5e"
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
        "desc": "Define Tolerances for Invoice Verification",
        "path": "Materials Management → Logistics Invoice Verification → Invoice Verification → Define Tolerances"
      },
      {
        "tcode": "OMRX",
        "desc": "Define Invoice Verification Document Types",
        "path": "Materials Management → Logistics Invoice Verification → Invoice Verification → Define Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MRM_HEADER_CHECK",
        "desc": "BAdI for invoice verification header checks in MIRO"
      },
      {
        "type": "SMOD",
        "name": "MRMH0002",
        "desc": "User exit for Logistics Invoice Verification checks"
      },
      {
        "type": "SE18",
        "name": "BADI_MIRO_ACCOUNTING",
        "desc": "BAdI for FI document posting from MIRO; used for FI document field enhancement and automatic posting rules"
      },
      {
        "type": "SE18",
        "name": "BADI_MIRO_CALCULATION",
        "desc": "BAdI for invoice calculation engine in MIRO; used for amount calculation and tax validation logic"
      },
      {
        "type": "SMOD",
        "name": "EXIT_SAPLMRMH_014",
        "desc": "User exit for final validation before saving an invoice in MIRO/MIRA; widely used for core three-way match checks in ECC"
      },
      {
        "type": "SMOD",
        "name": "MRMH0001",
        "desc": "Enhancement for Logistics Invoice Verification (item text / header text modifications)"
      },
      {
        "type": "SE18",
        "name": "INVOICE_UPDATE",
        "desc": "BAdI for customer enhancements when invoices are created/changed in Logistics Invoice Verification"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "1c663236-77fb-44d6-a3c1-3b99eb84659b"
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
        "type": "SE18",
        "name": "MRM_RELEASE_CHECK",
        "desc": "BAdI for additional checks during invoice release in MRBR"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "bb934d5e-2c95-4c09-b90c-6c0dc63e9f15"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "4e15ec2f-58fb-4be5-90c5-20bbc7abb294"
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
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "d93d04c5-5416-4b5d-99f4-8f6875a54bbc"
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
        "tcode": "",
        "desc": "Define Planning Strategy",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Planning Strategies"
      },
      {
        "tcode": "OMIQ",
        "desc": "Define Consumption Mode",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Consumption"
      },
      {
        "tcode": "OPSD",
        "desc": "Define Planning Strategy",
        "path": "Production → Demand Management → Planned Independent Requirements → Define Planning Strategies"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "61296cf7-8fcd-4a2a-8833-f79500800b53"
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
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "478770b2-ef5d-4e2e-bb16-c14f3d508494"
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
    "uuid": "2ef3d8ef-ef2c-4fef-9df2-f88ca2a95123"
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
    "uuid": "27dee128-c8f7-49a1-90fb-852ea58c5ce9"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b139411d-e917-4f2f-8444-5fc700d40363"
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
        "type": "SE18",
        "name": "MD_EXT_SUP",
        "desc": "BAdI for determining issuing storage location from stock during MRP"
      },
      {
        "type": "SE18",
        "name": "MD_MODIFY_SOURCE",
        "desc": "BAdI for modifying source of supply determination during MRP"
      },
      {
        "type": "SE18",
        "name": "MD_MRP_LIST",
        "desc": "BAdI for additional processing of the MRP list; used to enrich or modify the MRP list output"
      },
      {
        "type": "SE18",
        "name": "MD_MRP_PARAMETERS",
        "desc": "BAdI for changing MRP planning parameters; used to influence MRP control parameters per plant or scenario"
      },
      {
        "type": "SE18",
        "name": "MD_ADD_ELEMENTS",
        "desc": "BAdI for adding elements in MRP (planned orders / purchase requisitions)"
      },
      {
        "type": "SE18",
        "name": "MD_CHANGE_MRP_DATA",
        "desc": "BAdI for changing MRP-relevant data before the planning run"
      },
      {
        "type": "SMOD",
        "name": "M61X0001",
        "desc": "Enhancement for MRP (purchase requisition / planned order creation user exits)"
      },
      {
        "type": "SMOD",
        "name": "M61X0002",
        "desc": "Enhancement for MRP (MRP controller / lot size calculation exits)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "33adf95d-679e-49f1-b279-02b6969c6d3a"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "3bb70414-c301-4b0a-b86c-238eb52f38f8"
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
      },
      {
        "tcode": "OMPK",
        "desc": "Lot Size & Scheduling Parameters",
        "path": "Production → MRP → Planning Parameters → Lot Size Calculation"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "1807c44e-e7ae-4ccf-b23e-23064bb02c09"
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
      },
      {
        "tcode": "OS30",
        "desc": "BOM Explosion",
        "path": "Production → Basic Data → Bill of Material → BOM Explosion"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "565a51c7-976a-4ec1-8fdc-56fa65b83044"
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
        "tcode": "",
        "desc": "Define Order Profile",
        "path": "Production → Procurement Proposals → Planned Orders → Define Order Profile"
      },
      {
        "tcode": "OME8",
        "desc": "Define Document Types for Purchase Orders",
        "path": "Materials Management → Purchasing → Purchase Order → Define Document Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "0287f889-7bff-4f96-9054-b46f8af35cde"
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "4a0e0cdc-c3d4-4724-b931-06298c3f6a16"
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
        "name": "PPCO0001",
        "desc": "Application development: PP orders (creation, change, update)"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for production order creation and modification"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "4747f996-22cc-4c7d-a940-29d4a1af4dde"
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
      },
      {
        "tcode": "OPU5",
        "desc": "Scheduling Parameters for Task Lists",
        "path": "Production → Capacity Planning → Scheduling → Define Scheduling Parameters"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "265ac04e-f43a-4dd4-915a-ed35c45bc5e7"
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
    "uuid": "d40560ac-fcf2-4793-b49e-2fca6038a723"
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
    "cfg": [
      {
        "tcode": "OMD9",
        "desc": "Define Special Procurement Types",
        "path": "Production → Material Requirements Planning → Master Data → Define Special Procurement Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "151db021-7703-438e-9d25-cb8571faecf9"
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
      "CO02",
      "CO05N"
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
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for checks and actions during production order release"
      },
      {
        "type": "SMOD",
        "name": "PPCO0001",
        "desc": "Enhancement for PP order processing including release"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a6108201-0d18-411c-a6e5-253319cb4f77"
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
        "tcode": "OVZ2",
        "desc": "Define Checking Groups",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Availability Check with ATP Logic → Define Checking Groups"
      },
      {
        "tcode": "OVZ9",
        "desc": "Define Scope of Availability Check",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Availability Check with ATP Logic → Define Scope of Availability Check"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "PPCO0002",
        "desc": "User exit for production order availability check enhancement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "1543271f-1582-456f-a63c-ee3f5b6ca969"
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
        "tcode": "OMK0",
        "desc": "Link to PP interface",
        "path": "Logistics Execution → Warehouse Management → Interfaces → Define Production"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f4ea7a97-de0c-4549-8845-c0c1ecc829e0"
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
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for work order update during goods issue"
      },
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation during goods issue"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_GOODSMVT",
        "desc": "BAdI for automatic goods movements related to production and process orders; used to influence storage location determination and movement data during order-related postings"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a0fb6123-f615-4efe-a7f0-089443412913"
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
      },
      {
        "tcode": "OP67",
        "desc": "Confirmation Parameters",
        "path": "Production → Shop Floor Control → Execution → Confirmation Parameters"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "CONFPP05",
        "desc": "Customer-specific enhancements for production order confirmation"
      },
      {
        "type": "SMOD",
        "name": "CONFPP02",
        "desc": "Customer-specific input checks for production order confirmation"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_CONFIRM",
        "desc": "BAdI for confirmation of production/process orders"
      },
      {
        "type": "SMOD",
        "name": "CONFPP01",
        "desc": "SMOD enhancement for determining customer-specific default values during production order confirmation"
      },
      {
        "type": "SMOD",
        "name": "CONFPP04",
        "desc": "SMOD enhancement for customer-specific input checks during confirmation, including check with changes before standard checks"
      },
      {
        "type": "SE18",
        "name": "CONFPP_POSTING_DATA",
        "desc": "BAdI for posting confirmation data; used to adjust actual times, yields and quantities before confirmation is posted"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_CONFIRM_CUST_SUBSCR",
        "desc": "BAdI for adding customer-specific subscreens to the order confirmation interface"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_CONFIRM_UPDATE",
        "desc": "BAdI for confirmation update processing; relevant for writing back confirmation results received from external systems such as MES"
      },
      {
        "type": "SMOD",
        "name": "CONFPI01",
        "desc": "User exit for order confirmation (time ticket / confirmation data customer checks)"
      },
      {
        "type": "SMOD",
        "name": "CONFPI02",
        "desc": "User exit for confirmation proposal (default values for confirmations)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "cfd54306-5bce-4ea3-8a22-b4c61008f643"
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
        "tcode": "",
        "desc": "Set Backflush Profile",
        "path": "Production → Repetitive Manufacturing → Production Backflush"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "PPCO0005",
        "desc": "SMOD enhancement for storage location determination and backflush indicator in production order reservations; includes EXIT_SAPLCOSD_001 for changing storage location and backflush flag"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d39c7552-ffe1-4efe-9f5a-1fe96da87461"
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
      "MSEG",
      "MATDOC"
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
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO goods receipt processing"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for work order update during goods receipt"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b1c77b11-1abf-49ef-aa3d-a81ef77d2a76"
  },
  {
    "id": "sales",
    "module": "sd",
    "element": "bp",
    "name": "Sales",
    "desc": "Sales process overview",
    "longDesc": "Overview of the sales process from inquiry and quotation to sales order",
    "subModule": "SD-SLS",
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
    "uuid": "cd2f331b-c919-587e-a460-80e4a9d246c4"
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
    "level": "2",
    "parentID": "sales",
    "grouping": "",
    "tcode": [
      "VA11"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VOV8",
        "desc": "Define Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales document processing including inquiries"
      },
      {
        "type": "SMOD",
        "name": "V45A0002",
        "desc": "User exit for sales document header initialization"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "ff965b87-3d4a-4ea4-901b-3c916c71c210"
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
    "level": "2",
    "parentID": "sales",
    "grouping": "",
    "tcode": [
      "VA21"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VOV8",
        "desc": "Define Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales document processing including quotations"
      },
      {
        "type": "SMOD",
        "name": "V45A0002",
        "desc": "User exit for sales document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d941bb43-7b83-477c-bd83-3eb1adc025ae"
  },
  {
    "id": "contract",
    "module": "sd",
    "element": "bp",
    "name": "Contract",
    "desc": "Sales contract processing",
    "longDesc": "Process sales contracts and quantity or value contracts",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "2",
    "parentID": "sales",
    "grouping": "",
    "tcode": [
      "VA41"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VOV8",
        "desc": "Define Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V45A0002",
        "desc": "Predefine sold-to party and custom logic in sales documents including contracts"
      },
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales document processing including contracts"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "10f392a3-2406-5ef3-bd87-742fa862b106"
  },
  {
    "id": "scheduling-agreement",
    "module": "sd",
    "element": "bp",
    "name": "Scheduling Agreement",
    "desc": "Sales scheduling agreement processing",
    "longDesc": "Process sales scheduling agreements with delivery schedules",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "2",
    "parentID": "sales",
    "grouping": "",
    "tcode": [
      "VA31"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VOV8",
        "desc": "Define Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales scheduling agreement processing in VA31"
      },
      {
        "type": "SMOD",
        "name": "V45A0002",
        "desc": "User exit for sales document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "5009a9f7-5c3a-5671-b8d8-dd30f35ac2c1"
  },
  {
    "id": "sales-order-processing",
    "module": "sd",
    "element": "bp",
    "name": "Sales Order Processing",
    "desc": "Create and process sales orders",
    "longDesc": "",
    "subModule": "SD-SLS / SD-BF",
    "refModule": "",
    "level": "2",
    "parentID": "sales",
    "grouping": "",
    "tcode": [
      "VA01"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VOV8",
        "desc": "Define Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      },
      {
        "tcode": "VOV7",
        "desc": "Define Item Categories",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Item → Define Item Categories"
      },
      {
        "tcode": "VOPAN",
        "desc": "Define Partner Determination Procedure",
        "path": "Sales and Distribution → Basic Functions → Partner Determination → Define Partner Determination Procedure"
      },
      {
        "tcode": "VOTXN",
        "desc": "Define Text Determination Procedure",
        "path": "Sales and Distribution → Basic Functions → Text Determination → Define Text Determination Procedure"
      },
      {
        "tcode": "OVA2",
        "desc": "Define Incompletion Procedures",
        "path": "Sales and Distribution → Basic Functions → Incompletion Procedures → Define Incompletion Procedures"
      },
      {
        "tcode": "VN01",
        "desc": "Define Number Ranges for Sales Documents",
        "path": "Sales and Distribution → Sales → Sales Documents → Define Number Ranges for Sales Documents"
      },
      {
        "tcode": "VOV6",
        "desc": "Define Schedule Line Categories",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Schedule Line → Define Schedule Line Categories"
      },
      {
        "tcode": "OVLP",
        "desc": "Assign Item Categories",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Item → Assign Item Categories"
      },
      {
        "tcode": "VTAA",
        "desc": "Copy Control: Sales Document to Sales Document",
        "path": "Sales and Distribution → Sales → Copying Control → Copying Control Sales Document to Sales Document"
      },
      {
        "tcode": "NACE",
        "desc": "Output Determination for Sales Documents",
        "path": "Sales and Distribution → Basic Functions → Output Determination → Output Determination Using the Condition Technique → Sales"
      },
      {
        "tcode": "VOV4",
        "desc": "Assign Item Categories to Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Item → Assign Item Categories"
      },
      {
        "tcode": "OVAH",
        "desc": "Define Reason for Rejection",
        "path": "Sales and Distribution → Sales → Sales Documents → Define Reason for Rejection"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales order processing: header, item and schedule line"
      },
      {
        "type": "SMOD",
        "name": "V45A0002",
        "desc": "User exit for sales order header defaults and checks"
      },
      {
        "type": "SE18",
        "name": "BADI_SD_SALES_BASIC",
        "desc": "BAdI for basic sales document checks and field modifications; complementary to BADI_SD_SALES for general sales document processing"
      },
      {
        "type": "SE18",
        "name": "SD_OUTPUT_EMAIL_RECIPIENTS",
        "desc": "BAdI for adding email recipients during output parameter determination for sales documents; used in S/4HANA Cloud output control to extend recipient lists"
      },
      {
        "type": "SE18",
        "name": "SD_SALESDOCUMENT_CHANGE",
        "desc": "BAdI for sales document change processing; relevant for validating and modifying sales order data during change transactions"
      },
      {
        "type": "SE18",
        "name": "SD_SALESDOCUMENT_CREATE",
        "desc": "BAdI for sales document creation logic; commonly used for item-level checks and defaulting when creating sales orders via VA01 or BAPI"
      },
      {
        "type": "SMOD",
        "name": "V45A0003",
        "desc": "Collector for customer function module pool MV45A; SMOD enhancement containing multiple user exits for sales document header and item processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "afb88d70-5d5b-403f-9737-a8ea236ca3c4"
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
    "level": "3",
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
      },
      {
        "tcode": "VOFM",
        "desc": "Formulas for Pricing, Requirements and Data Transfer",
        "path": "Sales and Distribution → Basic Functions → Pricing → Pricing Control → Define Formulas"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "SD_PRICING_CONDITION_AMOUNT",
        "desc": "BAdI for alternative calculation of condition amount; supports custom pricing calculation logic beyond standard condition technique"
      },
      {
        "type": "SE18",
        "name": "SD_PRICING_CONDITION_BASE",
        "desc": "BAdI for alternative calculation of condition base value; allows implementing custom condition base formulas via the Pricing business context"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "0bcd7627-1d9d-4b06-82cd-c59527881346"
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
    "level": "3",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [
      "CO09"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVZ2",
        "desc": "Define Checking Groups",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Availability Check with ATP Logic → Define Checking Groups"
      },
      {
        "tcode": "OVZ9",
        "desc": "Define Scope of Availability Check",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Availability Check with ATP Logic → Define Scope of Availability Check"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BAdI_ATP_ADJUST_CHECK_DATA",
        "desc": "Adjustment of Data Transferred to ATP Check"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "ba4821b6-d1e0-42db-8572-651b8dcfd969"
  },
  {
    "id": "credit-check",
    "module": "sd",
    "element": "bp",
    "name": "Credit Check",
    "desc": "Customer credit check",
    "longDesc": "",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "3",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [
      "FD32"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVA8",
        "desc": "Define Automatic Credit Control",
        "path": "Sales and Distribution → Basic Functions → Credit Management → Credit Management/Risk Management → Define Automatic Credit Control"
      },
      {
        "tcode": "OVAK",
        "desc": "Assign Sales Documents and Delivery Documents",
        "path": "Sales and Distribution → Basic Functions → Credit Management → Credit Management/Risk Management → Assign Sales Documents and Delivery Documents"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "UKM_CHECK_STEP",
        "desc": "BAdI for custom credit check steps in SAP Credit Management"
      },
      {
        "type": "SE18",
        "name": "BADI_SD_CM",
        "desc": "BAdI for modifying credit values sent from SD to FSCM during credit check"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a38c0505-0b96-4025-b262-bb0605341dbe"
  },
  {
    "id": "special-sales-processing",
    "module": "sd",
    "element": "bp",
    "name": "Special Business Processes in Sales",
    "desc": "Non-standard sales order processing",
    "longDesc": "Covers consignment sales, third-party order processing, and intercompany sales scenarios",
    "subModule": "SD-BF",
    "refModule": "",
    "level": "3",
    "parentID": "sales-order-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "205b59a6-6bca-45ae-a629-f3544553179a"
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
    "level": "4",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "de361289-63bf-4428-876a-b5daf3e9cbf4"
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
    "level": "4",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "6d6aaf05-d050-44ce-9c90-f4196a429188"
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
    "level": "4",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "9429711e-a046-48ba-830f-113c7a5d8817"
  },
  {
    "id": "advanced-returns-management",
    "module": "sd",
    "element": "bp",
    "name": "Advanced Returns Management (ARM)",
    "desc": "Handle customer returns and complaints",
    "longDesc": "Process inbound returns, create return delivery, and credit memo for customer",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "4",
    "parentID": "special-sales-processing",
    "grouping": "",
    "tcode": [
      "VA01",
      "VL01N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "VOV8",
        "desc": "Define Sales Document Types",
        "path": "Sales and Distribution → Sales → Sales Documents → Sales Document Header → Define Sales Document Types"
      },
      {
        "tcode": "",
        "desc": "Activate and Configure Advanced Returns Management",
        "path": "Sales and Distribution → Sales → Advanced Returns Management → Activate and Configure Advanced Returns Management"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "456c1e04-d07b-41fc-b3ef-623401318621"
  },
  {
    "id": "backorders",
    "module": "sd",
    "element": "bp",
    "name": "Backorders",
    "desc": "Backorder processing",
    "longDesc": "Process backorders and reschedule confirmed quantities to meet demand",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "2",
    "parentID": "sales",
    "grouping": "",
    "tcode": [
      "V_RA"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "dab03984-893d-5c1f-b7ed-8b3635bbbed1"
  },
  {
    "id": "rescheduling",
    "module": "sd",
    "element": "bp",
    "name": "Rescheduling",
    "desc": "Rescheduling of delivery items",
    "longDesc": "",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "3",
    "parentID": "backorders",
    "grouping": "",
    "tcode": [
      "V_V2"
    ],
    "table": [],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "0e375f16-1879-41de-8daa-735ef3a0cba2"
  },
  {
    "id": "shipping-and-transportation",
    "module": "sd",
    "element": "bp",
    "name": "Shipping and Transportation",
    "desc": "Shipping and transportation process",
    "longDesc": "Plan and execute shipping and transportation including deliveries",
    "subModule": "SD-SHP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "OVTC",
        "desc": "Define Route Determination",
        "path": "Sales and Distribution → Basic Functions → Route Determination → Define Determination Procedure for Routes"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_LE_SHIPMENT",
        "desc": "BAdI for shipment processing; used for influencing shipment document logic and integrating shipping and transportation processes with deliveries"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "2256bda6-1f78-55a2-978d-e88a4c86951e"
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
    "level": "2",
    "parentID": "shipping-and-transportation",
    "grouping": "",
    "tcode": [
      "VL01N"
    ],
    "table": [],
    "cfg": [
      {
        "tcode": "OVLK",
        "desc": "Define Delivery Types",
        "path": "Logistics Execution → Shipping → Deliveries → Define Delivery Types"
      },
      {
        "tcode": "0184",
        "desc": "Define Item Category Determination in Deliveries",
        "path": "Logistics Execution → Shipping → Deliveries → Define Item Category Determination in Deliveries"
      },
      {
        "tcode": "VTLA",
        "desc": "Copy Control: Sales Document to Delivery",
        "path": "Sales and Distribution → Shipping → Copying Control → Copying Control Sales Document to Delivery"
      },
      {
        "tcode": "NACE",
        "desc": "Output Determination for Delivery Documents",
        "path": "Sales and Distribution → Basic Functions → Output Determination → Output Determination Using the Condition Technique → Delivery"
      },
      {
        "tcode": "0VLK",
        "desc": "Define Delivery Types",
        "path": "Sales and Distribution → Shipping → Delivery → Define Delivery Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "LE_SHP_DELIVERY_PROC",
        "desc": "BAdI for outbound delivery creation, change and save processing"
      },
      {
        "type": "SMOD",
        "name": "V50PSTAT",
        "desc": "User exit for delivery item status determination"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "49330c5d-cd65-475f-ad66-047267385660"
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
    "parentID": "shipping-and-transportation",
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
        "type": "SE18",
        "name": "LE_SHP_DELIVERY_PROC",
        "desc": "BAdI for outbound delivery processing and goods issue"
      },
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation upon delivery goods issue"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "cb9843c3-5b99-4b3e-860e-5c4add562af4"
  },
  {
    "id": "billing",
    "module": "sd",
    "element": "bp",
    "name": "Billing",
    "desc": "Billing process overview",
    "longDesc": "Overview of the billing process and billing document creation",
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
        "tcode": "VOFA",
        "desc": "Define Billing Types",
        "path": "Sales and Distribution → Billing → Billing Documents → Define Billing Types"
      },
      {
        "tcode": "VTFL",
        "desc": "Copy Control: Delivery to Billing Document",
        "path": "Sales and Distribution → Billing → Copying Control → Copying Control Delivery to Billing Document"
      },
      {
        "tcode": "NACE",
        "desc": "Output Determination for Billing Documents",
        "path": "Sales and Distribution → Basic Functions → Output Determination → Output Determination Using the Condition Technique → Billing"
      },
      {
        "tcode": "OVDP",
        "desc": "Maintain Billing Plan Types",
        "path": "Sales and Distribution → Billing → Billing Plans → Define Billing Plan Types"
      }
    ],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60A0001",
        "desc": "User exit for billing document processing"
      },
      {
        "type": "SE18",
        "name": "SD_BILLING_ITEM",
        "desc": "BAdI for billing document item processing; used for item-level field modifications, tax calculation adjustments and FI integration logic during billing (VF01)"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "47a20c6f-c2d2-57d0-b482-e7eb64c52679"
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
    "level": "2",
    "parentID": "billing",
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
        "name": "V60A0001",
        "desc": "User exit for billing document processing and header/item checks"
      },
      {
        "type": "SE18",
        "name": "SD_BILLING_DOCUMENT_CREATE",
        "desc": "BAdI for billing document creation; relevant for influencing header data and overall creation logic in VF01/VF04. Note: on S/4HANA Cloud, use released cloud BAdIs such as SD_BIL_DATA_TRANSFER via Custom Logic"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "2b445954-dd51-40da-aa5b-1c8e277042b4"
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
    "level": "2",
    "parentID": "billing",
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
    "uuid": "dd496557-71b8-4a72-800b-f02b32c3501f"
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
    "level": "3",
    "parentID": "settlement-management",
    "grouping": "",
    "tcode": [],
    "table": [],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Condition Contract Types",
        "path": "Logistics - General → Settlement Management → Condition Contract Management → Condition Contract Maintenance → Define Condition Contract Types"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "c920fb9a-bec3-4d42-bee7-1ce60275a662"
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
    "level": "3",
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
    "uuid": "698ac273-d202-445a-bcf5-d8c8908722b0"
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
      "KP08"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "582b892b-fba5-4737-bf20-fe0e4e1091c3"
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
      "KSB5",
      "KSB1"
    ],
    "table": [
      "COEP",
      "COBK"
    ],
    "cfg": [
      {
        "tcode": "KANK",
        "desc": "Number Ranges for CO Documents",
        "path": "Controlling → General Controlling → Organization → Number Ranges for CO Documents"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "8550c168-85ce-4c8a-8fe1-cde557b0c73c"
  },
  {
    "id": "profit-center-document",
    "module": "co",
    "element": "td",
    "name": "Profit Center Document",
    "desc": "Records postings affecting profit centers",
    "longDesc": "Generated from FI document or direct posting (9KE9). Used for CO-PCA reporting",
    "subModule": "CO-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "9KE9"
    ],
    "table": [
      "GLPCA",
      "COBK",
      "ACDOCA",
      "GLPCP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7f2e9c9-1441-49a6-9c4e-c920c3fc3167"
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
      "CE1<OPCON>"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "74250f19-d3a7-42f5-bf19-10c889b59948"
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
      "CO03",
      "COR3"
    ],
    "table": [
      "AUAK",
      "AUAS"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "6e78bf9a-7c51-4cf2-ba4b-d797cf2ee4c0"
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
      "FB03"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "ACDOCA",
      "BSET",
      "WITH_ITEM"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "AC_DOCUMENT",
        "desc": "BAdI for changing accounting document data in the accounting interface"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "df32ae0d-76b7-476c-88f3-d16093ec91c2"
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
      "AB03"
    ],
    "table": [
      "ANLC",
      "ANEP",
      "ANLP",
      "ANEK"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "5f8630b1-de7e-472f-bfe1-047ab3a066a6"
  },
  {
    "id": "bank-statement",
    "module": "fi",
    "element": "td",
    "name": "Bank Statement",
    "desc": "Document for bank account reconciliation",
    "longDesc": "Bank Statement is an electronic or manual document from the bank that lists all transactions on a bank account. It is used to reconcile the bank subledger with the general ledger.",
    "subModule": "FI-BL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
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
    "uuid": "c0ee5765-1597-4daa-a664-d58929fe7e89"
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
      "ME53N"
    ],
    "table": [
      "EBAN",
      "EBKN"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "MEREQ001",
        "desc": "Customers own data in purchase requisition"
      },
      {
        "type": "SE18",
        "name": "ME_PROCESS_REQ_CUST",
        "desc": "BAdI for purchase requisition document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b80c892a-0656-45dd-8375-5dbf4bae9b57"
  },
  {
    "id": "request-for-quotation",
    "module": "mm",
    "element": "td",
    "name": "Request for Quotation",
    "desc": "Request for quotation document",
    "longDesc": "Request for quotation document sent to vendors",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME43"
    ],
    "table": [
      "EKKO",
      "EKPO"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "MM06E005",
        "desc": "Customer fields in request for quotation document"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "66bc775b-0e40-570d-bc07-fc3f1be1ba6b"
  },
  {
    "id": "contract",
    "module": "mm",
    "element": "td",
    "name": "Contract",
    "desc": "Purchasing contract document",
    "longDesc": "Purchasing contract document with validity and release procedures",
    "subModule": "MM-PUR",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ME33K"
    ],
    "table": [
      "EKKO",
      "EKPO"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BAdI for contract document processing and display"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "cbe9f651-0950-5ef1-aea1-6154807b1a37"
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
      "ME33L"
    ],
    "table": [
      "EKKO",
      "EKPO",
      "EKET"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BAdI for scheduling agreement document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d5af22e1-3fc7-4230-a300-3c84548d6af5"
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
      "ME23N"
    ],
    "table": [
      "EKKO",
      "EKPO",
      "EKKN",
      "EKES",
      "EKPA"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "ME_PROCESS_PO_CUST",
        "desc": "BAdI for purchase order document processing"
      },
      {
        "type": "SMOD",
        "name": "MM06E005",
        "desc": "Customer fields in purchase order document"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "250cba01-aa7d-4841-ace8-142fbee20c3b"
  },
  {
    "id": "service-entry-sheet",
    "module": "mm",
    "element": "td",
    "name": "Service Entry Sheet",
    "desc": "Service entry sheet document",
    "longDesc": "Service entry sheet recording accepted services for invoice verification",
    "subModule": "MM-SRV",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "ML81N"
    ],
    "table": [
      "ESSR",
      "ESLL"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "SRVESLL",
        "desc": "User exit for service entry sheet item processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "847bcff4-ceed-5beb-8a07-a877e53bd94f"
  },
  {
    "id": "reservation",
    "module": "mm",
    "element": "td",
    "name": "Reservation",
    "desc": "Material reservation document",
    "longDesc": "Material reservation document reserving stock for a future goods issue",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MB23"
    ],
    "table": [
      "RKPF",
      "RESB"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_RESERVATION_BADI",
        "desc": "BAdI for material reservation document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d9190560-c6c8-5a26-a329-c3e13b712835"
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
      "MB03"
    ],
    "table": [
      "MATDOC",
      "MSEG",
      "MKPF"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document processing"
      },
      {
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO material document interface"
      },
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_UPDATE",
        "desc": "BAdI when updating material document tables MSEG and MKPF; used for custom logic during document update"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "dc6cf246-736e-4cba-b860-4fdaaa99170a"
  },
  {
    "id": "physical-inventory-document",
    "module": "mm",
    "element": "td",
    "name": "Physical Inventory Document",
    "desc": "Document recording physical inventory count results",
    "longDesc": "Physical Inventory Document records the physical count of materials at a storage location. It contains the book inventory and the actual count quantities for comparison and difference posting.",
    "subModule": "MM-IM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MI03"
    ],
    "table": [
      "IKPF",
      "ISEG"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_MMIM_CHECK_MATDOC_ITEM",
        "desc": "BAdI for checking item data in a material document during physical inventory processing; supports custom error messages"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "9fe05905-7dba-4f18-ba8b-273821cbadca"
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
      "MIR4"
    ],
    "table": [
      "RBKP",
      "RSEG",
      "RBTX"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "MRM_HEADER_CHECK",
        "desc": "BAdI for invoice receipt document header checks"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "7a2ff14f-0c5f-4a2d-98e6-0e124e4f512f"
  },
  {
    "id": "planned-independent-requirements",
    "module": "pp",
    "element": "td",
    "name": "Planned Independent Requirements (PIR)",
    "desc": "Planned independent requirements (PIR)",
    "longDesc": "Planned independent requirements (PIR) as demand input to MRP",
    "subModule": "PP-MRP",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MD63"
    ],
    "table": [
      "PBIM",
      "PBED"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "MD_PIR_FLEX_CONS",
        "desc": "BAdI for flexible consumption or reduction of planned independent requirements during MRP"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "73bf22bb-e2f0-5404-8a27-56786f24e3ad"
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
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "MD_PLDORD_CHANGE",
        "desc": "BAdI for changing planned orders during MRP; used for priority, scheduling and date recalculation logic"
      },
      {
        "type": "SE18",
        "name": "MD_PLDORD_POST",
        "desc": "BAdI for posting planned orders; used for post-processing after planned order creation"
      },
      {
        "type": "SE18",
        "name": "MD_PLDORD_SCHEDULING",
        "desc": "BAdI for scheduling planned orders; used to adjust planned order dates and scheduling behavior"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "0f198cf9-3c1d-491d-9fb4-0a36c870f909"
  },
  {
    "id": "production-order-process-order",
    "module": "pp",
    "element": "td",
    "name": "Production Order / Process Order",
    "desc": "Production order (discrete) or process order (PP-PI)",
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
      "AFKO",
      "AFPO",
      "AFVC",
      "AFVV",
      "COBRA"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for production and process order update"
      },
      {
        "type": "SMOD",
        "name": "PPCO0001",
        "desc": "Enhancement for production and process order processing"
      },
      {
        "type": "SMOD",
        "name": "PPCO0007",
        "desc": "SMOD enhancement for termination during production/process order save"
      },
      {
        "type": "SMOD",
        "name": "PPCO0008",
        "desc": "SMOD enhancement for adding and changing components in production orders"
      },
      {
        "type": "SMOD",
        "name": "PPCO0012",
        "desc": "SMOD enhancement for production order header screen enhancement; used for displaying and modifying customer-specific header fields"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e48ba9da-8bc1-47b0-9e99-1f9214decd0b"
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
      "CO14"
    ],
    "table": [
      "AFRU",
      "AFWI"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "96627f1a-d60a-4be0-8851-374e35c73d57"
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
      "VBAK",
      "VBAP"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "V45A0001",
        "desc": "User exit for inquiry document processing"
      },
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales document processing including inquiries"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "3cd4d96c-0417-483b-9ff3-7aefbc095c80"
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
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "V45A0001",
        "desc": "User exit for quotation document processing"
      },
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales document processing including quotations"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "0c8c2a4e-009c-40d1-82bf-2e1c12f60a26"
  },
  {
    "id": "contract",
    "module": "sd",
    "element": "td",
    "name": "Contract",
    "desc": "Sales contract document",
    "longDesc": "Sales contract document with quantity or value commitments",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA43"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales contract document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "2be08af0-fc3f-57e2-9cdf-822385b25f52"
  },
  {
    "id": "scheduling-agreement",
    "module": "sd",
    "element": "td",
    "name": "Scheduling Agreement",
    "desc": "Sales scheduling agreement document",
    "longDesc": "Sales scheduling agreement document with delivery schedules",
    "subModule": "SD-SLS",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VA33"
    ],
    "table": [
      "VBAK",
      "VBAP",
      "VBEP"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales scheduling agreement document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "465aeb1d-241f-55d1-9f75-cfe435d55f65"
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
      "VBAP",
      "VBFA",
      "VBKD",
      "VBPA"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_SALES",
        "desc": "BAdI for sales order document processing"
      },
      {
        "type": "SMOD",
        "name": "V45A0001",
        "desc": "User exit for sales order document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "09119784-95f6-47ee-b6b5-7de0da4802ab"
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
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "LE_SHP_DELIVERY_PROC",
        "desc": "BAdI for outbound delivery document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "58c85752-a3b7-489f-a79c-c0c5b8cd45ab"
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
    "cfg": [],
    "enh": [
      {
        "type": "SMOD",
        "name": "V60A0001",
        "desc": "User exit for billing document processing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "471d24ae-ef4d-4b92-b0f9-4fd7df416f35"
  },
  {
    "id": "cost-center-actual-plan-variance",
    "module": "co",
    "element": "ra",
    "name": "Cost Center Actual/Plan/Variance",
    "desc": "Cost center period comparison report",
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
    "uuid": "bc458fc8-9ccd-49ef-ae6b-f3cfdcbce57f"
  },
  {
    "id": "plan-actual-comparison",
    "module": "co",
    "element": "ra",
    "name": "Plan/Actual Comparison",
    "desc": "Cost center plan vs actual comparison report",
    "longDesc": "",
    "subModule": "CO-OM",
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
    "uuid": "e41af94c-8025-4172-88b4-ecd029714740"
  },
  {
    "id": "cost-center-line-items",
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
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_CCA_LINE_ITEMS",
        "desc": "BAdI for enriching cost center actual line items during actual data transfer and reconciliation postings"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "a5b0de95-50c4-4231-9869-31fc8cf73598"
  },
  {
    "id": "internal-order-line-items",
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
    "uuid": "dff7e768-758a-4898-adef-23c3732ec103"
  },
  {
    "id": "profit-center-line-items",
    "module": "co",
    "element": "ra",
    "name": "Profit Center Line Items",
    "desc": "Direct postings to profit centers",
    "longDesc": "",
    "subModule": "CO-PCA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "9KE9"
    ],
    "table": [
      "GLPCT",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "774909ba-3ee9-412b-90c1-ea4b3f189051"
  },
  {
    "id": "production-order-cost-analysis",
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
    "uuid": "7d5f6490-bf85-4b7e-8c8e-dbf8db8d29df"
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
    "uuid": "c2345687-0ae6-4446-9ba0-ee72b8d5dc9f"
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
    "uuid": "dd8f3eff-82a9-418f-b2f7-68cf0fdaad31"
  },
  {
    "id": "ckm3",
    "module": "co",
    "element": "ra",
    "name": "Material Price Analysis (Actual Costing)",
    "desc": "Material ledger reconciliation for tracing price variance sources",
    "longDesc": "Displays material price analysis with variance categories (price, exchange rate, input) for actual costing reconciliation",
    "subModule": "CO-PC-ACT",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Diagnostic",
    "tcode": [
      "CKM3"
    ],
    "table": [
      "MLHD",
      "MLIT"
    ],
    "cfg": [],
    "enh": [],
    "tag": [
      "ckm3"
    ],
    "notes": "",
    "uuid": "08196b2d-7939-45b9-9c40-3fa6b7baeb66"
  },
  {
    "id": "financial-statements",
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
    "uuid": "a6600db2-1451-4d2e-b525-1fe2c4220954"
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
      "FAGLFLEXT",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "418e3377-1cdc-401e-a581-2364fec14f32"
  },
  {
    "id": "fagll03",
    "module": "fi",
    "element": "ra",
    "name": "G/L Account Line Item Display (G/L View)",
    "desc": "G/L account line item display (G/L view)",
    "longDesc": "Display G/L account line items from the G/L account view (S/4HANA)",
    "subModule": "FI-GL",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "Operational",
    "tcode": [
      "FAGLL03"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "FAGLFLEXA",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "141ce3a1-0ab4-528c-bd45-21065fff9fc5"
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
      "BSID",
      "BSAD",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "0764632c-bbd6-488d-b0aa-2f946aa2efa8"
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
      "BSID",
      "BSAD",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "7ee97ccd-eda3-4a41-a0b9-d2f8cf6047d5"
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
      "BSAK",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "275b0f37-8e04-49d4-a334-5b0c5a4ea5ef"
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
      "BSAK",
      "ACDOCA"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "8a1c5ac0-d4a3-4539-8404-a30893f51b55"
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
      "MARD",
      "MCHB",
      "MARC"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ae38c6f6-3a7b-4f1a-a4a3-1c016f5fcd79"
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
    "uuid": "d2980595-2442-45de-945b-fbb5893f098b"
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
    "uuid": "2b4eb1b3-30f8-4785-96d5-af6799ae32a6"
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
      "MSEG",
      "MATDOC"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "efdd895b-3e01-4369-a03b-902bebb343d3"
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
    "uuid": "52a5f7c1-79fc-4fec-a70c-e9f248414309"
  },
  {
    "id": "inventory-analysis",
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
      "MC40"
    ],
    "table": [
      "MARC",
      "MVER"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "9d2b1561-5cc8-42eb-a3d5-eb9fad881a39"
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
    "uuid": "21bc3a78-72a1-49bd-8178-3f5c0aa93a05"
  },
  {
    "id": "md04",
    "module": "pp",
    "element": "ra",
    "name": "Stock/Requirements List",
    "desc": "Real-time stock and MRP elements",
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
    "uuid": "7d7ff8da-a7e4-44cb-8083-8ee95346c48b"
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
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ea4279ff-319c-4a77-a0d8-4e3e7038c023"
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
    "tag": [
      "cofc"
    ],
    "notes": "",
    "uuid": "e5873574-adda-494e-930a-51d35a8be27c"
  },
  {
    "id": "production-order-cost-analysis",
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
    "uuid": "517a6432-a281-42fe-addf-5b35c3eddddb"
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
    "uuid": "0c93f035-a61f-4e0e-9bbf-47ef3c73f857"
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
    "tag": [
      "cofc"
    ],
    "notes": "",
    "uuid": "fd04bb00-07e4-43db-b4dc-2b3898e4b92d"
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
      "AFFW"
    ],
    "cfg": [],
    "enh": [],
    "tag": [
      "cogi"
    ],
    "notes": "",
    "uuid": "a6533023-8106-4aab-83b2-f859c0aefdf3"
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
    "uuid": "9092dfbe-1cf9-4e6b-a3cf-f36ef3c46b89"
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
      "V.02"
    ],
    "table": [
      "VBAK",
      "VBAP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "02d73162-d83e-4e38-b7c0-4a34411c14da"
  },
  {
    "id": "backorder-analysis",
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
      "VBAP",
      "VBEP"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "b57288b4-4ef9-4d0a-9fe2-f5f6f7f296a0"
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
    "enh": [
      {
        "type": "SE18",
        "name": "BADI_SD_DELIVERY_MONITOR",
        "desc": "BAdI for delivery monitor display enhancements; used to fill additional display fields in the delivery worklist"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "bbcdbf1d-cbc6-4b21-b922-1ba7ba1670ca"
  },
  {
    "id": "billing-due-list",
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
      "VKDFS"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "25753131-953f-4e58-ab26-74dde91c1f3d"
  },
  {
    "id": "vfx3",
    "module": "sd",
    "element": "ra",
    "name": "Billing Docs Not Transferred to Accounting",
    "desc": "Display billing documents that have not been transferred to Financial Accounting",
    "longDesc": "",
    "subModule": "SD-BIL",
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
    "tag": [
      "vfx3"
    ],
    "notes": "",
    "uuid": "e559d7b2-97db-401a-809f-c3702f5c2d78"
  },
  {
    "id": "primary-cost-posting",
    "module": "co-fi",
    "element": "ip",
    "name": "Primary Cost Posting",
    "desc": "FI expense postings with cost element category 01 automatically flow to CO as primary costs",
    "longDesc": "When FI posts to G/L account assigned to primary cost element with cost center or order, CO document is generated simultaneously",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "FB50",
      "F-02"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "COEP",
      "ACDOCA"
    ],
    "cfg": [
      {
        "tcode": "OKB9",
        "desc": "Edit Automatic Account Assignment",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Manual Actual Postings → Edit Automatic Account Assignment"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a4e2eccc-1da1-48b6-8438-aaed05744a6c"
  },
  {
    "id": "secondary-cost-posting",
    "module": "co-fi",
    "element": "ip",
    "name": "Secondary Cost Posting",
    "desc": "Internal CO allocations using secondary cost elements (categories 21-43) for activity/assessment/overhead",
    "longDesc": "Secondary cost elements are used only within CO for internal cost transfers. No FI document, purely internal CO documents",
    "subModule": "CO-OM",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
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
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "383b8d4f-0657-43fc-9643-35b622e367e6"
  },
  {
    "id": "asset-depreciation-movement-posting",
    "module": "co-fi",
    "element": "ip",
    "name": "Asset Depreciation & Movement Posting",
    "desc": "Asset depreciation and movement posting from FI to CO",
    "longDesc": "Integration point where FI asset postings and depreciation flow into CO",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "AFAB",
      "ABAVN",
      "F-92"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "COEP",
      "ACDOCA",
      "ANEP"
    ],
    "cfg": [
      {
        "tcode": "AO90",
        "desc": "Assign G/L Accounts (Depreciation & Retirement)",
        "path": "Financial Accounting → Asset Accounting → Integration with General Ledger Accounting → Assign G/L Accounts"
      },
      {
        "tcode": "ACSET",
        "desc": "Specify Account Assignment Types for Account Assignment Objects",
        "path": "Financial Accounting → Asset Accounting → Integration with General Ledger Accounting → Additional Account Assignment Objects → Specify Account Assignment Types for Account Assignment Objects"
      },
      {
        "tcode": "OKB9",
        "desc": "Default Account Assignment (CO Object for Gain/Loss)",
        "path": "Controlling → Cost Center Accounting → Actual Postings → Manual Actual Postings → Edit Automatic Account Assignment"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "925d7f74-7d33-5be3-89ec-2685b04d5212"
  },
  {
    "id": "copa-from-fi",
    "module": "co-fi",
    "element": "ip",
    "name": "CO-PA Update from FI",
    "desc": "FI postings to cost elements assigned to CO-PA characteristics update profitability segments",
    "longDesc": "When FI posts to cost/revenue elements mapped to CO-PA, the system creates CO-PA documents for indirect costs",
    "subModule": "CO-PA",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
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
    "enh": [
      {
        "type": "SMOD",
        "name": "COPA0005",
        "desc": "User exit for CO-PA actual data update and characteristic derivation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "20ae1efc-6aba-4666-b2f1-4b29944f2c94"
  },
  {
    "id": "settlement-to-fi",
    "module": "co-fi",
    "element": "ip",
    "name": "Settlement to FI",
    "desc": "CO object costs settle to FI receivers: assets, cost centers, G/L accounts, or profit centers",
    "longDesc": "KO88 settles CO objects (orders, projects, WBS) to FI receivers. Generates FI document with reference to CO settlement",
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
    "uuid": "8cd8d8f9-5416-470e-aa49-61dc014b2e9e"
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
    "grouping": "",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "a10a4f93-4768-45e0-b296-4508dcb8477f"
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
    "grouping": "",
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
        "desc": "Activate Material Ledger",
        "path": "Materials Management → Valuation → Material Price Determination"
      },
      {
        "tcode": "OKKN",
        "desc": "Define Costing Variants",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Costing Variants"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "2918d9e9-c3d0-4582-853d-7c93c6a09e7a"
  },
  {
    "id": "goods-issue-cost-center-order",
    "module": "co-mm",
    "element": "ip",
    "name": "Goods Issue to Cost Center / Internal Order",
    "desc": "Goods issue cost posting to cost center or internal order",
    "longDesc": "Integration point where MM goods issue posts costs to a CO cost center or internal order",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "MSEG",
      "COEP",
      "MATDOC"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (GBB account assignment)",
        "path": "Financial Accounting → Financial Accounting Global Settings → Ledgers → Ledger → Posting to the General Ledger → Automatic Postings → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for checking and changing material document data during goods issue"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "27a7cede-df50-529f-9a4b-24bacb7e4b1e"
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
    "grouping": "",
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
        "name": "COPCP005",
        "desc": "User exit for material valuation in standard cost estimate"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "b957b6e2-164a-4ba1-939a-08ff90e31fa6"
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
    "grouping": "",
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
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for production order update during activity confirmation"
      },
      {
        "type": "SMOD",
        "name": "CONFPP05",
        "desc": "Customer-specific enhancements for production order confirmation"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "d0474827-a3d8-4d7f-8d6d-bd83c4ee853e"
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
    "grouping": "",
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
    "uuid": "d60695f4-3bf3-40f6-974b-d36924694a04"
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
    "grouping": "",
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
        "tcode": "",
        "desc": "Define Results Analysis Keys",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Product Order → Results Analysis → Define Results Analysis Keys"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "ad25ae84-724f-4156-b9f7-973a9d0f0822"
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
    "grouping": "",
    "tcode": [
      "KKS2",
      "KKS1"
    ],
    "table": [
      "COSB",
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
    "uuid": "53f87ea4-bc4f-4229-8602-ded2a170fa0b"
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
    "grouping": "",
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
      },
      {
        "tcode": "OIOB",
        "desc": "Production Order Settlement",
        "path": "Controlling → Product Cost Controlling → Cost Object Controlling → Order Settlement"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f7bce7b8-2b5e-4828-a125-389aad247d56"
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
    "grouping": "",
    "tcode": [
      "VF01",
      "KEI2"
    ],
    "table": [
      "CE1YYYY",
      "CE4YYYY",
      "KONV",
      "PRCD_ELEMENTS"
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
    "enh": [
      {
        "type": "SMOD",
        "name": "COPA0001",
        "desc": "Enhancement for characteristic derivation in CO-PA from SD billing"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "694cf625-6b7c-4c24-ac64-35090e4c4719"
  },
  {
    "id": "cogs-split-margin-analysis",
    "module": "co-sd",
    "element": "ip",
    "name": "COGS Split / Margin Analysis at PGI",
    "desc": "COGS split and margin analysis at goods issue",
    "longDesc": "Integration point where COGS is split for margin analysis at goods issue",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VL02N",
      "VL06G"
    ],
    "table": [
      "COEP",
      "ACDOCA"
    ],
    "cfg": [
      {
        "tcode": "",
        "desc": "Define Accounts for Splitting the Cost of Goods Sold",
        "path": "Financial Accounting → General Ledger Accounting → Periodic Processing → Integration → Materials Management → Define Accounts for Splitting the Cost of Goods Sold"
      },
      {
        "tcode": "OKTZ",
        "desc": "Define Cost Component Structure",
        "path": "Controlling → Product Cost Controlling → Product Cost Planning → Basic Settings for Material Costing → Define Cost Component Structure"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "f6f2031a-e1c5-563a-9f7e-d18495c09a0e"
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
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "MSEG",
      "MKPF",
      "ACDOCA"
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
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation and update on goods receipt"
      },
      {
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO goods movement screen and posting checks"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "1d8a32d5-542b-4b37-a2c9-d1e38ec2a141"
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
    "grouping": "",
    "tcode": [
      "MIRO",
      "MR8M"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "RBKP",
      "RSEG",
      "ACDOCA"
    ],
    "cfg": [
      {
        "tcode": "OMR6",
        "desc": "Define Invoice Tolerances",
        "path": "Materials Management → Logistics Invoice Verification → Invoice Verification → Define Tolerances"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MRM_HEADER_CHECK",
        "desc": "BAdI for additional header checks during invoice verification"
      },
      {
        "type": "SMOD",
        "name": "MRMH0002",
        "desc": "User exit for Logistics Invoice Verification header and item checks"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c569cba6-c4a7-402f-b7b3-3ca42a4407e9"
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
    "grouping": "",
    "tcode": [
      "OBYC",
      "OMJJ"
    ],
    "table": [
      "T030",
      "T030S",
      "MSEG",
      "MATDOC"
    ],
    "cfg": [
      {
        "tcode": "OMSK",
        "desc": "Define Valuation Classes",
        "path": "Materials Management → Inventory Management → Valuation → Define Valuation Classes"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "e45a2f4e-adef-4297-8170-95bc3f2bcdc5"
  },
  {
    "id": "mm-period-end-revaluation",
    "module": "fi-mm",
    "element": "ip",
    "name": "MM Period-End Price Change & Revaluation",
    "desc": "MM period-end price change and revaluation",
    "longDesc": "Integration point where MM period-end price changes and revaluation post to FI",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MR21",
      "MR22"
    ],
    "table": [
      "MBEW"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (UMB & PRY)",
        "path": "Materials Management → Valuation and Account Assignment → Account Determination → Account Determination Without Wizard → Configure Automatic Postings"
      },
      {
        "tcode": "OMX1",
        "desc": "Activate Valuation Areas for Material Ledger",
        "path": "Controlling → Product Cost Controlling → Actual Costing/Material Ledger → Activate Valuation Areas for Material Ledger"
      },
      {
        "tcode": "OMX2",
        "desc": "Define Material Ledger Type",
        "path": "Controlling → Product Cost Controlling → Actual Costing/Material Ledger → Define Material Ledger Type"
      }
    ],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "2df8597b-10b6-5296-9727-ac8be5fe7ca8"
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
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "MSEG",
      "MKPF",
      "ACDOCA"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (GBB-AUF)",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      },
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation during production goods issue"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for updating production order on goods movement"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "92f1bc2e-7c9e-495a-971f-5b112e300b0d"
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
    "grouping": "",
    "tcode": [
      "MIGO"
    ],
    "table": [
      "BKPF",
      "BSEG",
      "MSEG",
      "MKPF",
      "ACDOCA"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (BSX)",
        "path": "Materials Management → Inventory Management → Valuation → Configure Automatic Postings"
      },
      {
        "tcode": "OMJJ",
        "desc": "Define Movement Types",
        "path": "Materials Management → Inventory Management → Goods Movements → Define Movement Types"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_MIGO_BADI",
        "desc": "BAdI for MIGO goods receipt processing from production"
      },
      {
        "type": "SE18",
        "name": "WORKORDER_UPDATE",
        "desc": "BAdI for updating production order during goods receipt"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "00ebc601-5476-4d12-94c3-60d68bcd52da"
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
    "grouping": "",
    "tcode": [
      "VF01",
      "VKOA"
    ],
    "table": [
      "VBRK",
      "VBRP",
      "KONV",
      "PRCD_ELEMENTS"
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
        "name": "V60A0001",
        "desc": "User exit for billing document processing and account determination"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "4c0cf7de-eb16-400a-8bae-d45004082526"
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
    "grouping": "",
    "tcode": [
      "UKM_BP",
      "FD32"
    ],
    "table": [
      "KNKK",
      "UKMBP_CMS",
      "UKMBP_CMS_SGM",
      "KNKA"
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
        "type": "SE18",
        "name": "UKM_CHECK_STEP",
        "desc": "BAdI for custom credit check steps in SAP Credit Management"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "78da95bf-8d69-4383-b411-15a1ecad407a"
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
      "BSEG",
      "ACDOCA"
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
    "uuid": "3c4e88d3-d222-43b1-8132-23187f3cf752"
  },
  {
    "id": "mrp-pr-generation",
    "module": "mm-pp",
    "element": "ip",
    "name": "MRP Purchase Requisition Generation",
    "desc": "MRP purchase requisition generation",
    "longDesc": "Integration point where MRP generates purchase requisitions for PP demand",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "MD01",
      "MD02",
      "MD03"
    ],
    "table": [
      "EBAN"
    ],
    "cfg": [
      {
        "tcode": "OMDU",
        "desc": "Activate MRP",
        "path": "Production → Material Requirements Planning → Planning → Activate MRP"
      },
      {
        "tcode": "OPPQ",
        "desc": "Carry Out Overall Maintenance of Plant Parameters",
        "path": "Production → Material Requirements Planning → Plant Parameters → Carry Out Overall Maintenance of Plant Parameters"
      },
      {
        "tcode": "OPPR",
        "desc": "Carry Out Overall Maintenance of MRP Groups",
        "path": "Production → Material Requirements Planning → MRP Groups → Carry Out Overall Maintenance of MRP Groups"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "MD_PURREQ_CHANGE",
        "desc": "BAdI for changing purchase requisitions created during MRP run"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "e4a63bd5-a38e-5afb-8be6-f3360e36da52"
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
    "table": [
      "RKPF",
      "RESB"
    ],
    "cfg": [],
    "enh": [
      {
        "type": "SE18",
        "name": "MB_RESERVATION_BADI",
        "desc": "BAdI for material reservation processing in MM-PP integration"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "f2b70e91-dde1-4506-ba94-70c1f27bd87e"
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
    "table": [
      "MSEG",
      "MATDOC"
    ],
    "cfg": [],
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "74cf90be-7536-4f32-ad59-7d68a741beae"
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
    "grouping": "",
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
        "tcode": "OVZ2",
        "desc": "Define Checking Groups",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Availability Check with ATP Logic → Define Checking Groups"
      },
      {
        "tcode": "OVZ9",
        "desc": "Define Scope of Availability Check",
        "path": "Sales and Distribution → Basic Functions → Availability Check → Availability Check with ATP Logic → Define Scope of Availability Check"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "BAdI_ATP_ADJUST_CHECK_DATA",
        "desc": "Adjustment of Data Transferred to ATP Check"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "c1dea8c8-3139-47eb-a2fd-d2e73ee2242f"
  },
  {
    "id": "outbound-delivery-pgi",
    "module": "mm-sd",
    "element": "ip",
    "name": "Outbound Delivery Goods Issue (PGI)",
    "desc": "Outbound delivery goods issue (PGI)",
    "longDesc": "Integration point where SD outbound delivery triggers MM goods issue at PGI",
    "subModule": "",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
    "tcode": [
      "VL02N"
    ],
    "table": [
      "MSEG",
      "MATDOC"
    ],
    "cfg": [
      {
        "tcode": "OBYC",
        "desc": "Configure Automatic Postings (GBB / COGS at PGI)",
        "path": "Financial Accounting → Financial Accounting Global Settings → Ledgers → Ledger → Posting to the General Ledger → Automatic Postings → Configure Automatic Postings"
      }
    ],
    "enh": [
      {
        "type": "SE18",
        "name": "LE_SHP_DELIVERY_PROC",
        "desc": "BAdI for outbound delivery processing and post goods issue"
      },
      {
        "type": "SE18",
        "name": "MB_DOCUMENT_BADI",
        "desc": "BAdI for material document creation during outbound delivery PGI"
      }
    ],
    "tag": [],
    "notes": "",
    "uuid": "28966a09-9d67-5a08-a372-79f1193498ca"
  },
  {
    "id": "pp-sd-demand-passing",
    "module": "pp-sd",
    "element": "ip",
    "name": "Demand Passing",
    "desc": "Sales order requirements transfer to PP as planned independent requirements or production orders",
    "longDesc": "Make-to-order (MTO) scenario: VA01 creates sales order, system generates PIR or direct production order based on planning strategy",
    "subModule": "SD-MD",
    "refModule": "",
    "level": "",
    "parentID": "",
    "grouping": "",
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
        "tcode": "",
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
    "enh": [],
    "tag": [],
    "notes": "",
    "uuid": "1ee0735e-d11c-4e2a-870f-fee2a2cfff56"
  }
];
