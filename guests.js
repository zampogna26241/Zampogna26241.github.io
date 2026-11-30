const events = Array.from(document.querySelectorAll(".guest-event[data-ends-at]"));
const emptySchedule = document.querySelector(".guest-event-empty");

function updateSchedule() {
  const now = Date.now();
  for (const event of events) {
    event.hidden = Date.parse(event.dataset.endsAt) <= now;
  }
  emptySchedule.hidden = events.some(event => !event.hidden);
}

updateSchedule();
window.addEventListener("pageshow", updateSchedule);

const proposal = document.querySelector("#proposal");

proposal.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(proposal);
  const link = fields.get("link");
  const lines = [
    `Name or group: ${fields.get("name")}`,
    `Contact email: ${fields.get("email")}`,
    `Proposal type: ${fields.get("type")}`,
    "",
    fields.get("details"),
  ];
  if (link) lines.push("", `Event or materials link: ${link}`);
  const subject = encodeURIComponent("Zampogna activity or event proposal");
  const body = encodeURIComponent(lines.join("\r\n"));
  window.location.href = `mailto:zampogna26241@gmail.com?subject=${subject}&body=${body}`;
});
