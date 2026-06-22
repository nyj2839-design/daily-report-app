const reportDateInput = document.querySelector("#reportDate");
const apiKeyInput = document.querySelector("#apiKeyInput");
const saveApiKeyButton = document.querySelector("#saveApiKeyButton");
const deleteApiKeyButton = document.querySelector("#deleteApiKeyButton");
const apiKeyStatus = document.querySelector("#apiKeyStatus");
const messengerInput = document.querySelector("#messengerInput");
const jiraInput = document.querySelector("#jiraInput");
const loadSampleButton = document.querySelector("#loadSampleButton");
const localSampleReportButton = document.querySelector("#localSampleReportButton");
const generateButton = document.querySelector("#generateButton");
const copyButton = document.querySelector("#copyButton");
const resetButton = document.querySelector("#resetButton");
const reportBodyOutput = document.querySelector("#reportBodyOutput");
const reportTitle = document.querySelector("#reportTitle");
const reportSummaryTable = document.querySelector("#reportSummaryTable");
const summaryPlaceholder = document.querySelector("#summaryPlaceholder");
const reportTimestamp = document.querySelector("#reportTimestamp");
const reportModeNotice = document.querySelector("#reportModeNotice");
const messageArea = document.querySelector("#messageArea");
const API_KEY_STORAGE_NAME = "securex_api_key";
const OPENAI_RESPONSES_API_URL = "https://api.openai.com/v1/responses";
const MODEL_NAME = "gpt-4o-mini";

// 실습 단계에서는 OpenAI API를 호출하지 않고 입력 데이터 기반의 보고서 초안을 생성합니다.
const SAMPLE_MESSENGER_TEXT = `# messenger_chat_sample.txt
# 용도: SecureX 기술지원팀 일일 업무보고서 생성 실습용 메신저 대화 샘플

============================================================
[SecureX 기술지원팀 메신저 대화 샘플]
일자: 2026-05-27
채널: #securex-support-daily
============================================================

09:05 박민준(기술지원)
어제 접수된 NAC 인증 실패 건을 확인했습니다. 고객사 A 본사 일부 사용자에게만 발생했고, CWP 화면에서 반복 표시된다고 합니다. 사용자 그룹 정책 변경 이력과 정책 매핑 부분을 확인하겠습니다.

09:12 이서연(보안분석)
EDR 위협 탐지 알림 건도 확인 필요합니다. 탐지 파일은 sample_tool.exe이고 ML 기반 탐지로 보입니다. 오탐 가능성이 있어 파일 해시와 반복 발생 여부를 확인하겠습니다.

09:20 김도윤(인프라)
지점 B의 Agent Offline 건은 방화벽 정책 변경 이후 발생한 것으로 보입니다. 현재 18대 정도 Agent 상태가 회색으로 표시됩니다. 네트워크 구간 차단 여부를 우선 확인하고 있습니다.

11:30 정하린(고객대응)
SSL 인증서 경고 문의가 들어왔습니다. 관리 콘솔 접속 시 Chrome과 Edge에서 모두 인증서 신뢰 경고가 보인다고 합니다. 최근 인증서 교체 작업 여부를 고객에게 확인 요청했습니다.

15:45 박민준(기술지원)
NAC 인증 실패 건은 사용자 그룹 매핑 오류 가능성이 높습니다. 오늘 중 정책 그룹 조건 수정안을 정리하고, 내일 오전 고객과 함께 적용 여부를 확인할 예정입니다.

16:45 김도윤(인프라)
Agent Offline 건은 방화벽 정책 반영 후 12대가 정상으로 돌아왔고 6대는 아직 Offline입니다. 잔여 단말은 Agent 서비스 상태와 로컬 방화벽 설정을 추가 확인해야 합니다.

17:20 정하린(고객대응)
오늘 고객 회신 필요 항목을 정리했습니다.
1. NAC 인증 실패: 추가 분석 중, 그룹 매핑 확인 예정
2. Agent Offline: 방화벽 정책 일부 수정 완료, 잔여 단말 확인 중
3. EDR 탐지: 단일 단말 탐지, 반복 여부 모니터링 중
4. SSL 인증서 경고: 인증서 교체 여부 확인 대기`;

