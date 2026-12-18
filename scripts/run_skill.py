#!/usr/bin/env python3
"""Python runner and input validator for rtl-flash-sale-peak-day-readiness."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
