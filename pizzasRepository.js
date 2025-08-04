import { conection } from "./conection.js";

export async function listarPizzas() {
  const comando = `
    SELECT *
      FROM pizzas
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function inserirPizza(novaPizza) {
  const comando = `
    INSERT INTO pizzas (nome, descricao, preco, tamanho, vegetariana, ingredientes, categoria)
               values (?, ?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novaPizza.nome, novaPizza.descricao, novaPizza.preco, novaPizza.tamanho, novaPizza.vegetariana, novaPizza.ingredientes, novaPizza.categoria])
  return info.insertId;
}