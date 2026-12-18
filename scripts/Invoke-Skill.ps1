<#
.SYNOPSIS
PowerShell runner for standalone skill repository rtl-flash-sale-peak-day-readiness.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/rtl-flash-sale-peak-day-readiness'
)

$ErrorActionPreference = 'Stop'
$SkillId = '217'
$SkillSlug = 'rtl-flash-sale-peak-day-readiness'
$RepoUrl = 'https://github.com/vbc-official/rtl-flash-sale-peak-day-readiness.git'

$RequiredInputs = @(
    @{ Field = 'Dự báo sản lượng chiến dịch'; Detail = 'Số lượng đơn hàng dự kiến theo ngày (D-Day, D+1, D+2) và Top SKU chạy Flash Sale/Livestream.' },
    @{ Field = 'Năng lực xử lý hiện tại'; Detail = 'Số đơn tối đa 1 nhân viên xử lý được/giờ, số bàn đóng gói, số máy in nhiệt và công suất xe tải của hãng VC.' },
    @{ Field = 'Tồn kho & Hàng đang về'; Detail = 'Tồn kho thực tế của các SKU chạy chương trình và lịch nhập hàng bổ sung trước ngày G.' },
    @{ Field = 'Ngân sách nhân sự & Vật tư'; Detail = 'Kế hoạch thuê nhân sự thời vụ (Part-time), tăng ca và dự trữ vật tư đóng gói cho cả đợt sale.' }
)
$Checklist = @(
    'Kế hoạch đếm ngược (Countdown Checklist) từ T-14 ngày đến T+3 ngày cho chiến dịch Sale.',
    'Bảng tính công suất nhân sự, thiết bị, vật tư đóng gói và lịch xe tải ĐVVC.',
    'Sơ đồ bố trí mặt bằng kho dã chiến và quy trình phân làn xử lý đơn Pre-pack vs Multi-item.',
    'Mẫu báo cáo theo dõi tiến độ xả đơn theo khung giờ (Hourly Dispatch Tracker) và biên bản Post-mortem.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale'
            Category = 'Bán lẻ, POS, Kho vận & Chuỗi cung ứng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
