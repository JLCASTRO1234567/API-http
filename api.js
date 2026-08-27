import http from 'node:http';
import { URL } from 'node:url';

const porta = 3000;

const tarefas = [
    {id: 1, titulo: 'sonic'},
    {id: 2, titulo: 'trigger'}
]

const server = http.createServer((req, res) => {
    res.setheader('content-type', 'application/jon; charset=utf-8')

    const urlObj = new URL(req.url, `http://${req.headers.host}`);

    if(req.method == 'GET' && req.url == '/tarefas'){
        res.statusCode = 200
        res.end(JSON.stringify(tarefas))
    }else if (req.method == 'GET' && urlObj.pathname == '/tarefas/busca') {
        const titulo = urlObj.searchParams.get('titulo');
    }
     else if(req.method == 'POST' && req.url == '/tarefa'){
        let body = ''

        req.on('dados', (chunk) => {
            body += chunk.toString()
        })

        req.on('end', () => {
            try{
                const novaTarefa = JSON.parse(body)

                    if(!novaTarefa.titulo){
                        res.statusCode = 400
                        res.end(JSON.stringify({erro: 'O campo "titulo" e obrigatorio.'}))
                    };

                    const tarefaCriada = {
                        id: tarefas.length + 1,
                        titulo: novaTarefa.titulo
                    }

                    tarefas.push(tarefaCriada)

                    res.statusCode = 201
                    res.end(JSON.stringify(tarefaCriada))
            }catch(error) {
                res.statusCode = 400;
                res.end(JSON.stringify({error: 'formado JSON invalido!!!'}));
            }
        })
    }else {
        res.statusCode = 404
        res.end(JSON.stringify({error: 'pagina nao encontrada!!'}))
    }
});

server.listen(porta, () => {
    console.log(`servidor funcionando na porta ${porta}`);
});