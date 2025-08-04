import { conection } from "./conection.js";

export async function listarRoupas() {
  const comando = `
    SELECT *
      FROM roupa
  `

  const [registros] = await conection.query(comando)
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