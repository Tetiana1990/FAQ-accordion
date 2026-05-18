const questions = document.querySelectorAll(".faq-question");

questions.forEach(button =>{
	button.addEventListener("click", () =>{
		const item = button.parentElement;
		const expanded = button.getAttribute("aria-expanded") === "true";

		document.querySelectorAll(".faq-item").forEach(i => {
			i.classList.remove("active");

			i.querySelector("button").setAttribute("aria-expanded", "false");
		});
		if(!expanded){
			item.classList.add("active");
			button.setAttribute( "aria-expanded", "true");
		}
	});

	button.addEventListener("keydown", (e) => {
		if(e.key === "Enter" || e.key === ""){
			e.preventDefault();
			button.click();
		}
	});
});