const newScheduleButton = document.getElementById("new-schedule");
const newScheduleWindow = document.querySelector(".new-schedule");
const main = document.querySelector("main");

document.addEventListener("click", (event) => {
    // Alternar a visibilidade do formulário de novo agendamento
	if (
		!newScheduleWindow.classList.contains("hidden") &&
		!event.target.closest(".new-schedule") &&
		event.target !== newScheduleButton
	) {
		toggleNewScheduleWindow();
	}
});

newScheduleButton.addEventListener("click", (event) => {
	event.preventDefault();

	toggleNewScheduleWindow();
});

export function toggleNewScheduleWindow() {
	const isHiddenNow = newScheduleWindow.classList.toggle("hidden");

	if (isHiddenNow) {
		main.classList.remove("blur");
	} else {
		main.classList.add("blur");
	}
}