const SAMPLE_JIRA_CSV = `ticket_id,task_type,title,owner,status,priority,due_date,customer,related_system,progress,issue_summary,next_action
SX-101,Incident,NAC 인증 실패 원인 분석,박민준,진행 중,High,2026-05-28,고객사 A,SecureX NAC,70%,사용자 그룹 매핑 오류 가능성 확인,정책 그룹 조건 재검토 후 고객과 적용 여부 확인
SX-102,Incident,지점 B Agent Offline 확인,김도윤,진행 중,High,2026-05-28,고객사 B,SecureX NAC Agent,80%,방화벽 정책 수정 후 일부 단말만 정상화,잔여 6대 Agent 서비스 및 로컬 방화벽 확인
SX-103,Security Review,EDR ML 탐지 이벤트 분석,이서연,모니터링,Medium,2026-05-29,고객사 C,SecureX EDR,60%,"단일 단말 ML 탐지, 오탐 가능성 존재",파일 해시와 반복 탐지 여부 모니터링
SX-104,Support,SSL 인증서 경고 문의 대응,정하린,대기,Medium,2026-05-28,고객사 D,SecureX Console,30%,인증서 교체 여부 확인 필요,고객 회신 수신 후 인증서 만료일 및 체인 확인
SX-105,Change,정책 미적용 단말 점검,박민준,진행 중,Medium,2026-05-29,고객사 A,SecureX Policy,50%,정책 저장 후 일부 단말에 반영 안 됨,변경정책적용 여부와 Agent 상태 비교
SX-106,Documentation,고객 회신용 1차 답변 정리,정하린,완료,Low,2026-05-27,공통,Customer Support,100%,고객별 진행 상황 정리 완료,내일 오전 업데이트 사항 반영
SX-107,Monitoring,EDR 탐지 반복 여부 모니터링,이서연,진행 중,Low,2026-05-28,고객사 C,SecureX EDR,40%,"추가 탐지 없음, 추적 필요",내일 오전 이벤트 재확인
SX-108,Infrastructure,방화벽 정책 변경 영향 확인,김도윤,완료,High,2026-05-27,고객사 B,Network,100%,Agent KeepAlive 관련 통신 일부 차단 확인,수정 후 잔여 단말 상태 모니터링
SX-109,Internal,일일 업무보고서 작성,정하린,진행 중,Low,2026-05-27,내부,Reporting,60%,각 담당자 진행상황 취합 중,메신저 대화와 티켓 상태 기반 보고서 초안 작성
SX-110,Follow-up,NAC 인증 실패 고객 미팅 준비,박민준,예정,Medium,2026-05-28,고객사 A,SecureX NAC,10%,내일 오전 고객과 정책 적용 결과 확인 예정,확인 항목 및 예상 질문 정리`;

function setToday() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  reportDateInput.value = `${yyyy}-${mm}-${dd}`;
}

function showMessage(message, type = "notice") {
  messageArea.textContent = message;
  messageArea.style.color = type === "error" ? "#ff9f9f" : "#f4c95d";
}

function getSavedApiKey() {
  return localStorage.getItem(API_KEY_STORAGE_NAME) || "";
}

function updateApiKeyStatus() {
  const hasApiKey = Boolean(getSavedApiKey());
  apiKeyStatus.textContent = hasApiKey ? "API Key 설정됨" : "API Key 미설정";
  apiKeyStatus.classList.toggle("is-set", hasApiKey);
}

function saveApiKey() {
  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    showMessage("저장할 API Key를 입력해 주세요.", "error");
    return;
  }

  localStorage.setItem(API_KEY_STORAGE_NAME, apiKey);
  apiKeyInput.value = "";
  updateApiKeyStatus();
  showMessage("API Key를 저장했습니다. 원문은 화면에 표시하지 않습니다.");
}

function deleteApiKey() {
  localStorage.removeItem(API_KEY_STORAGE_NAME);
  apiKeyInput.value = "";
  updateApiKeyStatus();
  showMessage("API Key를 삭제했습니다.");
}

async function loadTextFile(fileName) {
  const response = await fetch(fileName);

  if (!response.ok) {
    throw new Error(`${fileName} 파일을 불러오지 못했습니다.`);
  }

  return response.text();
}

