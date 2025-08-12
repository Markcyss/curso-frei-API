import { conection } from "./conection.js";

export async function listarCarros() {
  const comando = `
    SELECT *
      FROM carros
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarCarro(id) {
  const comando = `
    SELECT *
      FROM carros
     WHERE id = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT *
      FROM carros
     WHERE modelo like ? 
  `

  const [registros] = await conection.query(comando, ['%'+nome+'%'])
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

export async function alterarCarro(id, novosDados) {
  const comando = `
    UPDATE carros
       SET valor = ?,
           placa = ?,
           modelo = ?,
           ano_fabricacao = ?,
           cor = ?,
           ar_condicionado = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.valor,
    novosDados.placa,
    novosDados.modelo,
    novosDados.ano_fabricacao,
    novosDados.cor,
    novosDados.ar_condicionado,
    id
  ])
}


export async function removerCarro(id) {
  const comando = `
    DELETE FROM carros
          WHERE id = ?
  `

  const [info] = await conection.query(comando, [id]);
}