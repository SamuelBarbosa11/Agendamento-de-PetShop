import dayjs from "dayjs";
import { availableTimes } from "../../utils/available-times.js";
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";

const dateInput = document.getElementById("new-schedule-date");
const timeSelect = document.getElementById("time");

export async function updateAvailableHours() {
	if (!dateInput || !timeSelect) return;

	const selectedDate = dateInput.value;
	if (!selectedDate) return;

	const dailySchedules = await scheduleFetchByDay({ date: selectedDate });
	const booked = new Set(
		dailySchedules?.map((schedule) =>
			dayjs(schedule.when).format("HH:mm")
		) || []
	);

	const optionElements = availableTimes.map((time) => {
		const isBooked = booked.has(time);
		const option = document.createElement("option");
		option.value = time;
		option.textContent = isBooked ? `${time} (ocupado)` : time;
		if (isBooked) option.disabled = true;
		return option;
	});

	timeSelect.innerHTML = "";
	optionElements.forEach((opt) => timeSelect.appendChild(opt));

	const firstAvailable = optionElements.find((opt) => !opt.disabled);
	if (firstAvailable) timeSelect.value = firstAvailable.value;
}

if (dateInput) {
	dateInput.addEventListener("change", () => {
		updateAvailableHours();
	});
}