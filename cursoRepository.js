import { conection } from "./conection.js";

export async function listarCursos() {
  const comando = `
    SELECT *
      FROM curso
  `

  const [registros] = await conection.query(comando)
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