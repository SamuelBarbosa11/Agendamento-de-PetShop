import { schedulesDay } from "../schedules/load";

// Seleciona o input de data
const selectedDate = document.getElementById("date");

// Recarrega a lista de horários quando o input de data mudar
selectedDate.onchange = () => schedulesDay();

// Muda a data do formulário para a data selecionada
const newScheduleDate = document.getElementById("new-schedule-date");