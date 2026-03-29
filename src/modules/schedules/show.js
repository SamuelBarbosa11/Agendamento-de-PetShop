import dayjs from "dayjs";

// Selecionando as sessões de turno
const periodMorning = document.getElementById("period-morning");
const periodAfternoon = document.getElementById("period-afternoon");
const periodNight = document.getElementById("period-night");

export function scheduleShow({ dailySchedules }) {
	try {
		// Limpa as listas
		periodMorning.innerHTML = "";
		periodAfternoon.innerHTML = "";
		periodNight.innerHTML = "";

		// Renderizar os agendamentos por período
		dailySchedules.forEach((schedule) => {
			// Criando a estrutura do elemento
			const scheduleElement = document.createElement("li");
			scheduleElement.classList.add("schedule");

			const time = document.createElement("h2");
			time.classList.add("time");
			time.textContent = dayjs(schedule.when).format("HH:mm");

			const names = document.createElement("p");
			names.classList.add("names");
			names.textContent = schedule.tutorName;

			const petName = document.createElement("strong");
			petName.classList.add("pet-name");
			petName.textContent = `${schedule.petName} / `;

			names.prepend(petName);

			const category = document.createElement("div");
			category.classList.add("category");

			const categorySize = window.innerWidth < 1280 ? 20 : 50;

			const descriptionText =
				schedule.description.length > categorySize
					? schedule.description.slice(0, categorySize) + "..."
					: schedule.description;
			category.textContent = descriptionText;

			const cancelButton = document.createElement("button");
			cancelButton.classList.add("delete-schedule");
			cancelButton.textContent = "Remover Agendamento";

			// Adiciona id no elemento
			scheduleElement.dataset.id = schedule.id;

			// Adiciona as informações do agendamento ao elemento
			scheduleElement.append(time, names, category, cancelButton);

			// Obtem somente a hora
			const hour = dayjs(schedule.when).hour();

			// Renderizar o agendamento na sessão de turno
			if (hour <= 12) {
				periodMorning.appendChild(scheduleElement);
			} else if (hour > 12 && hour <= 18) {
				periodAfternoon.appendChild(scheduleElement);
			} else {
				periodNight.appendChild(scheduleElement);
			}
		});
	} catch (error) {
		alert("Não foi possível exibir os agendamentos");
		console.log(error);
	}
}
