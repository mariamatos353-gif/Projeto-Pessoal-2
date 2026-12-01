const prompt = require("prompt-sync")()

const metaHorasEstudo = 4
const metaSimuladosSemana = 2
const metaExerciciosHoje = 20

const relatorio = []

function coletarDados() {
    const horas = Number(prompt("Quantas horas você estudou hoje? "))
    const simulados = Number(prompt("Quantos simulados você fez na semana? "))

    const exercicios = Number(prompt("Quantos exercícios você resolveu hoje? "))
    const pausa = prompt("Fez pausa para descanso? (s/n): ")

    const redacao = prompt("Fez redação hoje? (s/n): ")
    const revisao = prompt("Fez revisão do conteúdo estudado? (s/n): ")

    return [horas, simulados, exercicios, pausa, redacao, revisao]
}

function gerarRelatorio(dados) {
    const [horasEstudadasHoje, quantidadeSimuladosFeitos, exerciciosResolvidosHoje, pausaParaDescanso, fezRedacaoHoje, fezRevisaoHoje] = dados

    relatorio.push("=== RELATÓRIO COMPLETO DE ESTUDOS ===")

    if (horasEstudadasHoje >= metaHorasEstudo) {
        relatorio.push("Tempo: Meta de horas atingida")
    } else {
        relatorio.push("Tempo: Meta de horas não atingida")
    }

    if (pausaParaDescanso === "s" || pausaParaDescanso === "S") {
        relatorio.push("Pausas: Fez pausa e descansou a mente")
    } else {
        relatorio.push("Pausas: Não fez pausas para descansar")
    }

    if (quantidadeSimuladosFeitos >= metaSimuladosSemana) {
        relatorio.push("Simulados: Meta concluída")
    } else {
        relatorio.push("Simulados: Meta não concluída")
    }

    if (fezRedacaoHoje === "s" || fezRedacaoHoje === "S") {
        relatorio.push("Redação: Fez a redação hoje")
    } else {
        relatorio.push("Redação: Não fez redação hoje")
    }

    if (exerciciosResolvidosHoje >= metaExerciciosHoje) {
        relatorio.push("Exercícios: Meta de exercícios atingida")
    } else {
        relatorio.push("Exercícios: Meta de exercícios não atingida")
    }

    if (fezRevisaoHoje === "s" || fezRevisaoHoje === "S") {
        relatorio.push("Revisão: Fez revisão do conteúdo hoje")
    } else {
        relatorio.push("Revisão: Não fez revisão hoje")
    }

    relatorio.push("=====================================")
}

function exibirRelatorio(lista) {
    console.log("")
    for (let i = 0; i < lista.length; i++) {
        console.log(lista[i])
    }
}

const respostasUsuario = coletarDados()
gerarRelatorio(respostasUsuario)
exibirRelatorio(relatorio)
