import { conection } from "./conection.js";

export async function listarFilmes() {
  const comando = `
    SELECT *
      FROM filmes
  `

  const [registros] = await conection.query(comando)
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