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

			const names = document.createElement("p");
            names.classList.add("names");
            const petName = document.createElement("strong");
            petName.classList.add("pet-name");

            names.appendChild(petName);

            const category = document.createElement("div");
            category.classList.add("category");

			const cancelButton = document.createElement("button");
			cancelButton.classList.add("delete-schedule");

			// Adicionar o id do agendamento
			scheduleElement.setAttribute("data-id", schedule.id);
			// Adicionando o conteúdo das informações do agendamento
			time.textContent = dayjs(schedule.when).format("HH:mm");
			names.textContent = schedule.tutorName;
			petName.textContent = schedule.petName;
			category.textContent = schedule.category;
			cancelButton.textContent = "Remover Agendamento";

			// Adiciona os dados no elemento
			scheduleElement.dataset.id = schedule.id;

			// Exibe nome do tutor e do pet
			names.textContent = `${schedule.tutorName} / `;
			petName.textContent = schedule.petName;
			names.appendChild(petName);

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
