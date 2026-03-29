import dayjs from "dayjs";

import { scheduleNew } from "../../services/schedule-new.js";
import { schedulesDay } from "../schedules/load.js";
import { toggleNewScheduleWindow } from "./toggle-view-form.js";
import { updateAvailableHours } from "./available-hours.js";

const form = document.querySelector("form#form-new-schedule");

const tutorName_input = document.getElementById("tutor-name");
const petName_input = document.getElementById("pet-name");
const telephone_input = document.getElementById("telephone");
const description_input = document.getElementById("description");
const selectedDate = document.getElementById("new-schedule-date");
const selectedHour = document.getElementById("time");

// Data atual para o formatar o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

// Carrega a data atual e define a data mínima como sendo a data atual
selectedDate.value = inputToday;
selectedDate.min = inputToday;

form.onsubmit = async (event) => {
	// previne o comportamento padrão de carregar a página
	event.preventDefault();

	try {
		if (!tutorName_input.value.trim()) {
			return alert("Informe o nome do tutor.");
		}

        // Recupera o texto do horário selecionado
        let hourSelectedText = selectedHour.options[selectedHour.selectedIndex].innerText;

		if (!selectedHour) {
			return alert("Selecione a hora do agendamento.");
		}

		// Recupera somente a hora
		const [hour] = hourSelectedText.split(":");

		// Insere a hora na data
		const when = dayjs(selectedDate.value).add(hour, "hour");

		// Gera um ID
		const id = new Date().getTime();

        const tutorName = tutorName_input.value;
        const petName = petName_input.value;
        const telephone = telephone_input.value;
        const description = description_input.value;

		// Faz agendamento
		await scheduleNew({
			id,
			tutorName,
			petName,
			telephone,
			description,
			when,
		});

		// Recarregar os agendamentos
		await schedulesDay();
		await updateAvailableHours();

		// Fecha o formulário
		toggleNewScheduleWindow();

		// Limpa os inputs
		tutorName_input.value = "";
        petName_input.value = "";
        telephone_input.value = "";
        description_input.value = "";
	} catch (error) {
		alert("Não foi possível realizar o agendamento.");
		console.log(error);
	}
};
