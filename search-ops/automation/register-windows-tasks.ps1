<#
.SYNOPSIS
  Registers or removes automated Windows Scheduled Tasks for Lion Heart Advertising Search Ops.
.DESCRIPTION
  Creates two local background tasks:
    1. LionHeart-SearchOps-DailyPulse       (Every day at 07:00 AM — sitemap diff, IndexNow + Bing + GSC sync, uptime check)
    2. LionHeart-SearchOps-WeeklyDeepAudit  (Every Monday at 08:00 AM — full 4-pillar SEO/AIO/AEO/GEO + GSC + Bing + CWV report)
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File search-ops/automation/register-windows-tasks.ps1 -DryRun
  powershell -ExecutionPolicy Bypass -File search-ops/automation/register-windows-tasks.ps1
  powershell -ExecutionPolicy Bypass -File search-ops/automation/register-windows-tasks.ps1 -Unregister
#>
param(
  [switch]$DryRun,
  [switch]$Unregister,
  [string]$DailyTime = "07:00",
  [string]$WeeklyTime = "08:00"
)

$ErrorActionPreference = "Stop"

$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$NodeExe = (Get-Command node -ErrorAction Stop).Source
$DailyTaskName = "LionHeart-SearchOps-DailyPulse"
$WeeklyTaskName = "LionHeart-SearchOps-WeeklyDeepAudit"

if ($Unregister) {
  foreach ($name in @($DailyTaskName, $WeeklyTaskName)) {
    if ($DryRun) {
      Write-Host "[DRY RUN] Would unregister scheduled task: $name"
    } else {
      Unregister-ScheduledTask -TaskName $name -Confirm:$false -ErrorAction SilentlyContinue
      Write-Host "Unregistered scheduled task (if existed): $name"
    }
  }
  exit 0
}

$DailyArgs = "`"$RepoRoot\search-ops\workflows\daily-pulse.mjs`""
$WeeklyArgs = "`"$RepoRoot\search-ops\workflows\weekly-deep-audit.mjs`" --with-cwv --submit"

Write-Host "Repo Root : $RepoRoot"
Write-Host "Node Path : $NodeExe"
Write-Host "Daily     : $DailyTaskName @ $DailyTime -> $NodeExe $DailyArgs"
Write-Host "Weekly    : $WeeklyTaskName @ Monday $WeeklyTime -> $NodeExe $WeeklyArgs"

if ($DryRun) {
  Write-Host "`n[DRY RUN] No Windows Scheduled Tasks were modified."
  exit 0
}

$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

$DailyAction = New-ScheduledTaskAction -Execute $NodeExe -Argument $DailyArgs -WorkingDirectory $RepoRoot
$DailyTrigger = New-ScheduledTaskTrigger -Daily -At $DailyTime
Register-ScheduledTask -TaskName $DailyTaskName -Action $DailyAction -Trigger $DailyTrigger -Settings $Settings -Force | Out-Null

$WeeklyAction = New-ScheduledTaskAction -Execute $NodeExe -Argument $WeeklyArgs -WorkingDirectory $RepoRoot
$WeeklyTrigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday -At $WeeklyTime
Register-ScheduledTask -TaskName $WeeklyTaskName -Action $WeeklyAction -Trigger $WeeklyTrigger -Settings $Settings -Force | Out-Null

Write-Host "`nRegistered both Windows Scheduled Tasks successfully."
Write-Host "Inspect reports in: $RepoRoot\search-ops\reports\"
