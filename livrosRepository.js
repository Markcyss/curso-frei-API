import { conection } from "./conection.js";

export async function listarLivros() {
  const comando = `
    SELECT *
      FROM livros
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarLivro(id) {
  const comando = `
    SELECT *
      FROM livros
     WHERE id = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT *
      FROM livros
     WHERE titulo like ? 
  `

  const [registros] = await conection.query(comando, ['%'+nome+'%'])
  return registros;
}

export async function inserirLivro(novoLivro) {
  const comando = `
    INSERT INTO livros (titulo, autor, ano_publicacao, genero, editora, preco)
               values (?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novoLivro.titulo, novoLivro.autor, novoLivro.ano_publicacao, novoLivro.genero, novoLivro.editora, novoLivro.preco])
  return info.insertId;
}

export async function alterarLivro(id, novosDados) {
  const comando = `
    UPDATE livros
       SET titulo = ?,
           autor = ?,
           ano_publicacao = ?,
           genero = ?,
           editora = ?,
           preco = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.titulo,
    novosDados.autor,
    novosDados.ano_publicacao,
    novosDados.genero,
    novosDados.editora,
    novosDados.preco,
    id
  ])
}


export async function removerLivro(id) {
  const comando = `
    DELETE FROM livros
          WHERE id = ?
  `

  const [info] = await conection.query(comando, [id]);
}