import { conection } from "./conection.js";

export async function listarAlunos() {
  const comando = `
    SELECT *
      FROM alunos
  `

  const [registros] = await conection.query(comando)
  return registros;
}

export async function consultarAluno(id) {
  const comando = `
    SELECT *
      FROM alunos
     WHERE id = ? 
  `

  const [registros] = await conection.query(comando, [id])
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT *
      FROM alunos
     WHERE nome like ? 
  `

  const [registros] = await conection.query(comando, ['%'+nome+'%'])
  return registros;
}

export async function inserirAluno(novoAluno) {
  const comando = `
    INSERT INTO alunos (nome, matricula, curso, email)
               values (?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novoAluno.nome, novoAluno.matricula, novoAluno.curso, novoAluno.email])
  return info.insertId;
}

export async function alterarAluno(id, novosDados) {
  const comando = `
    UPDATE alunos
       SET nome = ?,
           matricula = ?,
           curso = ?,
           email = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.nome,
    novosDados.matricula,
    novosDados.curso,
    novosDados.email,
    id
  ])
}


export async function removerAluno(id) {
  const comando = `
    DELETE FROM alunos
          WHERE id = ?
  `

  const [info] = await conection.query(comando, [id]);
}