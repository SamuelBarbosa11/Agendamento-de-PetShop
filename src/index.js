const newScheduleButton = document.getElementById("new-schedule");
const newSchedule = document.querySelector(".new-schedule");
const main = document.querySelector("main");

document.addEventListener("DOMContentLoaded", () => {
    updatePeriods();
});

document.addEventListener("click", (event) => {
    // Alternar a visibilidade do formulário de novo agendamento
	if (
		!newSchedule.classList.contains("hidden") &&
		!event.target.closest(".new-schedule") &&
		event.target !== newScheduleButton
	) {
		toggleNewSchedule();
	}

    // Verificar se o clique foi em um botão de deletar
    if (event.target.classList.contains("delete-schedule")) {
        const scheduleElement = event.target.closest(".schedule");
        deleteSchedule(scheduleElement);
    }
});

newScheduleButton.addEventListener("click", (event) => {
	event.preventDefault();

	toggleNewSchedule();
});

function toggleNewSchedule() {
	const isHiddenNow = newSchedule.classList.toggle("hidden");

	if (isHiddenNow) {
		main.classList.remove("blur");
	} else {
		main.classList.add("blur");
	}
}

function updatePeriods() {
	const periods = document.querySelectorAll(".periods .period");

	periods.forEach((period) => {
		const schedules = period.querySelectorAll(".schedule");
		const qtdSchedules = schedules.length;

		// Primeiro, remover border-bottom de todas as schedules
		schedules.forEach((schedule) => {
			schedule.classList.remove("border-bottom");
		});

		if (qtdSchedules == 0) {
			period.classList.add("hidden");
		} else {
			period.classList.remove("hidden");
		}

		if (qtdSchedules > 1) {
			// Adicionar border-bottom a todas exceto a última
			for (let i = 0; i < qtdSchedules - 1; i++) {
				schedules[i].classList.add("border-bottom");
			}
		}
	});
}

function deleteSchedule(scheduleElement) {
    scheduleElement.remove();
    updatePeriods();
}