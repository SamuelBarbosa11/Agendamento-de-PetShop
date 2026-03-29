import dayjs from "dayjs";

import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { scheduleShow } from "./show.js";
import { updatePeriods } from "../form/update-periods.js";
import { updateAvailableHours } from "../form/available-hours.js";
import "./delete.js";

const selectedDate = document.getElementById("date");

document.addEventListener("DOMContentLoaded", () => {
	selectedDate.value = dayjs(new Date()).format("YYYY-MM-DD");
});

export async function schedulesDay() {
	const date = selectedDate.value;

	// Muda a data do formulário para o dia selecionado
	const newScheduleDate = document.getElementById("new-schedule-date");
	newScheduleDate.value = date;

	// Buscar na API os agendamentos
	const dailySchedules = await scheduleFetchByDay({ date });

	// Verifica horarios disponiveis do dia
	const availableHours = await updateAvailableHours();

	// Exibe os agendamentos
	scheduleShow({ dailySchedules });

	// Atualiza a visibilidade dos períodos que tem agendamento
	updatePeriods();
}