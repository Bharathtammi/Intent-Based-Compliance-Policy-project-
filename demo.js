"use strict";

// Illustrative global-command checks only. This is not the full IOS parser or CIS.
const SAMPLE = "hostname demo-router\nip ssh version 2\ncdp run\n";
function evaluateConfig(config) {
  // Ignore indented subsystem commands and comments to avoid treating them as global.
  const lines = String(config).split(/\r?\n/).filter(line => !/^\s/.test(line))
    .map(line => line.trim().toLowerCase().replace(/\s+/g, " "))
    .filter(line => line && !line.startsWith("!"));
  function required(title, command, conflicting) {
    const present = lines.includes(command);
    const conflict = lines.includes(conflicting);
    return {title, status: present && conflict ? "REVIEW" : present ? "PASS" : "FAIL",
      evidence: present && conflict ? "Conflicting commands appear; review the source configuration."
        : present ? command : "Required global command is missing: " + command};
  }
  return [
    required("SSH version 2", "ip ssh version 2", "ip ssh version 1"),
    required("Disable CDP globally", "no cdp run", "cdp run"),
    {title: "Operational approval process", status: "REVIEW",
      evidence: "A configuration alone cannot establish organizational approval."}
  ];
}
if (typeof module !== "undefined" && module.exports) module.exports = {evaluateConfig, SAMPLE};

if (typeof document !== "undefined") {
  const input = document.querySelector("#config");
  const results = document.querySelector("#results");
  const summary = document.querySelector("#summary");
  const message = document.querySelector("#message");
  const download = document.querySelector("#download");
  let current = null;

  function render() {
    if (!input.value.trim()) {
      message.textContent = "Enter or load a configuration first.";
      results.replaceChildren(); summary.textContent = "No results"; current = null; download.disabled = true; return;
    }
    current = evaluateConfig(input.value);
    message.textContent = "Illustrative local checks complete.";
    const counts = Object.fromEntries(["PASS","FAIL","REVIEW"].map(s => [s,current.filter(r=>r.status===s).length]));
    summary.textContent = counts.PASS+" passed · "+counts.FAIL+" failed · "+counts.REVIEW+" need review";
    results.replaceChildren(...current.map(r => {
      const row = document.createElement("tr");
      for (const [key, value] of Object.entries(r)) {
        const cell = document.createElement("td");
        cell.textContent = value;
        if (key === "status") cell.className = "status " + value.toLowerCase();
        row.append(cell);
      }
      return row;
    }));
    download.disabled = false;
  }
  document.querySelector("#sample").addEventListener("click", () => {input.value = SAMPLE; render();});
  document.querySelector("#run").addEventListener("click", render);
  input.addEventListener("input", () => {current=null;download.disabled=true;results.replaceChildren();summary.textContent="Configuration changed — run checks";message.textContent="";});
  document.querySelector("#file").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1_000_000) {message.textContent="Choose a text file smaller than 1 MB.";return;}
    try {input.value = await file.text();render();} catch {message.textContent="Unable to read that file.";}
  });
  download.addEventListener("click", () => {
    if (!current) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify({scope:"Illustrative offline checks, not certification",results:current},null,2)],{type:"application/json"}));
    const a = document.createElement("a");a.href=url;a.download="intent-demo-report.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  input.value=SAMPLE;
  render();
}