async function loadSampleData() {
  try {
    const [messengerText, jiraText] = await Promise.all([
      loadTextFile("messenger_chat_sample.txt"),
      loadTextFile("jira_task_sample.csv"),
    ]);

    messengerInput.value = messengerText.trim();
    jiraInput.value = jiraText.trim();
    showMessage("샘플 데이터를 불러왔습니다.");
  } catch (error) {
    messengerInput.value = SAMPLE_MESSENGER_TEXT;
    jiraInput.value = SAMPLE_JIRA_CSV;
    showMessage("브라우저 보안 정책으로 파일을 직접 읽지 못해 내장 샘플 데이터를 불러왔습니다.");
  }
}

function clearSummaryTable() {
  reportSummaryTable.innerHTML = "";
  summaryPlaceholder.style.display = "block";
}

function formatTableCell(text, className = "") {
  const cell = document.createElement("td");
  cell.textContent = text;
  if (className) {
    cell.classList.add(className);
  }
  return cell;
}

function renderSummaryTable(rows) {
  reportSummaryTable.innerHTML = "";
  summaryPlaceholder.style.display = "none";

  const headerRow = document.createElement("tr");
  ["구분", "주요 내용", "담당자", "상태", "우선순위", "다음 조치"].forEach((headerText) => {
    const th = document.createElement("th");
    th.textContent = headerText;
    headerRow.appendChild(th);
  });
  reportSummaryTable.appendChild(headerRow);

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.appendChild(formatTableCell(row.category));
    tr.appendChild(formatTableCell(row.summary));
    tr.appendChild(formatTableCell(row.owner));
    tr.appendChild(formatTableCell(row.status));
    tr.appendChild(formatTableCell(row.priority, row.priority === "High" ? "high-priority-cell" : ""));
    tr.appendChild(formatTableCell(row.nextAction));
    reportSummaryTable.appendChild(tr);
  });
}

function normalizeStatus(status) {
  if (!status) return "추가 확인 필요";

  const normalized = status.trim().toLowerCase();
  if (["완료", "done", "complete", "closed"].some((value) => normalized.includes(value))) {
    return "완료";
  }
  if (["진행 중", "in progress", "progress"].some((value) => normalized.includes(value))) {
    return "진행 중";
  }
  if (["대기", "pending", "waiting"].some((value) => normalized.includes(value))) {
    return "대기";
  }
  if (["모니터링", "monitoring"].some((value) => normalized.includes(value))) {
    return "모니터링";
  }
  if (["예정", "scheduled", "planned"].some((value) => normalized.includes(value))) {
    return "예정";
  }

  return "추가 확인 필요";
}

function normalizePriority(priority) {
  if (!priority) return "추가 확인 필요";

  const normalized = priority.trim().toLowerCase();
  if (["high", "h"].some((value) => normalized === value)) return "High";
  if (["medium", "med", "m"].some((value) => normalized === value)) return "Medium";
  if (["low", "l"].some((value) => normalized === value)) return "Low";
  if (["high", "medium", "low"].some((value) => normalized.includes(value))) {
    return normalized.includes("high") ? "High" : normalized.includes("medium") ? "Medium" : "Low";
  }

  return "추가 확인 필요";
}

