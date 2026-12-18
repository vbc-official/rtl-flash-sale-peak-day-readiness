import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "217",
  "slug": "rtl-flash-sale-peak-day-readiness",
  "title": "Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale",
  "description": "Lập kế hoạch tổng thể (War-room Plan) cho các đợt cao điểm bán hàng (Ngày đôi 9.9, 11.11, 12.12, Black Friday, Tết) từ dự báo sản lượng, chuẩn bị hàng đóng sẵn (Pre-pack), bố trí nhân sự thời vụ đến kịch bản xử lý nghẽn vận chuyển.",
  "category": "Bán lẻ, POS, Kho vận & Chuỗi cung ứng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Dự báo sản lượng chiến dịch",
      "detail": "Số lượng đơn hàng dự kiến theo ngày (D-Day, D+1, D+2) và Top SKU chạy Flash Sale/Livestream."
    },
    {
      "field": "Năng lực xử lý hiện tại",
      "detail": "Số đơn tối đa 1 nhân viên xử lý được/giờ, số bàn đóng gói, số máy in nhiệt và công suất xe tải của hãng VC."
    },
    {
      "field": "Tồn kho & Hàng đang về",
      "detail": "Tồn kho thực tế của các SKU chạy chương trình và lịch nhập hàng bổ sung trước ngày G."
    },
    {
      "field": "Ngân sách nhân sự & Vật tư",
      "detail": "Kế hoạch thuê nhân sự thời vụ (Part-time), tăng ca và dự trữ vật tư đóng gói cho cả đợt sale."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "T-14 ngày: Chốt danh mục Sale, dự báo đơn và kiểm tra tồn kho",
      "actions": [
        "Họp liên phòng ban (Marketing - Kinh doanh - Kho) chốt danh sách SKU Flash Sale, giá bán, Combo và số lượng đơn dự kiến.",
        "Kiểm tra tồn kho thực tế và đôn đốc NCC giao đủ hàng về kho chậm nhất trước T-3 ngày; kiểm kê nhanh lại các mã chủ lực để tránh sai lệch tồn."
      ]
    },
    {
      "stepTitle": "T-7 ngày: Chuẩn bị vật tư, thiết bị và nhân sự tăng cường",
      "actions": [
        "Nhập đủ 120% nhu cầu vật tư đóng gói (hộp, túi, băng keo, giấy in nhiệt) đề phòng vượt dự báo.",
        "Tuyển dụng và đào tạo trước nhân sự thời vụ (Part-time) về cách đọc phiếu, đóng gói; bảo trì máy in nhiệt, máy quét và dự phòng đường truyền internet 4G/5G."
      ]
    },
    {
      "stepTitle": "T-2 ngày: Đóng gói trước (Pre-pack) và điều chỉnh mặt bằng kho",
      "actions": [
        "Đóng gói sẵn (Pre-pack) 50-70% sản lượng dự kiến cho các SKU/Combo bán chạy đơn lẻ (chỉ chừa mặt dán vận đơn).",
        "Tạm dời các kệ hàng bán chậm để mở rộng khu vực tập kết gói hàng chờ bàn giao (Staging Area) và lắp thêm bàn đóng gói dã chiến."
      ]
    },
    {
      "stepTitle": "Ngày D-Day & D+1: Vận hành theo ca kíp và làn ưu tiên (Fast-track)",
      "actions": [
        "Tách riêng làn xử lý: Làn 1 (Đơn Pre-pack/1 món -> in bill, dán và xuất ngay), Làn 2 (Đơn nhiều món -> gom theo Batch Picking).",
        "Phân công trưởng ca theo dõi tiến độ mỗi 2 giờ, ưu tiên xử lý các đơn sắp chạm ngưỡng quá hạn DTS của sàn TMĐT trước."
      ]
    },
    {
      "stepTitle": "Phối hợp lấy hàng với ĐVVC và tổng kết sau chiến dịch (Post-mortem)",
      "actions": [
        "Thông báo trước sản lượng cho bưu cục/AM của GHN, SPX, GHTK, VTP để họ điều xe tải lớn lấy hàng 2-3 chuyến/ngày (hoặc tự chở ra hub nếu quá tải).",
        "Sau khi xả hết đơn tồn (Backlog), tổ chức họp tổng kết (Post-mortem) đo lường tỷ lệ đúng hạn DTS, tỷ lệ sai sót và rút kinh nghiệm."
      ]
    }
  ],
  "rules": [
    "Tính số nhân sự cần thiết = Tổng số đơn dự kiến cần xử lý trong ngày / (Năng suất trung bình 1 người/giờ * Số giờ làm việc hiệu quả mỗi ca).",
    "Quy tắc Ưu tiên Hạn chót (Deadline-first Queue): Luôn in và đóng gói các đơn có thời hạn bàn giao (DTS) gần nhất trước, không đóng gói theo thứ tự ngẫu nhiên.",
    "Quy tắc Tách biệt Hàng Sale: Hàng dành riêng cho Flash Sale số lượng giới hạn nên được khóa giữ chỗ (Reserve) trên phần mềm trước giờ G để không bị bán lẹm bởi đơn thường."
  ],
  "pitfalls": [
    "Chỉ lo chạy quảng cáo và chốt đơn mà không báo trước cho kho vận và bưu cục, dẫn đến ngày sale hết giấy in nhiệt, hết băng keo hoặc bưu tá chỉ chạy xe máy không chở hết hàng.",
    "Để nhân viên tự nhặt từng đơn một (Single Picking) trong ngày có hàng nghìn đơn giống hệt nhau khiến kho kẹt cứng.",
    "Không Pre-pack trước các Combo chủ lực khiến thời gian đóng gói bị kéo dài gấp 3 lần và trễ hạn DTS hàng loạt."
  ],
  "checklist": [
    "Kế hoạch đếm ngược (Countdown Checklist) từ T-14 ngày đến T+3 ngày cho chiến dịch Sale.",
    "Bảng tính công suất nhân sự, thiết bị, vật tư đóng gói và lịch xe tải ĐVVC.",
    "Sơ đồ bố trí mặt bằng kho dã chiến và quy trình phân làn xử lý đơn Pre-pack vs Multi-item.",
    "Mẫu báo cáo theo dõi tiến độ xả đơn theo khung giờ (Hourly Dispatch Tracker) và biên bản Post-mortem."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
