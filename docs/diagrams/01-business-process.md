# 01 — Business process (As-Is / To-Be)

education-learn-web คือดัชนี learning path แบบ client-side ที่มี 3 เส้นทาง (Next.js mastery, Data structures, Systems thinking) ให้ผู้เยี่ยมชม portfolio ค้นหา กรองหมวด เปิดหน้าแต่ละเส้นทาง และกด "Mark as in progress" ซึ่งเก็บในหน่วยความจำของหน้านั้นเท่านั้น และมี `/api/mcp` ให้ agent อ่านข้อมูลชุดเดียวกัน

Last reviewed: 2026-11-28 · commit `abeac67`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart LR
  OWNER["owner แก้ lib/learn.ts (TRACKS)"] --> MAIN["push main + CI"]
  MAIN --> DEPLOY["Vercel Git deploy (PRODUCT.md ตรวจ 2026-11-19: push main = deploy)"]
  VISITOR["ผู้เยี่ยมชม เปิด /"] --> INDEX["learn-index: รายการ path จาก TRACKS"]
  INDEX --> FILTER["ค้นหา title/category/summary + กรอง All/Frontend/Data/Systems"]
  FILTER -->|"ไม่พบ"| EMPTY["empty state + ปุ่ม Clear search and filter"]
  FILTER --> PATH["/paths/id : prebuilt, id อื่น = 404"]
  PATH --> MARK["Mark as in progress (state ในหน้า, หายเมื่อ reload)"]
  PATH --> PAGER["ลิงก์ path ก่อนหน้า/ถัดไป"]
  AGENT["MCP client"] --> MCP["POST /api/mcp : get_all, get_by_id, search"]
  MCP --> TRACKS[("TRACKS ใน lib/learn.ts")]
  INDEX --> TRACKS
  MCP -->|"id ไม่มี, tool/method ไม่รู้จัก, JSON เสีย"| ERR["JSON-RPC error 400"]
  INDEX -->|"error ฝั่ง browser/server"| SENTRY["Sentry (errors only, scrub PII) ถ้ามี DSN"]
  VISITOR --> MORE["/more-projects : redirect ถาวรไป bookchaowalit.com"]
```

Sources: `lib/learn.ts`, `components/learn-index.tsx`, `components/mark-progress.tsx`, `app/paths/[id]/page.tsx`, `app/api/mcp/route.ts`, `lib/sentry.ts`, `next.config.ts`, `PRODUCT.md`

หมายเหตุจากโค้ด: ไม่มีบัญชี ไม่มี storage ไม่มี analytics; จำนวน module และเวลาเป็นข้อความอธิบายเท่านั้น (ไม่มี module ให้เปิด). สถานะ Vercel ตรวจจากโค้ดไม่ได้ [ต้องยืนยัน: อ้าง PRODUCT.md 2026-11-19]

## To-Be

ไม่มี To-Be ที่เขียนไว้ (`PRODUCT.md` ระบุสิ่งที่ไม่มี เช่น prerequisite mapping, progress tracking แต่ไม่ได้ตั้งเป็นเป้าหมาย)

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | ไม่มี To-Be ที่เขียนไว้ (ตอนนี้เป็น demo ข้อมูลตัวอย่าง 3 path) → owner กำหนดว่าจะคงเป็น demo หรือเพิ่มเนื้อหา/การติดตามความคืบหน้า | decide | owner | `PRODUCT.md` §What does not work |
