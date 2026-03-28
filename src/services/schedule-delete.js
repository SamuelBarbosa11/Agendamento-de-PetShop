import { apiConfig } from "./api-config.js";

export async function deleteSchedule({ id }) {
    try {
        // Faz a requisição para enviar os dados do agendamento
        await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        });

        // Exibe mensagem de agendamento realizado
        alert("Agendamento removido com sucesso!");
    } catch (error) {
        console.log(error);
        alert("Não foi possível remover o agendamento. Tente novamente mais tarde");
    }
}