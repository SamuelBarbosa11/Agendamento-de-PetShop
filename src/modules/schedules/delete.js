import { schedulesDay } from "./load.js";
import { deleteSchedule } from "../../services/schedule-delete.js";

const periodsContainer = document.querySelector(".periods");

// Delegar evento de clique para remover agendamento (1 listener, sem duplicado)
periodsContainer?.addEventListener("click", async (event) => {
if (!event.target.classList.contains("delete-schedule")) return;

const item = event.target.closest("li.schedule");
const id = item?.dataset?.id;

if (!id) return;

const isConfirm = confirm("Tem certeza que deseja cancelar esse agendamento?");
if (!isConfirm) return;

await deleteSchedule({ id });
await schedulesDay();
});
