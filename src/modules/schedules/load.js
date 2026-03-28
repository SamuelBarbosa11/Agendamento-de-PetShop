import dayjs from "dayjs";

import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { scheduleShow } from "./show.js";
import { updatePeriods } from "../form/update-periods.js";
import "./delete.js";

const selectedDate = document.getElementById("date");

document.addEventListener("DOMContentLoaded", () => {
	selectedDate.value = dayjs(new Date()).format("YYYY-MM-DD");
});

export async function schedulesDay() {
	const date = selectedDate.value;

	// Buscar na API os agendamentos
	const dailySchedules = await scheduleFetchByDay({ date });

	// Exibe os agendamentos
	scheduleShow({ dailySchedules });

	// Atualiza a visibilidade dos períodos que tem agendamento
	updatePeriods();
}