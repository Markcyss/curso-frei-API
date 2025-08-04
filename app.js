//Imports
import { listarAlunos, inserirAluno } from './alunosRepository.js';
import { listarCursos, inserirCurso } from './cursoRepository.js';
import { inserirRoupa, listarRoupas } from './roupasRepository.js';
import { inserirFilme, listarFilmes } from './filmesRepository.js';
import { inserirAnime, listarAnimes } from './animes.Repository.js';
import { inserirTime, listarTimes } from './timesRepository.js';
import { inserirPizza, listarPizzas } from './pizzasRepository.js';
import { inserirSeries, listarSeries } from './seriesRepository.js';
import { inserirCarro, listarCarros } from './carrosRepository.js';
import { inserirLivro, listarLivros } from './livrosRepository.js';

//Criação da API
import express from 'express'
const api = express();
api.use(express.json()); // permite o uso de BODY


//Acesso ao Repositório de Cursos
api.get('/curso', async (req, resp) => {
  let registros = await listarCursos();
  resp.send(registros);
})

api.post('/curso', async (req, resp) => {
  let novoCurso = req.body;

  let id = await inserirCurso(novoCurso);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Alunos
api.get('/aluno', async (req, resp) => {
  let registros = await listarAlunos();
  resp.send(registros);
})

api.post('/aluno', async (req, resp) => {
  let novoAluno = req.body;

  let id = await inserirAluno(novoAluno);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Roupas
api.get('/roupa', async (req, resp) => {
  let registros = await listarRoupas();
  resp.send(registros);
})

api.post('/roupa', async (req, resp) => {
  let novaRoupa = req.body;

  let id = await inserirRoupa(novaRoupa);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Filmes
api.get('/filme', async (req, resp) => {
  let registros = await listarFilmes();
  resp.send(registros);
})

api.post('/filme', async (req, resp) => {
  let novoFilme = req.body;

  let id = await inserirFilme(novoFilme);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Animes
api.get('/anime', async (req, resp) => {
  let registros = await listarAnimes();
  resp.send(registros);
})

api.post('/anime', async (req, resp) => {
  let novoAnime = req.body;

  let id = await inserirAnime(novoAnime);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Times
api.get('/time', async (req, resp) => {
  let registros = await listarTimes();
  resp.send(registros);
})

api.post('/time', async (req, resp) => {
  let novoTime = req.body;

  let id = await inserirTime(novoTime);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Pizzas
api.get('/pizza', async (req, resp) => {
  let registros = await listarPizzas();
  resp.send(registros);
})

api.post('/pizza', async (req, resp) => {
  let novaPizza = req.body;

  let id = await inserirPizza(novaPizza);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Series
api.get('/serie', async (req, resp) => {
  let registros = await listarSeries();
  resp.send(registros);
})

api.post('/serie', async (req, resp) => {
  let novaSerie = req.body;

  let id = await inserirSeries(novaSerie);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Carros
api.get('/carro', async (req, resp) => {
  let registros = await listarCarros();
  resp.send(registros);
})

api.post('/carro', async (req, resp) => {
  let novoCarro = req.body;

  let id = await inserirCarro(novoCarro);
  resp.send({ novoId: id });
})


//Acesso ao Repositório de Livros
api.get('/livro', async (req, resp) => {
  let registros = await listarLivros();
  resp.send(registros);
})

api.post('/livro', async (req, resp) => {
  let novoLivro = req.body;

  let id = await inserirLivro(novoLivro);
  resp.send({ novoId: id });
})

//Mensagem para confirmar a subida da API
api.listen(5010, () => console.log('API subiu com sucesso!'));