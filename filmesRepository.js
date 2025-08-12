import { conection } from "./conection.js";

export async function listarFilmes() {
  const comando = `
    SELECT *
      FROM filmes
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarFilme(id) {
  const comando = `
    SELECT *
      FROM filmes
     WHERE id_filme = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT *
      FROM filmes
     WHERE nm_filme like ? 
  `

  const [registros] = await conection.query(comando, ['%'+nome+'%'])
  return registros;
}

export async function inserirFilme(novoFilme) {
  const comando = `
    INSERT INTO filmes (nm_filme, nm_tporiginal, dt_lancamento, vl_bilheteria, nm_pais, bt_assisti)
               values (?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novoFilme.nm_filme, novoFilme.nm_tporiginal, novoFilme.dt_lancamento, novoFilme.vl_bilheteria, novoFilme.nm_pais, novoFilme.bt_assisti])
  return info.insertId;
}

export async function alterarFilme(id, novosDados) {
  const comando = `
    UPDATE filmes
       SET nm_filme = ?,
           nm_tporiginal = ?,
           dt_lancamento = ?,
           vl_bilheteria = ?,
           nm_pais = ?,
           bt_assisti = ?
     WHERE id_filme = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.nm_filme,
    novosDados.nm_tporiginal,
    novosDados.dt_lancamento,
    novosDados.vl_bilheteria,
    novosDados.nm_pais,
    novosDados.bt_assisti,
    id
  ])
}


export async function removerFilme(id) {
  const comando = `
    DELETE FROM filmes
          WHERE id_filme = ?
  `

  const [info] = await conection.query(comando, [id]);
}