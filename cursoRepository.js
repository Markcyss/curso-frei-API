import { conection } from "./conection.js";

export async function listarCursos() {
  const comando = `
    SELECT *
      FROM curso
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarCursos(id) {
  const comando = `
    SELECT *
      FROM curso
      WHERE id = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(titulo) {
  const comando = `
    SELECT *
      FROM curso
      WHERE titulo like ? 
  `

  const [registros] = await conection.query(comando, ['%'+titulo+'%'])
  return registros;
}

export async function inserirCurso(novoCurso) {
  const comando = `
    INSERT INTO curso (titulo, descricao, carga_horaria, duracao_meses)
              values (?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novoCurso.titulo, novoCurso.descricao, novoCurso.carga_horaria, novoCurso.duracao_meses])
  return info.insertId;
}

export async function alterarCurso(id, novosDados) {
  const comando = `
    UPDATE curso
      SET titulo = ?,
          descricao = ?,
          carga_horaria = ?,
          duracao_meses = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.nome,
    novosDados.descricao,
    novosDados.carga_horaria,
    novosDados.duracao_meses,
    id
  ])
}


export async function removerCurso(id) {
  const comando = `
    DELETE FROM curso
          WHERE id = ?
  `

  const [info] = await conection.query(comando, [id]);
}