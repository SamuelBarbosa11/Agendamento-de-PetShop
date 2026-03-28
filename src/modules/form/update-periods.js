export function updatePeriods() {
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