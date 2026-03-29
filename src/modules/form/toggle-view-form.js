const newScheduleButton = document.getElementById("new-schedule");
const newScheduleWindow = document.querySelector(".new-schedule");
const cancelIcon = document.querySelector(".cancel-icon");
const main = document.querySelector("main");

document.addEventListener("click", (event) => {
	// Fechar ao clicar fora apenas em telas maiores que 80em (1280px)
	if (
		window.innerWidth >= 1280 &&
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

cancelIcon.addEventListener("click", (event) => {
	event.preventDefault();
	toggleNewScheduleWindow();
});

export function toggleNewScheduleWindow() {
	const isHiddenNow = newScheduleWindow.classList.toggle("hidden");
	const isSmallScreen = window.innerWidth < 1280;

	if (isHiddenNow) {
		main.classList.remove("blur");
		if (isSmallScreen) {
			newScheduleButton.classList.remove("hidden");
		}
	} else {
		main.classList.add("blur");
		if (isSmallScreen) {
			newScheduleButton.classList.add("hidden");
		}
	}
}
