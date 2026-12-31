<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/favicondark.png">
    <source media="(prefers-color-scheme: light)" srcset="public/faviconlight.png">
    <img width="70" alt="Scheduling Algorithms" src="public/faviconlight.png">
  </picture>
  <h3 align="center">CPU Scheduling Algorithm Simulator</h3>
  <p align="center">
    <img src="https://badgen.net/badge/icon/typescript?icon=typescript&label" alt="TypeScript">
    <img src="https://badgen.net/badge/icon/docker?icon=docker&label" alt="Docker">
  </p>
</p>

<p align="center">
  An interactive Next.js web application to simulate and visualize CPU scheduling algorithms—First-Come, First-Served (FCFS), Shortest Job First (SJF), Round Robin (RR), and Priority Scheduling—so users can input process details and compare execution behavior.
</p>

## Getting Started

Follow these steps to run this project on your local machine.

1. **Clone the repository**

   ```shell
   git clone https://github.com/tagging-danger/hybrid-scheduling-algorithm.git
   cd hybrid-scheduling-algorithm
   ```

2. **Install dependencies**

   ```shell
   npm install
   ```

3. **Run the application**

   ```shell
   npm run dev
   ```

   The application will be available at `http://localhost:3000`.

### Run with Docker

You can also run the containerized application with Docker Compose:

```shell
docker compose up --build
```

## Future Improvements

- **Animation Timeline Control**: Add a timeline slider to scrub forwards and backwards through scheduling animations.
- **Animation Speed Control**: Add playback speed controls to slow down or speed up execution visualizations.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue to discuss ideas or report bugs.

## License

This project is licensed under the MIT License.