function buildSummaryRows(reportDate, messengerText, jiraText) {
  const tasks = parseJiraCsv(jiraText);
  const summaryRows = [];

  const completedTasks = tasks.filter((task) => normalizeStatus(task.status) === "완료" || task.progress === "100%");
  const progressTasks = tasks.filter((task) => ["진행 중", "모니터링", "예정"].includes(normalizeStatus(task.status)) && normalizeStatus(task.status) !== "완료");
  const waitingTasks = tasks.filter((task) => normalizeStatus(task.status) === "대기" || /대기|오류|차단|이슈|미적용|확인/.test(`${task.status} ${task.issue_summary} ${task.next_action}`));
  const tomorrowTasks = tasks.filter((task) => {
    const nextAction = task.next_action || "";
    const nextDateText = getNextDateText(reportDate);
    return nextAction.includes("내일") || (nextDateText && task.due_date === nextDateText);
  });
  const supportTasks = tasks.filter((task) => {
    const actionText = `${task.status} ${task.next_action}`;
    return task.status !== "완료" && /고객|회신|확인|요청|미팅|적용/.test(actionText);
  });

  const messengerHighlights = extractMessengerMemo(messengerText);

  if (completedTasks.length > 0) {
    summaryRows.push({
      category: "완료 업무",
      summary: completedTasks.map((task) => `${task.title} (${task.customer})`).join("; "),
      owner: [...new Set(completedTasks.map((task) => task.owner))].join(", ") || "추가 확인 필요",
      status: "완료",
      priority: normalizePriority(completedTasks[0]?.priority),
      nextAction: completedTasks.map((task) => task.next_action || "추가 확인 필요").join("; "),
    });
  }

  if (progressTasks.length > 0) {
    summaryRows.push({
      category: "진행 중 업무",
      summary: progressTasks.map((task) => `${task.title} (${task.customer})`).join("; "),
      owner: [...new Set(progressTasks.map((task) => task.owner))].join(", ") || "추가 확인 필요",
      status: "진행 중",
      priority: normalizePriority(progressTasks[0]?.priority),
      nextAction: progressTasks.map((task) => task.next_action || "추가 확인 필요").join("; "),
    });
  }

  if (waitingTasks.length > 0) {
    summaryRows.push({
      category: "지연/이슈 업무",
      summary: waitingTasks.map((task) => `${task.title} (${task.issue_summary || "이슈 요약 없음"})`).join("; "),
      owner: [...new Set(waitingTasks.map((task) => task.owner))].join(", ") || "추가 확인 필요",
      status: "대기",
      priority: normalizePriority(waitingTasks[0]?.priority),
      nextAction: waitingTasks.map((task) => task.next_action || "추가 확인 필요").join("; "),
    });
  }

  if (tomorrowTasks.length > 0) {
    summaryRows.push({
      category: "내일 예정 업무",
      summary: tomorrowTasks.map((task) => `${task.title} (${task.customer})`).join("; "),
      owner: [...new Set(tomorrowTasks.map((task) => task.owner))].join(", ") || "추가 확인 필요",
      status: "예정",
      priority: normalizePriority(tomorrowTasks[0]?.priority),
      nextAction: tomorrowTasks.map((task) => task.next_action || "추가 확인 필요").join("; "),
    });
  }

  if (supportTasks.length > 0) {
    summaryRows.push({
      category: "지원 필요 업무",
      summary: supportTasks.map((task) => `${task.title} (${task.customer})`).join("; "),
      owner: [...new Set(supportTasks.map((task) => task.owner))].join(", ") || "추가 확인 필요",
      status: "대기",
      priority: normalizePriority(supportTasks[0]?.priority),
      nextAction: supportTasks.map((task) => task.next_action || "추가 확인 필요").join("; "),
    });
  }

  const messengerSummary = messengerHighlights.length > 0 ? messengerHighlights.join("; ").replace(/^- /g, "") : "추가 확인 필요";
  if (summaryRows.length === 0) {
    summaryRows.push({
      category: "업무 요약",
      summary: messengerSummary,
      owner: "추가 확인 필요",
      status: "추가 확인 필요",
      priority: "추가 확인 필요",
      nextAction: "추가 확인 필요",
    });
  }

  return summaryRows;
}

function buildDownloadText(reportDate, summaryRows, bodyText) {
  const titleDate = reportDate || "작성일 미입력";
  const lines = [];
  lines.push(`SecureX 일일 업무보고서 (${titleDate})`);
  lines.push("==============================");
  lines.push("\n[업무 현황 요약표]");
  lines.push("구분 | 주요 내용 | 담당자 | 상태 | 우선순위 | 다음 조치");
  lines.push("-----|----------|--------|------|----------|-----------");
  summaryRows.forEach((row) => {
    lines.push(`${row.category} | ${row.summary} | ${row.owner} | ${row.status} | ${row.priority} | ${row.nextAction}`);
  });
  lines.push("\n[일일 업무보고서 본문]");
  lines.push(bodyText);
  return lines.join("\n");
}

function getDownloadFileName(reportDate) {
  const dateText = reportDate || new Date().toISOString().slice(0, 10);
  return `securex_daily_report_${dateText}.txt`;
}

function parseCsvLine(line) {
  const values = [];
  let current = "";
  let insideQuote = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (char === "\"" && nextChar === "\"") {
      current += "\"";
      index += 1;
    } else if (char === "\"") {
      insideQuote = !insideQuote;
    } else if (char === "," && !insideQuote) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current);
  return values.map((value) => value.trim());
}

