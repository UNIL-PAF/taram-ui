# Taram user interface

The web interface of Taram is mainly created with [ReactJS](https://react.dev/) and built with [Vite](https://vite.dev/).

For the layout [Ant Design](https://ant.design/) is used. The plots are generated using [Apache ECharts](https://echarts.apache.org).


## Usage

### Prerequisites

- Node (>= 26.5.0, see `.nvmrc`).
- Yarn (>= 1.22.17).

### Configuration

Set the URL to your instance of [Taram backend](https://github.com/UNIL-PAF/taram-backend) API in ```globalConfig.js```:
```globalConfig.urlBackend```

Install node packages:
```yarn install```

### Run a development instance

```yarn run start```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build production app

```yarn build```

Builds the app for production to the `build` folder.
The `build` folder contains static files that any web server can serve. Since the app uses client-side routing, the server must answer unknown paths with `index.html`. Use ```yarn preview``` to try the production build locally.

### Run the tests

```yarn test```
