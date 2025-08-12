import { conection } from "./conection.js";

export async function listarRoupas() {
  const comando = `
    SELECT *
      FROM roupa
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarRoupa(id) {
  const comando = `
    SELECT *
      FROM roupa
     WHERE id_roupa = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT *
      FROM roupa
     WHERE nm_roupa like ? 
  `

  const [registros] = await conection.query(comando, ['%'+nome+'%'])
  return registros;
}

export async function inserirRoupa(novaRoupa) {
  const comando = `
    INSERT INTO roupa (nm_roupa, nm_cor, nm_marca, vl_preco, bt_disponivel, qtd_estoque)
               values (?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novaRoupa.nm_roupa, novaRoupa.nm_cor, novaRoupa.nm_marca, novaRoupa.vl_preco, novaRoupa.bt_disponivel, novaRoupa.qtd_estoque])
  return info.insertId;
}

export async function alterarRoupa(id, novosDados) {
  const comando = `
    UPDATE roupa
       SET nm_roupa = ?,
           nm_cor = ?,
           nm_marca = ?,
           vl_preco = ?,
           bt_disponivel = ?,
           qtd_estoque = ?
     WHERE id_roupa = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.nm_roupa,
    novosDados.nm_cor,
    novosDados.nm_marca,
    novosDados.vl_preco,
    novosDados.bt_disponivel,
    novosDados.qtd_estoque,
    id
  ])
}


export async function removerRoupa(id) {
  const comando = `
    DELETE FROM roupa
          WHERE id_roupa = ?
  `

  const [info] = await conection.query(comando, [id]);
}