function parseJiraCsv(csvText) {
  const lines = csvText
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return headers.reduce((task, header, index) => {
      task[header] = values[index] || "";
      return task;
    }, {});
  });
}

function countMessengerLines(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^\d{2}:\d{2}/.test(line)).length;
}

function groupTasksByStatus(tasks) {
  return tasks.reduce((groups, task) => {
    const status = task.status || "상태 미지정";
    groups[status] = groups[status] || [];
    groups[status].push(task);
    return groups;
  }, {});
}

function makeTaskLine(task) {
  return `- [${task.ticket_id}] ${task.title} / 담당: ${task.owner} / 상태: ${task.status} / 우선순위: ${task.priority} / 진행률: ${task.progress}`;
}

function makeNextActionLine(task) {
  return `- [${task.ticket_id}] ${task.next_action || "후속 조치 미입력"}`;
}

function getNextDateText(dateText) {
  if (!dateText) {
    return "";
  }

  const date = new Date(`${dateText}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  date.setDate(date.getDate() + 1);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatTaskSummary(task) {
  return `- [${task.ticket_id}] ${task.title} (${task.owner}, ${task.customer}, ${task.priority}, ${task.progress})`;
}

function formatIssueSummary(task) {
  return `- [${task.ticket_id}] ${task.title}: ${task.issue_summary || "이슈 요약 미입력"} / 다음 조치: ${task.next_action || "확인 필요"}`;
}

function makeSection(title, lines, emptyMessage) {
  return [`[${title}]`, lines.length > 0 ? lines.join("\n") : `- ${emptyMessage}`].join("\n");
}

function extractMessengerMemo(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return lines
    .filter((line) => /확인|예정|대기|모니터링|필요|이슈|오류|경고|Offline|탐지/.test(line))
    .slice(-5)
    .map((line) => `- ${line}`);
}

function generateLocalSampleReport() {
  const reportDate = reportDateInput.value || "작성일 미입력";
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();

  if (!messengerText || !jiraText) {
    showMessage("로컬 샘플 보고서를 만들려면 메신저 대화와 JIRA 업무 데이터를 먼저 입력해 주세요.", "error");
    return;
  }

  const tasks = parseJiraCsv(jiraText);

  if (tasks.length === 0) {
    showMessage("JIRA CSV 데이터를 해석할 수 없어 로컬 샘플 보고서를 만들 수 없습니다.", "error");
    return;
  }

  const nextDateText = getNextDateText(reportDate);
  const completedTasks = tasks.filter((task) => task.status === "완료" || task.progress === "100%");
  const inProgressTasks = tasks.filter((task) => ["진행 중", "모니터링", "예정"].includes(task.status));
  const waitingOrIssueTasks = tasks.filter((task) => {
    const issueText = `${task.status} ${task.issue_summary} ${task.next_action}`;
    return task.status === "대기" || /오류|차단|오탐|경고|Offline|미적용|필요|확인/.test(issueText);
  });
  const highPriorityTasks = tasks.filter((task) => task.priority === "High");
  const tomorrowTasks = tasks.filter((task) => {
    const nextAction = task.next_action || "";
    return nextAction.includes("내일") || (nextDateText && task.due_date === nextDateText);
  });
  const supportNeededTasks = tasks.filter((task) => {
    const actionText = `${task.status} ${task.next_action}`;
    return task.status !== "완료" && /고객|회신|확인|요청|미팅|적용/.test(actionText);
  });
  const messengerMemo = extractMessengerMemo(messengerText);

  const summaryRows = buildSummaryRows(reportDate, messengerText, jiraText);
  const summaryLines = [
    `- 작성일: ${reportDate}`,
    `- 전체 JIRA 업무: ${tasks.length}건`,
    `- 완료 업무: ${completedTasks.length}건`,
    `- 진행 중/모니터링/예정 업무: ${inProgressTasks.length}건`,
    `- 대기 또는 이슈 업무: ${waitingOrIssueTasks.length}건`,
    `- High 우선순위 업무: ${highPriorityTasks.length}건`,
    `- 내일 확인 대상 업무: ${tomorrowTasks.length}건`,
  ];

  const report = [
    makeSection("일일 업무 요약", summaryLines, "요약할 업무가 없습니다."),
    "",
    makeSection("주요 완료 업무", completedTasks.map(formatTaskSummary), "완료 처리된 업무가 없습니다."),
    "",
    makeSection("진행 중 업무", inProgressTasks.map(formatTaskSummary), "진행 중인 업무가 없습니다."),
    "",
    makeSection("지연/이슈 사항", waitingOrIssueTasks.map(formatIssueSummary), "별도 지연 또는 이슈 사항이 없습니다."),
    "",
    makeSection("내일 예정 업무", tomorrowTasks.map(makeNextActionLine), "내일 확인 예정 업무가 없습니다."),
    "",
    makeSection("지원 필요 사항", supportNeededTasks.map(makeNextActionLine), "현재 추가 지원 요청 사항이 없습니다."),
    "",
    makeSection(
      "내부 공유 메모",
      [
        ...messengerMemo,
        ...highPriorityTasks.map((task) => `- High 우선순위 공유: [${task.ticket_id}] ${task.title} / ${task.next_action || "후속 조치 확인 필요"}`),
      ],
      "내부 공유 메모가 없습니다.",
    ),
  ].join("\n");

  reportModeNotice.textContent = "보고서 생성 방식: 로컬 샘플 생성 | API Key 없이 실행 가능한 임시 보고서입니다.";
  renderSummaryTable(summaryRows);
  reportTitle.textContent = `업무보고서 (${reportDate})`;
  reportBodyOutput.textContent = report;
  reportTimestamp.textContent = `생성 시각: ${new Date().toLocaleString("ko-KR", { hour12: false })}`;
  currentDownloadContent = buildDownloadText(reportDate, summaryRows, report);
  currentDownloadFileName = getDownloadFileName(reportDate);
  showMessage("OpenAI API 호출 없이 로컬 샘플 보고서를 생성했습니다.");
}

function buildAiReportPrompt(reportDate, messengerText, jiraText) {
  return [
    "너는 SecureX 기술지원팀의 일일 업무보고서를 작성하는 보안 기술지원 매니저입니다.",
    "아래 메신저 대화와 JIRA CSV 데이터를 바탕으로 한국어 업무보고서를 작성하세요.",
    "보고서 문체는 팀장에게 공유할 수 있는 업무보고서 톤으로 작성하십시오.",
    "사실관계가 입력 데이터에 없는 내용은 추측하지 마시고 '추가 확인 필요'로 표시하세요.",
    "고객명, 계정, IP, 내부 URL, API Key와 같은 민감 정보는 그대로 노출하지 말고 '마스킹 필요'로 표시하세요.",
    "불필요한 설명 없이 아래 섹션 제목을 그대로 사용하세요.",
    "",
    "[일일 업무 요약]",
    "[주요 완료 업무]",
    "[진행 중 업무]",
    "[지연/이슈 사항]",
    "[내일 예정 업무]",
    "[지원 필요 사항]",
    "[내부 공유 메모]",
    "",
    `작성일: ${reportDate}`,
    "",
    "[메신저 대화]",
    messengerText,
    "",
    "[JIRA 업무 데이터]",
    jiraText,
  ].join("\n");
}

function extractResponseText(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  return (data.output || [])
    .flatMap((item) => item.content || [])
    .filter((content) => content.type === "output_text" && content.text)
    .map((content) => content.text)
    .join("\n")
    .trim();
}

async function generateAiReport() {
  const apiKey = getSavedApiKey();

  if (!apiKey) {
    showMessage("API Key가 설정되지 않았습니다. 먼저 API Key를 입력해 주세요.", "error");
    return;
  }

  const reportDate = reportDateInput.value || "작성일 미입력";
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();

  if (!messengerText || !jiraText) {
    showMessage("메신저 대화 내용과 JIRA 업무 데이터를 모두 입력해 주세요.", "error");
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "AI 보고서 생성 중";
  reportModeNotice.textContent = "보고서 생성 방식: AI 보고서 생성";
  showMessage("AI 보고서를 생성 중입니다...");

  try {
    const response = await fetch(OPENAI_RESPONSES_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        input: buildAiReportPrompt(reportDate, messengerText, jiraText),
        temperature: 0.2,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const status = response.status;
      let errorMessage;

      if (status === 401) {
        errorMessage = "API Key가 유효하지 않습니다.";
      } else if (status === 429) {
        errorMessage = "API 호출 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.";
      } else if (status >= 500 && status < 600) {
        errorMessage = "OpenAI 서버 오류입니다. 잠시 후 다시 시도해 주세요.";
      } else {
        errorMessage = "보고서 생성 중 문제가 발생했습니다. 입력값과 API Key를 확인해 주세요.";
      }

      throw new Error(errorMessage);
    }

    const reportText = extractResponseText(data);

    if (!reportText) {
      throw new Error("AI 보고서 결과를 읽을 수 없습니다.");
    }

    const summaryRows = buildSummaryRows(reportDate, messengerText, jiraText);
    renderSummaryTable(summaryRows);
    reportTitle.textContent = `업무보고서 (${reportDate})`;
    reportBodyOutput.textContent = reportText;
    reportTimestamp.textContent = `생성 시각: ${new Date().toLocaleString("ko-KR", { hour12: false })}`;
    showMessage("AI 보고서를 생성했습니다.");
    currentDownloadContent = buildDownloadText(reportDate, summaryRows, reportText);
    currentDownloadFileName = getDownloadFileName(reportDate);
  } catch (error) {
    reportModeNotice.textContent = "보고서 생성 방식: AI 보고서 생성 실패";
    showMessage(error.message, "error");
    clearSummaryTable();
    reportBodyOutput.textContent = "보고서 생성을 다시 시도해 주세요.";
    reportTimestamp.textContent = "";
    currentDownloadContent = "";
    currentDownloadFileName = "";
  } finally {
    generateButton.disabled = false;
    generateButton.textContent = "AI 보고서 생성";
  }
}

let currentDownloadContent = "";
let currentDownloadFileName = "";

async function copyReport() {
  const bodyText = reportBodyOutput.textContent.trim();

  if (!bodyText || bodyText.startsWith("로컬 샘플 보고서 생성") || bodyText.startsWith("보고서를 생성을")) {
    showMessage("복사할 보고서가 없습니다.", "error");
    return;
  }

  const downloadText = currentDownloadContent || buildDownloadText(reportDateInput.value || "작성일 미입력", buildSummaryRows(reportDateInput.value || "작성일 미입력", messengerInput.value.trim(), jiraInput.value.trim()), bodyText);

  try {
    await navigator.clipboard.writeText(downloadText);
    showMessage("요약표와 보고서 본문을 함께 복사했습니다.");
  } catch (error) {
    showMessage("브라우저 권한 문제로 복사하지 못했습니다. 보고서를 직접 선택해 복사해 주세요.", "error");
  }
}

function downloadReport() {
  if (!currentDownloadContent) {
    showMessage("다운로드할 보고서가 없습니다.", "error");
    return;
  }

  const blob = new Blob([currentDownloadContent], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = currentDownloadFileName || getDownloadFileName(reportDateInput.value);
  link.click();
  URL.revokeObjectURL(link.href);
  showMessage("보고서를 TXT 파일로 다운로드했습니다.");
}

function resetForm() {
  setToday();
  messengerInput.value = "";
  jiraInput.value = "";
  reportModeNotice.textContent = "보고서 생성 방식: 대기";
  reportBodyOutput.textContent = "로컬 샘플 보고서 생성 또는 AI 보고서 생성 버튼을 누르면 이 영역에 업무보고서 초안이 표시됩니다.";
  reportTitle.textContent = "보고서 출력 영역";
  reportTimestamp.textContent = "";
  clearSummaryTable();
  showMessage("입력값을 초기화했습니다.");
  currentDownloadContent = "";
  currentDownloadFileName = "";
}

setToday();
updateApiKeyStatus();

saveApiKeyButton.addEventListener("click", saveApiKey);
deleteApiKeyButton.addEventListener("click", deleteApiKey);
loadSampleButton.addEventListener("click", loadSampleData);
localSampleReportButton.addEventListener("click", generateLocalSampleReport);
generateButton.addEventListener("click", generateAiReport);
copyButton.addEventListener("click", copyReport);
resetButton.addEventListener("click", resetForm);
const downloadButton = document.querySelector("#downloadButton");
downloadButton.addEventListener("click", downloadReport);
