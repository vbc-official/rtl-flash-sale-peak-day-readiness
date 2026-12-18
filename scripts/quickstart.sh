#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="217"
SKILL_SLUG="rtl-flash-sale-peak-day-readiness"
REPO_URL="https://github.com/vbc-official/rtl-flash-sale-peak-day-readiness.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Dự báo sản lượng chiến dịch" "Số lượng đơn hàng dự kiến theo ngày (D-Day, D+1, D+2) và Top SKU chạy Flash Sale/Livestream."
  printf '  - %s: %s\n' "Năng lực xử lý hiện tại" "Số đơn tối đa 1 nhân viên xử lý được/giờ, số bàn đóng gói, số máy in nhiệt và công suất xe tải của hãng VC."
  printf '  - %s: %s\n' "Tồn kho & Hàng đang về" "Tồn kho thực tế của các SKU chạy chương trình và lịch nhập hàng bổ sung trước ngày G."
  printf '  - %s: %s\n' "Ngân sách nhân sự & Vật tư" "Kế hoạch thuê nhân sự thời vụ (Part-time), tăng ca và dự trữ vật tư đóng gói cho cả đợt sale."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Kế hoạch đếm ngược (Countdown Checklist) từ T-14 ngày đến T+3 ngày cho chiến dịch Sale."
  printf '%s\n' "2. [ ] Bảng tính công suất nhân sự, thiết bị, vật tư đóng gói và lịch xe tải ĐVVC."
  printf '%s\n' "3. [ ] Sơ đồ bố trí mặt bằng kho dã chiến và quy trình phân làn xử lý đơn Pre-pack vs Multi-item."
  printf '%s\n' "4. [ ] Mẫu báo cáo theo dõi tiến độ xả đơn theo khung giờ (Hourly Dispatch Tracker) và biên bản Post-mortem."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
