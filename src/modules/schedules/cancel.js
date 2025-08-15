import {schedulesDay} from "./load.js"
import { scheduleCancel } from "../../services/schedule-cancel.js"

const periods = document.querySelectorAll(".period")

// Gera evento de click para cada lista (Manha, tarde e note)
periods.forEach((period) => {
    // Captura o evento de clique na lista.
    period.addEventListener("click", async (event) => {
        if(event.target.classList.contains("cancel-icon")){
            // Obtem a li pai do elemnteo clicado.
            const item = event.target.closest("li")

            // Pega id do agendamento para remover.
            const { id } = item.dataset
            
            // Confirma que o id foi selecionado.
            if (id) {
                // Confirma se o usuario quer cancelar
                const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")

                if (isConfirm) {
                    // Faz a requisiçao na API para cancelar.
                    await scheduleCancel({ id })

                    // Recarrega os agendamentos.
                    schedulesDay()
                }
            } 
        }
    })
})