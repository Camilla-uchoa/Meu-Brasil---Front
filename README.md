# Meu-Brasil---Front

# 🇧🇷 Meu Brasil — Explorador de Municípios

Aplicativo mobile desenvolvido com **React Native e Expo**, que permite consultar municípios do estado de Pernambuco por meio da API oficial do IBGE, capturar a localização geográfica do usuário e armazenar os registros em um backend próprio.

## 📌 Sobre o projeto

O Meu Brasil é um aplicativo desenvolvido como projeto acadêmico com o objetivo de demonstrar a integração entre tecnologias mobile, APIs públicas, geolocalização e desenvolvimento backend.

A aplicação permite consultar os municípios pernambucanos, selecionar um município, capturar as coordenadas geográficas do dispositivo e enviar essas informações para uma API própria, que realiza o armazenamento dos registros.

## 🎯 Objetivos

- Consumir uma API pública do IBGE.
- Exibir informações de municípios de Pernambuco.
- Capturar a localização do usuário utilizando GPS.
- Integrar o aplicativo com um backend próprio.
- Enviar informações por meio de requisições HTTP POST.
- Consultar registros armazenados por meio de requisições HTTP GET.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| React Native | Desenvolvimento mobile |
| Expo | Execução e gerenciamento do aplicativo |
| JavaScript | Linguagem de programação |
| Expo Location | Captura da localização GPS |
| Fetch API | Comunicação com serviços externos |
| React Hooks | Gerenciamento de estados e ciclo de vida |
| API IBGE | Consulta de municípios |
| React Native Components | Construção da interface |

## 🌐 API pública utilizada

**API de Localidades do IBGE**

Endpoint utilizado:

`https://servicodados.ibge.gov.br/api/v1/localidades/estados/26/municipios`

A API disponibiliza informações oficiais sobre os municípios brasileiros.

Neste projeto, foi utilizado o código `26`, correspondente ao estado de Pernambuco.

A escolha da API ocorreu por ser uma fonte pública, gratuita, acessível e adequada ao objetivo de consultar informações geográficas oficiais.

## 📱 Funcionalidades

- Listagem dos municípios de Pernambuco.
- Exibição do nome e código IBGE de cada município.
- Seleção de município.
- Solicitação de permissão para acessar a localização do dispositivo.
- Captura de latitude e longitude por GPS.
- Envio dos dados selecionados ao backend.
- Consulta do histórico de registros armazenados.
- Atualização do histórico.

## 📂 Estrutura do projeto

```text
meu-brasil-app/
│
├── src/
│   └── services/
│       └── api.js
│
├── assets/
│
├── App.js
├── app.json
├── package.json
└── README.md
```

### Organização dos arquivos

- `App.js`: contém a interface, os estados e as funcionalidades principais do aplicativo.
- `src/services/api.js`: centraliza as requisições HTTP para o backend.
- `assets/`: armazena os recursos visuais do aplicativo.
- `app.json`: contém as configurações do Expo.
- `package.json`: contém as dependências e configurações do projeto.

## ⚙️ Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- npm instalado.
- VS Code ou outro editor de código.
- Expo Go instalado no celular.

### 2. Clonar o repositório

```bash
git clone https://github.com/Camilla-uchoa/Meu-Brasil---Front.git
```

### 3. Acessar a pasta do aplicativo

```bash
cd MeuBrasil/meu-brasil-app
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Iniciar o Expo

```bash
npx expo start
```

Escaneie o QR Code utilizando o aplicativo Expo Go.

## 🔗 Integração com o backend

O frontend realiza requisições para o backend desenvolvido em Node.js e Express.

O endereço da API está configurado no arquivo:

`src/services/api.js`

Exemplo:

```javascript
const API_URL = 'http://192.168.1.103:3000';
```

**Importante:** esse endereço é um exemplo de configuração local. Para executar em outro computador, substitua pelo endereço IPv4 da máquina que estiver hospedando o backend.

O computador e o celular devem estar conectados à mesma rede local para essa forma de comunicação.

## 📡 Comunicação com o backend

O aplicativo utiliza duas operações principais:

| Método | Endpoint | Finalidade |
|---|---|---|
| GET | `/registros` | Consultar registros |
| POST | `/registros` | Salvar localização |

Os dados enviados incluem:

- Nome do município.
- Código IBGE.
- Latitude.
- Longitude.

## 👩‍💻 Desenvolvimento

Projeto acadêmico desenvolvido para demonstrar conhecimentos em desenvolvimento mobile, integração de APIs, geolocalização e comunicação entre frontend e backend.

**Desenvolvedora:** Camilla Uchôa dos Santos

**Repositório:** https://github.com/Camilla-uchoa/Meu-Brasil---Front
