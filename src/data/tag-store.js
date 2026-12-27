/* ===== data/tag-store.js ===== */
/* =====================================================================
 * TagStore — Tag 数据层（MVC 的 Model 一侧）
 * ---------------------------------------------------------------------
 * 承接 Cockpit「Tag Tags」象限 + 宽版 Codex 场景视图的单一数据源。
 *
 * 职责：
 *   - 内存缓存 tags 数组（启动即从 localStorage 恢复，否则用内置种子）。
 *   - 导入（importTags）：JSON → 按 id upsert → 写 Tag Change Log → 持久化。
 *   - 取数（getTags / getScene）：供 Model 层与视图层调用，替代旧硬编码 L.en/N.en。
 *   - 变更溯源：每次写入都记一条 Tag Change Log（action / source / ts / id）。
 *
 * 与 RadarScanStore 同构：视图层只调本对象，不直接碰 localStorage。
 * 架构约束：静态单页、无后端，localStorage 按「浏览器+域名」隔离；
 *   换环境为空 → 自动注入内置种子（标 seeded），与 Radar baseline 行为一致。
 * ===================================================================== */
const TagStore = {
    KEY: "sapfe-tags.v0815",
    KEY_LOG: "sapfe-tag-changelog.v1",

    /* 内置种子 = 5 个定稿 sample（新 schema：Header + Items 扁平）。
       首次加载（localStorage 为空）时注入；用户导入/编辑后持久化覆盖。 */
    _SEED: [
  {
    "id": "period_end_closing",
    "name": "Period-End Closing",
    "description": "Complete period-end closing across FI, CO, MM, PP, and SD with full dependency chain",
    "type": "process",
    "layout": "swimlane",
    "modules": [
      "FI",
      "CO",
      "MM",
      "PP",
      "SD"
    ],
    "moduleOrientation": "vertical",
    "importance": "critical",
    "complexity": "hard",
    "impactScope": "global",
    "frequency": "monthly",
    "bestPracticeRef": "BP_FI_CLOSE_001",
    "tags": [
      "cogi",
      "obyc",
      "material_ledger",
      "mrp_run"
    ],
    "notes": "Depreciation and GR/IR clearing must complete before CO settlement. Intercompany reconciliation should be run before carryforward.",
    "status": "active",
    "createdAt": "2026-08-14T14:00:00+08:00",
    "updatedAt": "2026-08-14T14:00:00+08:00",
    "steps": [
      {
        "seq": 1,
        "tcode": "OB52",
        "description": "Close posting periods for FI/CO/MM/SD",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [],
        "affects": [
          "CO",
          "MM"
        ]
      },
      {
        "seq": 2,
        "tcode": "FAGL_FCV",
        "description": "Foreign currency valuation",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 3,
        "tcode": "F.13",
        "description": "GR/IR clearing",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": [
          "MM"
        ]
      },
      {
        "seq": 4,
        "tcode": "AFAB",
        "description": "Asset depreciation run",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": [
          "CO"
        ]
      },
      {
        "seq": 5,
        "tcode": "F.01",
        "description": "Generate financial statements",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 2,
            "type": "hard"
          },
          {
            "step": 3,
            "type": "hard"
          },
          {
            "step": 4,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 6,
        "tcode": "F-02",
        "description": "Post accruals and deferrals",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 7,
        "tcode": "FB50",
        "description": "Post recurring entries",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 8,
        "tcode": "KSU5",
        "description": "Cost center assessment cycles",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 4,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 9,
        "tcode": "KSW5",
        "description": "Internal order distribution",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 4,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 10,
        "tcode": "KSII",
        "description": "Calculate actual activity prices",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 8,
            "type": "hard"
          }
        ],
        "affects": [
          "PP"
        ]
      },
      {
        "seq": 11,
        "tcode": "KKS2",
        "description": "Production order variance calculation",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 10,
            "type": "hard"
          }
        ],
        "affects": [
          "PP"
        ]
      },
      {
        "seq": 12,
        "tcode": "CO88",
        "description": "Production order settlement",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 11,
            "type": "hard"
          }
        ],
        "affects": [
          "FI",
          "PP"
        ]
      },
      {
        "seq": 13,
        "tcode": "KKAX",
        "description": "WIP calculation",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 11,
            "type": "soft"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 14,
        "tcode": "MR11",
        "description": "Invoice receipt clearing",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 3,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 15,
        "tcode": "MI01",
        "description": "Create inventory count document",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 16,
        "tcode": "MI20",
        "description": "Inventory difference posting",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 15,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 17,
        "tcode": "MMPV",
        "description": "Close material posting period",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 14,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 18,
        "tcode": "COHV",
        "description": "Mass TECO for production orders",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 10,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 19,
        "tcode": "COGI",
        "description": "Clear goods movement errors",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 20,
        "tcode": "CO15",
        "description": "Confirm capacity settlements",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 18,
            "type": "hard"
          }
        ],
        "affects": [
          "CO"
        ]
      },
      {
        "seq": 21,
        "tcode": "VL06O",
        "description": "Delivery due list settlement",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 22,
        "tcode": "VF04",
        "description": "Billing due list processing",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 21,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 23,
        "tcode": "VF44",
        "description": "Revenue recognition",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 22,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 24,
        "tcode": "S_ALR_87013014",
        "description": "FI vs CO reconciliation",
        "module": "FI",
        "group": 6,
        "notes": "",
        "dependsOn": [
          {
            "step": 5,
            "type": "hard"
          },
          {
            "step": 12,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 25,
        "tcode": "MB5S",
        "description": "GR/IR balance reconciliation",
        "module": "MM",
        "group": 6,
        "notes": "",
        "dependsOn": [
          {
            "step": 3,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 26,
        "tcode": "OB52",
        "description": "Open next period",
        "module": "FI",
        "group": 7,
        "notes": "",
        "dependsOn": [
          {
            "step": 24,
            "type": "hard"
          },
          {
            "step": 25,
            "type": "hard"
          }
        ],
        "affects": [
          "CO",
          "MM"
        ]
      }
    ]
  },
  {
    "id": "new_company",
    "name": "New Company",
    "description": "End-to-end setup of a new company code with full Core5 module dependencies",
    "type": "create",
    "layout": "swimlane",
    "modules": [
      "FI",
      "CO",
      "MM",
      "PP",
      "SD"
    ],
    "moduleOrientation": "horizontal",
    "importance": "critical",
    "complexity": "hard",
    "impactScope": "global",
    "frequency": "project",
    "bestPracticeRef": "BP_COMPANY_SETUP_001",
    "tags": [
      "new_plant",
      "obyc",
      "parallel_accounting",
      "document_splitting"
    ],
    "notes": "Sequence follows SAP best practice: FI foundation → CO controlling → MM logistics → PP production → SD sales → cross-module finalization",
    "status": "active",
    "createdAt": "2026-08-14T14:00:00+08:00",
    "updatedAt": "2026-08-14T14:00:00+08:00",
    "steps": [
      {
        "seq": 1,
        "tcode": "OX02",
        "description": "Define company code",
        "module": "FI",
        "group": 1,
        "notes": "Set name, currency, country",
        "dependsOn": [],
        "affects": [
          "CO",
          "MM",
          "PP",
          "SD"
        ]
      },
      {
        "seq": 2,
        "tcode": "OBY6",
        "description": "Assign chart of accounts to company code",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 3,
        "tcode": "OB37",
        "description": "Assign fiscal year variant",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 4,
        "tcode": "OBBO",
        "description": "Define posting period variant",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": [
          "CO"
        ]
      },
      {
        "seq": 5,
        "tcode": "FTXP",
        "description": "Define tax rates",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": [
          "SD"
        ]
      },
      {
        "seq": 6,
        "tcode": "OB40",
        "description": "Define tax accounts",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 5,
            "type": "hard"
          }
        ],
        "affects": [
          "SD"
        ]
      },
      {
        "seq": 7,
        "tcode": "FI12",
        "description": "Define house banks",
        "module": "FI",
        "group": 1,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 8,
        "tcode": "OKKP",
        "description": "Create controlling area",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 9,
        "tcode": "OKA2",
        "description": "Create cost center standard hierarchy",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 8,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 10,
        "tcode": "KS01",
        "description": "Create cost centers",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 9,
            "type": "hard"
          }
        ],
        "affects": [
          "PP"
        ]
      },
      {
        "seq": 11,
        "tcode": "KE51",
        "description": "Create profit centers",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 8,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 12,
        "tcode": "KCH1",
        "description": "Define profit center standard hierarchy",
        "module": "CO",
        "group": 2,
        "notes": "",
        "dependsOn": [
          {
            "step": 11,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 13,
        "tcode": "OX10",
        "description": "Define plant",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": [
          "PP",
          "SD"
        ]
      },
      {
        "seq": 14,
        "tcode": "OX18",
        "description": "Assign plant to company code",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 15,
        "tcode": "OMI8",
        "description": "Maintain plant parameters",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 14,
            "type": "hard"
          }
        ],
        "affects": [
          "PP"
        ]
      },
      {
        "seq": 16,
        "tcode": "OME4",
        "description": "Define purchasing organization",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 17,
        "tcode": "OME5",
        "description": "Assign purchasing organization to company code",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 16,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 18,
        "tcode": "OMS2",
        "description": "Define material types",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 14,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 19,
        "tcode": "OMJJ",
        "description": "Define valuation classes",
        "module": "MM",
        "group": 3,
        "notes": "",
        "dependsOn": [
          {
            "step": 14,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      },
      {
        "seq": 20,
        "tcode": "OMDT",
        "description": "Define MRP controllers",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 21,
        "tcode": "CR01",
        "description": "Create work centers",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 22,
        "tcode": "OS20",
        "description": "Define BOM usage",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 23,
        "tcode": "OMDQ",
        "description": "Define MRP types",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": [
          "MM"
        ]
      },
      {
        "seq": 24,
        "tcode": "OPJH",
        "description": "Define production order types",
        "module": "PP",
        "group": 4,
        "notes": "",
        "dependsOn": [
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": [
          "CO"
        ]
      },
      {
        "seq": 25,
        "tcode": "OVX3",
        "description": "Define sales organization",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 26,
        "tcode": "OVX6",
        "description": "Assign sales organization to company code",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 25,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 27,
        "tcode": "OVXI",
        "description": "Define distribution channels",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 25,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 28,
        "tcode": "OVXB",
        "description": "Define product groups",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 25,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 29,
        "tcode": "OVXK",
        "description": "Define sales area",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 27,
            "type": "hard"
          },
          {
            "step": 28,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 30,
        "tcode": "OBD3",
        "description": "Define customer account groups",
        "module": "SD",
        "group": 5,
        "notes": "",
        "dependsOn": [
          {
            "step": 25,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 31,
        "tcode": "OX19",
        "description": "Assign plant to controlling area",
        "module": "CO",
        "group": 6,
        "notes": "Cross-module",
        "dependsOn": [
          {
            "step": 8,
            "type": "hard"
          },
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": [
          "MM"
        ]
      },
      {
        "seq": 32,
        "tcode": "OME7",
        "description": "Assign purchasing organization to plant",
        "module": "MM",
        "group": 6,
        "notes": "Cross-module",
        "dependsOn": [
          {
            "step": 16,
            "type": "hard"
          },
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 33,
        "tcode": "OVX5",
        "description": "Assign sales organization to plant",
        "module": "SD",
        "group": 6,
        "notes": "Cross-module",
        "dependsOn": [
          {
            "step": 25,
            "type": "hard"
          },
          {
            "step": 13,
            "type": "hard"
          }
        ],
        "affects": [
          "MM"
        ]
      },
      {
        "seq": 34,
        "tcode": "OBYC",
        "description": "Configure automatic account determination",
        "module": "FI",
        "group": 6,
        "notes": "Cross-module",
        "dependsOn": [
          {
            "step": 19,
            "type": "hard"
          }
        ],
        "affects": [
          "MM",
          "FI"
        ]
      }
    ]
  },
  {
    "id": "cogi",
    "name": "COGI",
    "description": "Goods movement error processing for production orders with full diagnostic workflow",
    "type": "diagnostic",
    "layout": "list",
    "modules": [
      "PP",
      "MM",
      "FI"
    ],
    "moduleOrientation": "",
    "importance": "high",
    "complexity": "medium",
    "impactScope": "module",
    "frequency": "adhoc",
    "bestPracticeRef": "",
    "tags": [
      "material_ledger",
      "obyc",
      "period_end_closing"
    ],
    "notes": "COGI errors are often caused by missing valuation class, batch issues, or incorrect OBYC mapping. Clear daily before period-end.",
    "status": "active",
    "createdAt": "2026-08-14T14:00:00+08:00",
    "updatedAt": "2026-08-14T14:00:00+08:00",
    "tcodes": [
      {
        "seq": 1,
        "tcode": "COGI",
        "description": "Review all goods movement errors",
        "module": "PP",
        "group": "",
        "notes": "",
        "dependsOn": [],
        "affects": []
      },
      {
        "seq": 2,
        "tcode": "",
        "description": "Double-click error line to identify root cause",
        "module": "PP",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 1,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 3,
        "tcode": "MM02",
        "description": "Verify material master - valuation class, batch, storage location",
        "module": "MM",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 2,
            "type": "soft"
          }
        ],
        "affects": []
      },
      {
        "seq": 4,
        "tcode": "MSC1N",
        "description": "Check batch status and classification",
        "module": "MM",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 2,
            "type": "soft"
          }
        ],
        "affects": []
      },
      {
        "seq": 5,
        "tcode": "OMJJ",
        "description": "Validate movement type configuration",
        "module": "MM",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 2,
            "type": "soft"
          }
        ],
        "affects": []
      },
      {
        "seq": 6,
        "tcode": "OBYC",
        "description": "Verify automatic account determination mapping",
        "module": "FI",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 2,
            "type": "soft"
          }
        ],
        "affects": []
      },
      {
        "seq": 7,
        "tcode": "COGI",
        "description": "Reprocess fixed errors",
        "module": "PP",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 3,
            "type": "hard"
          },
          {
            "step": 4,
            "type": "hard"
          },
          {
            "step": 5,
            "type": "hard"
          },
          {
            "step": 6,
            "type": "hard"
          }
        ],
        "affects": []
      },
      {
        "seq": 8,
        "tcode": "MB03",
        "description": "Verify material document posted successfully",
        "module": "MM",
        "group": "",
        "notes": "",
        "dependsOn": [
          {
            "step": 7,
            "type": "hard"
          }
        ],
        "affects": [
          "FI"
        ]
      }
    ]
  },
  {
    "id": "strategy_group",
    "name": "Strategy Group",
    "description": "Comparison of planning strategies: MTS vs MTO vs ATO with full dimension matrix",
    "type": "comparison",
    "layout": "matrix",
    "modules": [
      "PP",
      "SD"
    ],
    "moduleOrientation": "",
    "importance": "high",
    "complexity": "medium",
    "impactScope": "module",
    "frequency": "adhoc",
    "bestPracticeRef": "",
    "tags": [
      "mrp_type",
      "production_scheduling"
    ],
    "notes": "Strategy group is defined in material master MRP3 view and determines requirement type, consumption mode, and MRP logic.",
    "status": "active",
    "createdAt": "2026-08-14T14:00:00+08:00",
    "updatedAt": "2026-08-14T14:00:00+08:00",
    "matrix": {
      "orientation": "column",
      "objects": [
        {
          "name": "MTS (10)",
          "module": "PP"
        },
        {
          "name": "MTO (20)",
          "module": "PP"
        },
        {
          "name": "ATO (30)",
          "module": "PP"
        }
      ],
      "dimensions": [
        {
          "name": "MRP Run",
          "cells": [
            "Yes",
            "Yes",
            "No"
          ]
        },
        {
          "name": "Demand Source",
          "cells": [
            "PIR",
            "Sales Order",
            "Sales Order"
          ]
        },
        {
          "name": "Production Mode",
          "cells": [
            "Stock Production",
            "Single-Item",
            "Component Assembly"
          ]
        },
        {
          "name": "PIR Consumption",
          "cells": [
            "Backward (PIR)",
            "N/A",
            "N/A"
          ]
        },
        {
          "name": "Plan Order Conversion",
          "cells": [
            "Direct",
            "Only with SO",
            "Only with SO"
          ]
        },
        {
          "name": "Final Assembly Timing",
          "cells": [
            "Before SO",
            "After SO",
            "After SO"
          ]
        },
        {
          "name": "Inventory Evaluation",
          "cells": [
            "Normal Stock",
            "Sales Order Stock",
            "Sales Order Stock"
          ]
        },
        {
          "name": "Requirement Type",
          "cells": [
            "VSF",
            "VSE",
            "VSA"
          ]
        },
        {
          "name": "Costing",
          "cells": [
            "Standard Cost",
            "Standard Cost",
            "Standard Cost"
          ]
        },
        {
          "name": "Settlement Receiver",
          "cells": [
            "Inventory",
            "Sales Order",
            "Sales Order"
          ]
        }
      ]
    }
  },
  {
    "id": "material_ledger",
    "name": "Material Ledger",
    "description": "Material ledger activation and actual costing configuration with hub dependency mapping",
    "type": "impact",
    "layout": "hub",
    "modules": [
      "MM",
      "CO",
      "FI"
    ],
    "moduleOrientation": "",
    "importance": "critical",
    "complexity": "hard",
    "impactScope": "global",
    "frequency": "project",
    "bestPracticeRef": "",
    "tags": [
      "period_end_closing",
      "obyc",
      "ckm3"
    ],
    "notes": "Material ledger activation is irreversible. Must be completed before any goods movement. Requires plant-level activation.",
    "status": "active",
    "createdAt": "2026-08-14T14:00:00+08:00",
    "updatedAt": "2026-08-14T14:00:00+08:00",
    "hub": {
      "nodes": [
        {
          "seq": 1,
          "tcode": "OMX1",
          "description": "Activate material ledger at plant level",
          "module": "MM",
          "group": "",
          "notes": "Irreversible",
          "dependsOn": [],
          "affects": [
            "CO",
            "FI"
          ],
          "centerRel": "in"
        },
        {
          "seq": 2,
          "tcode": "CKMLCP",
          "description": "Run actual costing settlement",
          "module": "CO",
          "group": "",
          "notes": "Period-end",
          "dependsOn": [
            {
              "step": 1,
              "type": "hard"
            }
          ],
          "affects": [
            "FI"
          ],
          "centerRel": "out"
        },
        {
          "seq": 3,
          "tcode": "CKMLWIP",
          "description": "Calculate WIP for material ledger",
          "module": "CO",
          "group": "",
          "notes": "",
          "dependsOn": [
            {
              "step": 2,
              "type": "hard"
            }
          ],
          "affects": [
            "FI"
          ],
          "centerRel": "out"
        },
        {
          "seq": 4,
          "tcode": "CKM3",
          "description": "Display material price analysis",
          "module": "CO",
          "group": "",
          "notes": "",
          "dependsOn": [
            {
              "step": 2,
              "type": "soft"
            }
          ],
          "affects": [],
          "centerRel": "out"
        },
        {
          "seq": 5,
          "tcode": "MB5L",
          "description": "Display inventory valuation report",
          "module": "MM",
          "group": "",
          "notes": "",
          "dependsOn": [
            {
              "step": 2,
              "type": "soft"
            }
          ],
          "affects": [],
          "centerRel": "out"
        },
        {
          "seq": 6,
          "tcode": "F.01",
          "description": "Generate financial statements with ML values",
          "module": "FI",
          "group": "",
          "notes": "",
          "dependsOn": [
            {
              "step": 2,
              "type": "hard"
            }
          ],
          "affects": [],
          "centerRel": "out"
        }
      ]
    }
  }
]

    ,


    /* in-memory cache */
    _tags: null,
    _log: null,

    _clone(o) {
        try { return JSON.parse(JSON.stringify(o)) } catch (e) { return o }
    },

    /* 读取 localStorage；无则注入种子（不立即持久化，首次写入时才落盘）。
       种子标记 isSeed，便于视图层标注「seeded reference」。 */
    load() {
        if (this._tags) return this._tags;
        let arr = null;
        try {
            const raw = localStorage.getItem(this.KEY);
            if (raw) arr = JSON.parse(raw);
        } catch (e) { arr = null; }
        if (Array.isArray(arr) && arr.length) {
            this._tags = arr.map(s => this._normalize(s));
        } else {
            this._tags = this._SEED.map(s => this._normalize(this._clone(s)));
            this._tags._seeded = true;
        }
        try {
            const rawLog = localStorage.getItem(this.KEY_LOG);
            this._log = Array.isArray(rawLog ? JSON.parse(rawLog) : null) ? JSON.parse(rawLog) : [];
        } catch (e) { this._log = []; }
        return this._tags;
    },

    getTags() {
        const list = this._tags || this.load();
        return list.map(s => this._clone(s));
    },

    getScene(id) {
        const list = this._tags || this.load();
        return list.find(s => s.id === id) ? this._clone(list.find(s => s.id === id)) : null;
    },

    isSeeded() {
        return !!(this._tags && this._tags._seeded);
    },

    /* 复位（与 MetaStore.resetToBundle 同构）：丢弃导入/编辑的场景，回到内置 5 个种子。
       清掉持久化 key 后重新注入 _SEED；不触碰 Meta 表（各自独立）。 */
    resetToBundle() {
        const before = (this._tags || this.load()).length;
        try { localStorage.removeItem(this.KEY); } catch (e) {}
        this._tags = this._SEED.map(s => this._normalize(this._clone(s)));
        this._tags._seeded = true;
        this._logChange("reset", `${before} → ${this._tags.length}`, "manual");
        return { ok: true, total: this._tags.length, before };
    },

    /* 导入：JSON tags 数组 → 按 id upsert。
       - 已存在 id → 以新覆盖（update）。
       - 新 id → 追加（create）。
       - 每条写入 Tag Change Log。
       - 持久化到 localStorage。
       返回 {created, updated, total}。 */
    importTags(arr, opts) {
        opts = opts || {};
        const source = opts.source || (opts.llm ? "llm" : "manual");
        const list = this._tags || this.load();
        const existing = new Set(list.map(s => s.id));
        let created = 0, updated = 0;
        const ids = [];
        for (const raw of (Array.isArray(arr) ? arr : [])) {
            const s = this._normalize(raw);
            if (!s.id) continue;
            ids.push(s.id);
            if (existing.has(s.id)) {
                const idx = list.findIndex(x => x.id === s.id);
                list[idx] = s;
                updated++;
                this._logChange("update", s.id, source);
            } else {
                list.push(s);
                existing.add(s.id);
                created++;
                this._logChange("create", s.id, source);
            }
        }
        // 取消 seeded 标记：已有用户数据落地
        delete list._seeded;
        this._persist();
        return { created, updated, total: list.length, ids };
    },

    addTag(s, opts) {
        return this.importTags([s], opts);
    },

    removeTag(id, opts) {
        const list = this._tags || this.load();
        const idx = list.findIndex(s => s.id === id);
        if (idx < 0) return false;
        list.splice(idx, 1);
        this._logChange("delete", id, (opts && opts.source) || "manual");
        this._persist();
        return true;
    },

    getChangeLog() {
        return (this._log || this.load(), this._log || []).slice().reverse();
    },

    /* ===== 内部 ===== */

    _logChange(action, id, source) {
        if (!this._log) this._log = [];
        this._log.push({
            action,
            tagId: id,
            source,
            ts: new Date().toISOString()
        });
        if (this._log.length > 500) this._log = this._log.slice(-500);
        try { localStorage.setItem(this.KEY_LOG, JSON.stringify(this._log)) } catch (e) {}
    },

    _persist() {
        try {
            const out = (this._tags || []).filter(s => s && typeof s === "object");
            localStorage.setItem(this.KEY, JSON.stringify(out));
        } catch (e) {}
    },

    /* 规范化 + 校验（不拒绝，仅修正）：
       - 必填：id / name / type / layout / modules。
       - type 默认 process；layout 默认 swimlane。
       - modules 默认 []。
       - steps / tcodes 默认 []。
       - matrix：cells 长度与 dimensions 对齐（不足补空、超出截断），不阻断导入。 */
    _normalize(s) {
        s = s || {};
        const TYPES = ["process", "setup", "create", "impact", "diagnostic", "comparison"];
        const LAYOUTS = ["swimlane", "hub", "list", "matrix", "pipeline", "impact", "diagnostic", "chain"];
        const LAYOUT_BY_TYPE = { process: "swimlane", setup: "swimlane", create: "swimlane", impact: "hub", diagnostic: "list", comparison: "matrix" };

        // —— Header ——
        // moduleOrientation（Header 级，vertical/horizontal）↔ 内部 direction（column/row）
        const _moRaw = (s.moduleOrientation || s.direction || "vertical");
        const _moNorm = (_moRaw === "row" || _moRaw === "column") ? (_moRaw === "row" ? "horizontal" : "vertical") : _moRaw;
        const direction = (_moRaw === "row" || _moRaw === "column") ? _moRaw : (_moRaw === "horizontal" ? "row" : "column");
        const bestPracticeRef = String(s.bestPracticeRef || "");
        const name = String(s.name || s.title || s.id || "Untitled").trim();

        // Item 规范化助手：seq→order、group→parallelGroup、dependsOn/affects 兼容新旧 schema
        const _normItem = (x, i) => {
            x = x || {};
            // affects：新版 string[]（模块名）；旧版 [{module,config,...}]
            const affects = Array.isArray(x.affects)
                ? x.affects.map(a => {
                    if (typeof a === "string") return { module: String(a).toUpperCase() };
                    return { module: String(a.module || a.config || "").toUpperCase(), config: String(a.config || ""), effect: String(a.effect || "") };
                })
                : [];
            // dependsOn：新版 [{step,type}]；旧版 [stepString]
            const dependsOn = Array.isArray(x.dependsOn)
                ? x.dependsOn.map(d => {
                    if (typeof d === "string" || typeof d === "number") return { step: +d, type: "hard" };
                    return { step: Number(d.step), type: (d.type === "soft" ? "soft" : "hard") };
                })
                : [];
            const group = (x.group != null && x.group !== "" && x.group !== undefined) ? String(x.group) : null;
            const parallelGroup = (x.parallelGroup != null && x.parallelGroup !== "") ? x.parallelGroup : null;
            return {
                tcode: String(x.tcode || ""),
                description: String(x.label || x.description || ""),
                module: x.module ? String(x.module).toUpperCase() : (x.role ? String(x.role).toUpperCase() : ""),
                order: Number.isFinite(+x.seq) ? (+x.seq) : (Number.isFinite(+x.order) ? (+x.order) : (i + 1)),
                seqProvided: (x.seq != null && x.seq !== "" && Number.isFinite(+x.seq)),
                group,
                parallelGroup,
                dependsOn,
                affects
            };
        };

        const out = {
            id: String(s.id || s.name || "").trim() || ("scn_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7)),
            name,
            type: TYPES.includes(s.type) ? s.type : "process",
            layout: LAYOUTS.includes(s.layout) ? s.layout : (LAYOUT_BY_TYPE[s.type] || "swimlane"),
            direction,
            moduleOrientation: _moNorm,
            modules: Array.isArray(s.modules) ? s.modules.map(m => String(m).toUpperCase()) : [],
            // 泳道列头/行头专用：原始 Header.modules（数据自带、天生带对，不补 steps、不含 affects）
            laneModules: Array.isArray(s.laneModules) ? s.laneModules.map(m => String(m).toUpperCase()) : (Array.isArray(s.modules) ? s.modules.map(m => String(m).toUpperCase()) : []),
            // matrix objects 的 module，单独持久化以保证二次归一化幂等
            matrixModules: Array.isArray(s.matrixModules) ? s.matrixModules.map(m => String(m).toUpperCase()) : (((s.matrix && s.matrix.objects) || s.objects || []).map(o => (o && typeof o === "object" ? o.module : "")).filter(Boolean).map(m => String(m).toUpperCase())),
            tags: Array.isArray(s.tags) ? s.tags.map(t => String(t)) : [],
            description: String(s.description || s.title || ""),
            frequency: String(s.frequency || ""),
            complexity: String(s.complexity || ""),
            status: String(s.status || "active"),
            impactScope: String(s.impactScope || ""),
            importance: String(s.importance || ""),
            bestPracticeRef,
            bestPractice: !!bestPracticeRef,
            notes: String(s.notes || ""),
            steps: (Array.isArray(s.steps) || Array.isArray(s.lanes)) ? (Array.isArray(s.steps) ? s.steps : s.lanes).map((x, i) => _normItem(x, i)) : [],
            tcodes: (Array.isArray(s.tcodes) || Array.isArray(s.items)) ? (Array.isArray(s.tcodes) ? s.tcodes : s.items).map((x, i) => _normItem(x, i)) : [],
            createdAt: s.createdAt || s.updatedAt || new Date().toISOString(),
            updatedAt: s.updatedAt || new Date().toISOString()
        };

        // Hub：新版 hub.nodes[] + centerRel(in/out)；旧版 顶层 / hub.{center,incoming,outgoing} 兼容
        const _node = x => x ? {
            tcode: String(x.tcode || ""),
            name: String(x.name || x.label || x.tcode || ""),
            desc: String(x.desc || x.description || ""),
            module: x.module ? String(x.module).toUpperCase() : (x.role ? String(x.role).toUpperCase() : ""),
            affects: Array.isArray(x.affects) ? x.affects.map(a => ({ module: String((typeof a === "string" ? a : (a && (a.module || a.config))) || "").toUpperCase() })) : []
        } : null;
        const _hubSrc = s.hub
            ? s.hub
            : (s.center || Array.isArray(s.incoming) || Array.isArray(s.outgoing))
                ? { center: s.center, incoming: s.incoming, outgoing: s.outgoing }
                : null;
        if (_hubSrc) {
            const center = _node(_hubSrc.center) || { tcode: "", name, desc: out.description };
            const incoming = [], outgoing = [];
            // 新版：nodes[] + centerRel（中心视角：in=节点影响中心，out=中心影响节点）
            if (Array.isArray(_hubSrc.nodes)) {
                for (const nd of _hubSrc.nodes) {
                    const rel = (nd && (nd.centerRel || nd.rel)) || "out";
                    (rel === "in" ? incoming : outgoing).push(_node(nd));
                }
            }
            // 旧版：incoming / outgoing 直传
            Array.isArray(_hubSrc.incoming) && _hubSrc.incoming.forEach(n => incoming.push(_node(n)));
            Array.isArray(_hubSrc.outgoing) && _hubSrc.outgoing.forEach(n => outgoing.push(_node(n)));
            out.hub = { center, incoming, outgoing };
        } else {
            out.hub = null;
        }

        // Matrix：新版 matrix.{orientation:column|row, objects[], dimensions[{name,cells,notes}]}
        //         旧版 顶层 orientation(A/B) + objects[] + dimensions[] + cells[][]
        let _mx = null;
        const _legacy = Array.isArray(s.objects) && Array.isArray(s.dimensions) && Array.isArray(s.cells);
        const _mxSrc = _legacy ? s : (s.matrix || null);
        if (_mxSrc) {
            // 幂等：已是归一化形状（dimensions + rows，无 objects）→ 直接复用
            if (Array.isArray(_mxSrc.rows) && !_mxSrc.objects) {
                _mx = { dimensions: _mxSrc.dimensions || [], rows: _mxSrc.rows, orientation: _mxSrc.orientation || "column" };
            } else {
            const _orient = String(_mxSrc.orientation || s.orientation || "column").toLowerCase();
            const _objs = (_mxSrc.objects || []).map(o => typeof o === "string" ? o : String(o.name || o.label || o.id || ""));
            const _dimsRaw = (_mxSrc.dimensions || []);
            const _dimName = d => typeof d === "string" ? d : (d && (d.label || d.name) ? (d.label || d.name) : "");
            const _dims = _dimsRaw.map(_dimName).filter(Boolean);
            const _cellsForDim = (di, dim) => {
                const cs = _legacy ? (s.cells[di] || []) : (dim && Array.isArray(dim.cells) ? dim.cells : []);
                return cs;
            };
            if (_orient === "row") {
                // 对象作行：列头=维度，行=对象（按维度取该对象在 cells 中的值）
                const rows = _objs.map(on => {
                    const oi = _objs.indexOf(on);
                    return { name: on, cells: _dims.map((dn, di) => {
                        const dim = _dimsRaw.find(d => (typeof d === "string" ? d : _dimName(d)) === dn);
                        const arr = _cellsForDim(di, dim);
                        return arr[oi] != null ? String(arr[oi]) : "";
                    }) };
                });
                _mx = { dimensions: _dims, rows, orientation: "row" };
            } else {
                // 默认 column：对象作列，维度作行
                const rows = _dims.map((dn, di) => {
                    const dim = _dimsRaw.find(d => (typeof d === "string" ? d : _dimName(d)) === dn);
                    const cs = _cellsForDim(di, dim).map(String);
                    return { name: dn, cells: cs.slice(0, _objs.length).concat(Array(Math.max(0, _objs.length - cs.length)).fill("")) };
                });
                _mx = { dimensions: _objs, rows, orientation: "column" };
            }
            }
        }
        // 相关模块（展示用）：Header.modules ∪ 所有 Item.module ∪ 所有 Item.affects，全取去重大写。
        // 专供 Scenario Tag 卡片 / All Tags 按 Module 分组等展示；与泳道列头（laneModules）解耦，
        // 避免 affects 被当作泳道行头/列头。全空保留 []（卡片渲染为 "—"）。
        {
            const _agg = [];
            const _push = m => { const v = String(m || "").toUpperCase().trim(); if (v && !_agg.includes(v)) _agg.push(v); };
            const _pushAffects = list => (list || []).forEach(a => _push(typeof a === "string" ? a : (a && (a.module || a.config))));
            const _pushItem = it => { if (!it) return; _push(it.module); _pushAffects(it.affects); };
            (out.laneModules || []).forEach(_push);
            out.steps.forEach(_pushItem);
            out.tcodes.forEach(_pushItem);
            if (out.hub) {
                _pushItem(out.hub.center);
                (out.hub.incoming || []).concat(out.hub.outgoing || []).forEach(_pushItem);
            }
            (out.matrixModules || []).forEach(_push);
            out.modules = _agg;
        }
        out.matrix = _mx;
        return out;
    }
};

// 暴露到 window，便于调试与其他层（Model/View/Controller）通过 window 访问；
// 同一拼接脚本内裸名 TagStore 同样可见（与 RadarScanStore 同构）。
window.TagStore = TagStore;
