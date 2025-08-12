//Imports
import * as repoAluno from './alunosRepository.js';
import * as repoCurso from './cursoRepository.js';
import * as repoRoupa from './roupasRepository.js';
import * as repoFilme from './filmesRepository.js';
import * as repoAnime from './animes.Repository.js';
import * as repoTime from './timesRepository.js';
import * as repoPizza from './pizzasRepository.js';
import * as repoSerie from './seriesRepository.js';
import * as repoCarro from './carrosRepository.js';
import * as repoLivro from './livrosRepository.js';

//Criação da API
import express from 'express'
const api = express();
api.use(express.json()); // permite o uso de BODY


//Acesso ao Repositório de Cursos
api.get('/curso', async (req, resp) => {
  let registros = await repoCurso.listarCursos();
  resp.send(registros);
})

api.get('/curso/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoCurso.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/curso/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoCurso.consultarCursos(id);
  resp.send(registros);
})

api.post('/curso', async (req, resp) => {
  let novoCurso = req.body;

  let id = await repoCurso.inserirCurso(novoCurso);
  resp.send({ novoId: id });
})

api.put('/curso/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoCurso.alterarCurso(id, novosDados);
  resp.send();
})

api.delete('/curso/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoCurso.removerCurso(id);
  resp.send();
})


//Acesso ao Repositório de Alunos
api.get('/aluno', async (req, resp) => {
  let registros = await repoAluno.listarAlunos();
  resp.send(registros);
})

api.get('/aluno/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoAluno.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/aluno/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoAluno.consultarAluno(id);
  resp.send(registros);
})

api.post('/aluno', async (req, resp) => {
  let novoAluno = req.body;

  let id = await repoAluno.inserirAluno(novoAluno);
  resp.send({ novoId: id });
})

api.put('/aluno/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoAluno.alterarAluno(id, novosDados);
  resp.send();
})

api.delete('/aluno/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoAluno.removerAluno(id);
  resp.send();
})


//Acesso ao Repositório de Roupas
api.get('/roupa', async (req, resp) => {
  let registros = await repoRoupa.listarRoupas();
  resp.send(registros);
})

api.get('/roupa/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoRoupa.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/roupa/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoRoupa.consultarRoupa(id);
  resp.send(registros);
})

api.post('/roupa', async (req, resp) => {
  let novaRoupa = req.body;

  let id = await repoRoupa.inserirRoupa(novaRoupa);
  resp.send({ novoId: id });
})

api.put('/roupa/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoRoupa.alterarRoupa(id, novosDados);
  resp.send();
})

api.delete('/roupa/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoRoupa.removerRoupa(id);
  resp.send();
})


//Acesso ao Repositório de Filmes
api.get('/filme', async (req, resp) => {
  let registros = await repoFilme.listarFilmes();
  resp.send(registros);
})

api.get('/filme/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoFilme.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/filme/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoFilme.consultarFilme(id);
  resp.send(registros);
})

api.post('/filme', async (req, resp) => {
  let novoFilme = req.body;

  let id = await repoFilme.inserirFilme(novoFilme);
  resp.send({ novoId: id });
})

api.put('/filme/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoFilme.alterarFilme(id, novosDados);
  resp.send();
})

api.delete('/filme/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoFilme.removerFilme(id);
  resp.send();
})


//Acesso ao Repositório de Animes
api.get('/anime', async (req, resp) => {
  let registros = await repoAnime.listarAnimes();
  resp.send(registros);
})

api.get('/anime/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoAnime.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/anime/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoAnime.consultarAnimes(id);
  resp.send(registros);
})

api.post('/anime', async (req, resp) => {
  let novoAnime = req.body;

  let id = await repoAnime.inserirAnime(novoAnime);
  resp.send({ novoId: id });
})

api.put('/anime/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoAnime.alterarAnime(id, novosDados);
  resp.send();
})

api.delete('/anime/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoAnime.removerAnime(id);
  resp.send();
})


//Acesso ao Repositório de Times
api.get('/time', async (req, resp) => {
  let registros = await repoTime.listarTimes();
  resp.send(registros);
})

api.get('/time/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoTime.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/time/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoTime.consultarTime(id);
  resp.send(registros);
})

api.post('/time', async (req, resp) => {
  let novoTime = req.body;

  let id = await repoTime.inserirTime(novoTime);
  resp.send({ novoId: id });
})

api.put('/time/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoTime.alterarTime(id, novosDados);
  resp.send();
})

api.delete('/time/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoTime.removerTime(id);
  resp.send();
})


//Acesso ao Repositório de Pizzas
api.get('/pizza', async (req, resp) => {
  let registros = await repoPizza.listarPizzas();
  resp.send(registros);
})

api.get('/pizza/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoPizza.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/pizza/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoPizza.consultarPizza(id);
  resp.send(registros);
})

api.post('/pizza', async (req, resp) => {
  let novaPizza = req.body;

  let id = await repoPizza.inserirPizza(novaPizza);
  resp.send({ novoId: id });
})

api.put('/pizza/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoPizza.alterarPizza(id, novosDados);
  resp.send();
})

api.delete('/pizza/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoPizza.removerPizza(id);
  resp.send();
})


//Acesso ao Repositório de Series
api.get('/serie', async (req, resp) => {
  let registros = await repoSerie.listarSeries();
  resp.send(registros);
})

api.get('/serie/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoSerie.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/serie/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoSerie.consultarSerie(id);
  resp.send(registros);
})

api.post('/serie', async (req, resp) => {
  let novaSerie = req.body;

  let id = await repoSerie.inserirSeries(novaSerie);
  resp.send({ novoId: id });
})

api.put('/serie/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoSerie.alterarSerie(id, novosDados);
  resp.send();
})

api.delete('/serie/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoSerie.removerSerie(id);
  resp.send();
})


//Acesso ao Repositório de Carros
api.get('/carro', async (req, resp) => {
  let registros = await repoCarro.listarCarros();
  resp.send(registros);
})

api.get('/carro/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoCarro.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoCarro.consultarCarro(id);
  resp.send(registros);
})

api.post('/carro', async (req, resp) => {
  let novoCarro = req.body;

  let id = await repoCarro.inserirCarro(novoCarro);
  resp.send({ novoId: id });
})

api.put('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoCarro.alterarCarro(id, novosDados);
  resp.send();
})

api.delete('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoCarro.removerCarro(id);
  resp.send();
})


//Acesso ao Repositório de Livros
api.get('/livro', async (req, resp) => {
  let registros = await repoLivro.listarLivros();
  resp.send(registros);
})

api.get('/livro/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repoLivro.filtrarPorNome(nome);
  resp.send(registros);
})

api.get('/livro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repoLivro.consultarLivro(id);
  resp.send(registros);
})

api.post('/livro', async (req, resp) => {
  let novoLivro = req.body;

  let id = await repoLivro.inserirLivro(novoLivro);
  resp.send({ novoId: id });
})

api.put('/livro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repoLivro.alterarLivro(id, novosDados);
  resp.send();
})

api.delete('/livro/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repoLivro.removerLivro(id);
  resp.send();
})



//Mensagem para confirmar a subida da API
api.listen(5010, () => console.log('API subiu com sucesso!'));