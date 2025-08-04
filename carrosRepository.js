import { conection } from "./conection.js";

export async function listarCarros() {
  const comando = `
    SELECT *
      FROM carros
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function inserirCarro(novoCarro) {
  const comando = `
    INSERT INTO carros (valor, placa, modelo, ano_fabricacao, cor, ar_condicionado)
               values (?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novoCarro.valor, novoCarro.placa, novoCarro.modelo, novoCarro.ano_fabricacao, novoCarro.cor, novoCarro.ar_condicionado])
  return info.insertId;
}