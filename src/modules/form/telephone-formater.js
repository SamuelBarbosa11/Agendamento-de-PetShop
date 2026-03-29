const telephoneInput = document.getElementById("telephone");

telephoneInput.oninput = function (event) {
	let value = event.target.value;

	// Remove tudo que não for número
	value = value.replace(/\D/g, "");

	// Formata o número de telefone
	if (value.length > 10) {
		value = value.replace(/^(\d{2})(\d{1})(\d{4})(\d{4}).*/, "($1) $2 $3-$4");
	} else if (value.length > 5) {
		value = value.replace(/^(\d{2})(\d{4})(\d{4}).*/, "($1) $2-$3");
	} else if (value.length > 2) {
		value = value.replace(/^(\d{2})(\d{0,1})/, "($1) $2");
	} else if (value.length > 0) {
		value = value.replace(/^(\d{0,2})/, "($1");
	}

	// Atribui o valor formatado de volta ao input
	event.target.value = value;
};
