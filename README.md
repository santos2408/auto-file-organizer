# 🗂️ Organizador Automático de Arquivos

> Automatize a organização de suas pastas locais com regras personalizadas e interface intuitiva.

---

## 🚀 Sobre o Projeto

O **Organizador Automático de Arquivos** é uma aplicação desenvolvida para facilitar a vida de quem acumula arquivos de diversos tipos em uma única pasta.  
Com ele, você pode **organizar seus arquivos automaticamente** com base em extensões, regras personalizadas e até mesmo agendar limpezas automáticas.

---

## 🧠 Objetivo

- Demonstrar domínio em **Node.js**, **Express** e boas práticas de arquitetura.
- Criar um projeto de **automação local** que evolui para uma aplicação com interface web e integração com APIs externas.
- Servir como **projeto de portfólio**, com foco em escalabilidade e versionamento incremental.

---

## 🧩 Tecnologias Utilizadas

| Stack                                                                                                             | Descrição                       |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| ![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)          | Lógica principal e CLI          |
| ![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)                                    | Servidor web na versão avançada |
| ![EJS](https://img.shields.io/badge/EJS-100000?style=for-the-badge&logo=ejs&logoColor=white)                      | Renderização da interface       |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) | Linguagem principal             |
| ![Nodemon](https://img.shields.io/badge/Nodemon-76D04B?style=for-the-badge&logo=nodemon&logoColor=white)          | Desenvolvimento local           |

---

## 📦 Estrutura de Versões

### 🧰 Versão Inicial (v1.0.0)

- CLI simples para organizar arquivos por extensão.
- Movimenta arquivos automaticamente.
- Interface de linha de comando intuitiva.

### ⚙️ Versão Intermediária (v2.0.0)

- Suporte a `config.json` para personalizar regras.
- Logs detalhados de movimentação.
- Flag `--dry-run` para simulações sem execução real.

### 🌐 Versão Avançada (v3.0.0)

- Interface web (Express + EJS).
- Upload e organização manual.
- Integração com Google Drive / Dropbox.
- Agendamento automático de limpeza semanal.

---

## 📋 Status do Projeto

![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge)
![Versão](https://img.shields.io/badge/Versão-1.0.0-blue?style=for-the-badge)

---

## ✅ To-do List

- [x] Criar CLI para mover arquivos
- [x] Definir estrutura de logs
- [x] Criar pasta "others" para extensões desconhecidas
- [ ] - Refatorar função "mapper"
- [ ] Implementar `config.json` com regras personalizadas
- [ ] Adicionar flag `--dry-run`
- [ ] Criar painel web com Express + EJS
- [ ] Integração com API de nuvem
- [ ] Implementar agendamento semanal
- [ ] Escrever testes automatizados

---

## 🌟 Features Futuras

- [ ] Suporte a múltiplas pastas monitoradas.
- [ ] Configuração via painel web (sem editar `config.json`).
- [ ] Integração com Telegram para alertas de limpeza.
- [ ] Dashboard com estatísticas de uso.

---

## 🧰 Como Executar Localmente

```bash
# Clone o repositório
git clone https://github.com/seuusuario/organizador-arquivos.git

# Acesse a pasta
cd organizador-arquivos

# Instale as dependências
npm install

# Execute o script
node index.js
```
