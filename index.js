#!/usr/bin/env node

const username = process.argv[2];

if (!username) {
  console.log("Por favor, informe um username");
  process.exit(1);
}

async function getActivity() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/events`);

    if (!response.ok) {
      console.log("Usuário não encontrado");
      return;
    }

    const data = await response.json();

    data.slice(0, 5).forEach(event => {
      const repo = event.repo.name;

      switch (event.type) {
      case "PushEvent":
        const commits = event.payload?.size || 0;
        console.log(`- Pushed ${commits} commits to ${repo}`);
        break;

        case "IssuesEvent":
          if (event.payload?.action === "opened") {
            console.log(`- Opened a new issue in ${repo}`);
          }
          break;

        case "WatchEvent":
          console.log(`- Starred ${repo}`);
          break;

        default:
          // opcional: ignorar ou mostrar genérico
          console.log(`- Did ${event.type} in ${repo}`);
      }
    });

  } catch (error) {
    console.log("Erro real:", error);
  }
}

getActivity();

