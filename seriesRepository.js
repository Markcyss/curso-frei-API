import { conection } from "./conection.js";

export async function listarSeries() {
  const comando = `
    SELECT *
      FROM series
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarSerie(id) {
  const comando = `
    SELECT *
      FROM series
     WHERE id = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT *
      FROM series
     WHERE titulo like ? 
  `

  const [registros] = await conection.query(comando, ['%'+nome+'%'])
  return registros;
}

export async function inserirSeries(novaSerie) {
  const comando = `
    INSERT INTO series (titulo, ano_lancamento, genero, temporadas, criador, avaliacao)
               values (?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novaSerie.titulo, novaSerie.ano_lancamento, novaSerie.genero, novaSerie.temporadas, novaSerie.criador, novaSerie.avaliacao])
  return info.insertId;
}

export async function alterarSerie(id, novosDados) {
  const comando = `
    UPDATE series
       SET titulo = ?,
           ano_lancamento = ?,
           genero = ?,
           temporadas = ?,
           criador = ?,
           avaliacao = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.titulo,
    novosDados.ano_lancamento,
    novosDados.genero,
    novosDados.temporadas,
    novosDados.criador,
    novosDados.avaliacao,
    id
  ])
}


export async function removerSerie(id) {
  const comando = `
    DELETE FROM series
          WHERE id = ?
  `

  const [info] = await conection.query(comando, [id]);
}