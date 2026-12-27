#!/usr/bin/env python3
"""
token_guard.py — SAPfe 裸值守门（IR-1 / IR-8）

文档（CodingConventions IR-1）规定此脚本为质量门，但源码包长期缺失，
裸值检查降级为人工 grep。本脚本补回该能力，核心纪律是 **只减不增**：

  --baseline   生成当前裸值清单快照（首次使用 / 主动接受新基线时）
  （默认）     与基线比对：新增裸值 = FAIL；减少或持平 = PASS

设计原则（避免误报）：
- 只对「规则体内使用的裸 hex」和「JS 字符串里的裸 hex」计数；
  :root 变量定义里的 fallback 色值（--xxx: #hex）属白名单④，不计裸值。
- 白名单四类（文档 IR-1）：
  ① Canvas 派生色：constants.js 里 tokenColor / 颜色常量映射表中的 hex（有意为之）
  ② 组件固有像素尺寸：非颜色非排版标尺的 px（本脚本只查颜色，不查 px，避免误伤）
  ③ Cockpit 彩虹 chip 多色：颜色仍走 token，本脚本不额外豁免
  ④ CSS 变量定义里的 fallback 色值（:root{--x:#hex}）
- 不宣称「token_guard 已过」即等于完全合规——它只保证相对基线不倒退。

用法：
  python3 tools/token_guard.py --baseline          # 生成/覆盖基线
  python3 tools/token_guard.py                     # 比对（CI 用）
  python3 tools/token_guard.py --json              # 输出 JSON 便于机器读
"""
import os
import re
import sys
import json
import argparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
BASELINE = os.path.join(ROOT, "tools", "token_baseline.json")

HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
# ④ CSS 变量定义行：--name: #hex（fallback 色值），整行豁免
CSS_VAR_DEF_RE = re.compile(r"--[a-zA-Z0-9_-]+\s*:\s*[^;]*#[0-9a-fA-F]{3,8}")
# ① constants.js 里有意的颜色映射（tokenColor 派生表），整文件豁免
JS_WHITELIST_FILES = {"constants.js"}
# ⑤ 外部交付的独立主题皮肤层（style_2_theme.css）：整层即 DS 交付的赛博/素笺
#    颜色定义，与 :root 设计 token 同性质；每条规则均锁在
#    :root.cyber / :root.hud / :root.light 下，商务黑（无主题 class）零命中。
#    限定到本文件，其余文件仍受"只减不增"约束。
CSS_WHITELIST_FILES = {"style_2_theme.css"}


def scan_css(path):
    """扫描 CSS：规则体内裸 hex，排除 :root 变量定义行。"""
    hits = []
    if os.path.basename(path) in CSS_WHITELIST_FILES:
        return hits  # 白名单⑤：外部主题皮肤层，整层豁免
    with open(path, encoding="utf-8") as f:
        for lineno, line in enumerate(f, 1):
            if CSS_VAR_DEF_RE.search(line):
                continue  # 白名单④
            for m in HEX_RE.finditer(line):
                hits.append((os.path.basename(path), lineno, m.group(), line.strip()[:100]))
    return hits


def scan_js(path):
    """扫描 JS：字符串字面量里的裸 hex。constants.js 白名单①豁免。"""
    hits = []
    base = os.path.basename(path)
    with open(path, encoding="utf-8") as f:
        for lineno, line in enumerate(f, 1):
            if base in JS_WHITELIST_FILES:
                continue  # 白名单①
            # 只匹配引号包裹的 hex（真正的裸值用法）
            for m in re.finditer(r"['\"]#[0-9a-fA-F]{3,8}['\"]", line):
                hits.append((base, lineno, m.group().strip("'\""), line.strip()[:100]))
    return hits


def collect():
    all_hits = []
    for dirpath, _, files in os.walk(SRC):
        for name in files:
            if name.endswith(".bak") or ".bak." in name:
                continue
            path = os.path.join(dirpath, name)
            if name.endswith(".css"):
                all_hits.extend(scan_css(path))
            elif name.endswith(".js"):
                all_hits.extend(scan_js(path))
    return all_hits


def key_of(hit):
    return f"{hit[0]}:{hit[1]}:{hit[2]}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--baseline", action="store_true", help="生成/覆盖基线")
    ap.add_argument("--json", action="store_true", help="输出 JSON")
    args = ap.parse_args()

    hits = collect()
    keys = sorted(key_of(h) for h in hits)

    if args.baseline:
        with open(BASELINE, "w", encoding="utf-8") as f:
            json.dump({"count": len(keys), "keys": keys}, f, ensure_ascii=False, indent=2)
        print(f"[token_guard] 基线已生成: {BASELINE} ({len(keys)} 条裸值)")
        return 0

    if not os.path.exists(BASELINE):
        print("[token_guard] ❌ 基线不存在，请先运行: python3 tools/token_guard.py --baseline")
        return 2

    with open(BASELINE, encoding="utf-8") as f:
        base = json.load(f)
    base_keys = set(base.get("keys", []))
    cur_keys = set(keys)
    added = sorted(cur_keys - base_keys)
    removed = sorted(base_keys - cur_keys)

    if args.json:
        print(json.dumps({"pass": not added, "added": added, "removed": removed,
                          "total": len(keys), "baseline": base.get("count")}, ensure_ascii=False, indent=2))
    else:
        print(f"[token_guard] 当前裸值 {len(keys)} 条 / 基线 {base.get('count')} 条")
        if removed:
            print(f"  ✅ 减少 {len(removed)} 条 (只减不增 ✓):")
            for k in removed[:20]:
                print("     -", k)
        if added:
            print(f"  ❌ 新增 {len(added)} 条 (违反只减不增):")
            for k in added[:20]:
                print("     +", k)
            print("[token_guard] ❌ FAIL — 新增裸值，请收编进 design tokens 或补充白名单理由")
            return 1
    print("[token_guard] ✅ PASS — 裸值只减不增")
    return 0


if __name__ == "__main__":
    sys.exit(main())
