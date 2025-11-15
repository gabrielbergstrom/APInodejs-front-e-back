# APInodejs-front-e-back

__Projeto completo com frontend e backend para gestão de clientes.__  
O objetivo é fornecer uma aplicação simples de cadastro, listagem e exclusão de clientes, com um backend em Node.js/Express e um frontend em React.

---

__Estrutura do projeto__

- `APInodejs-backend/` → API em Node.js/Express  
- `APInodejs-frontend/` → Aplicação React com CSS Modules  
- `README.md` → Documentação geral



 __Tecnologias utilizadas__

__Backend:__  
- Node.js  
- Express  
- Cors  
- Nodemon  

__Frontend:__  
- React  
- Vite  
- CSS Modules  



__Funcionalidades__

- Adicionar cliente  
- Listar clientes  
- Excluir cliente  



__Como rodar o projeto__

__Backend__

cd APInodejs-backend

npm install

npm run dev

- Servidor disponível em: http://localhost:3333

__Frontend__

cd ../APInodejs-frontend

npm install

npm run dev

- Aplicação disponível em: http://localhost:5173


 __Rotas da API__

- POST /customer > Adiciona um novo cliente  
- GET /customers > Lista todos os clientes  
- DELETE /customer/:id > Remove cliente pelo ID  

---

## __Observações__

- O frontend consome diretamente as rotas do backend.  
