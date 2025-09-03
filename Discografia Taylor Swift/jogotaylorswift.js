const albuns = [
  {
    nome: "Taylor Swift",
    imagem: "https://upload.wikimedia.org/wikipedia/en/f/f6/Taylor_Swift_-_Taylor_Swift.png",
    curiosidade: "Álbum de estreia da Taylor, com forte influência country.",
    spotify: "https://open.spotify.com/album/5eyZZoQEFQWRHkV2xgAeBw?si=XKjr-FzbQKmEpe6asKSttg"
  },
  {
    nome: "Fearless",
    imagem: "https://upload.wikimedia.org/wikipedia/en/5/5b/Taylor_Swift_-_Fearless.png",
    curiosidade: "Vencedor do Grammy de Álbum do Ano em 2010.",
    spotify: "https://open.spotify.com/album/2gP2LMVcIFgVczSJqn340t?si=kwhvJ1-lQWaTJJTOsPaYww"
  },
  {
    nome: "Fearless (Taylor's Version)",
    imagem: "https://upload.wikimedia.org/wikipedia/en/9/9f/Taylor_Swift_-_Fearless_%28Taylor%27s_Version%29.png",
    curiosidade: "Regravação com faixas inéditas do cofre.",
    spotify: "https://open.spotify.com/album/4hDok0OAJd57SGIT8xuWJH?si=Nv3B7bhiQaCGGTjOymX-8w"
  },
  {
    nome: "Speak Now",
    imagem: "https://upload.wikimedia.org/wikipedia/en/5/5c/Taylor_Swift_-_Speak_Now_cover.png",
    curiosidade: "Taylor escreveu todas as faixas deste álbum sozinha!",
    spotify: "https://open.spotify.com/album/6Ar2o9KCqcyYF9J0aQP3au?si=WYL8or1tRwG0sWughfLMtQ"
  },
  {
    nome: "Speak Now (Taylor's Version)",
    imagem: "https://upload.wikimedia.org/wikipedia/en/0/0b/Taylor_Swift_-_Speak_Now_%28Taylor%27s_Version%29.png",
    curiosidade: "Regravação com produção mais madura e faixas bônus.",
    spotify: "https://open.spotify.com/album/5AEDGbliTTfjOB8TSm1sxt?si=zQV3PTC0Q223_meT24y3zQ"
  },
  {
    nome: "Red",
    imagem: "https://upload.wikimedia.org/wikipedia/en/e/e8/Taylor_Swift_-_Red.png",
    curiosidade: "Inclui 'All Too Well'. A versão de 10 minutos foi aclamada.",
    spotify: "https://open.spotify.com/album/1EoDsNmgTLtmwe1BDAVxV5?si=NLhPEYJxSCuX3GQqGTQP_Q"
  },
  {
    nome: "Red (Taylor's Version)",
    imagem: "https://upload.wikimedia.org/wikipedia/en/9/9f/Taylor_Swift_-_Red_%28Taylor%27s_Version%29.png",
    curiosidade: "Regravação com 30 faixas e a icônica versão estendida.",
    spotify: "https://open.spotify.com/album/6kZ42qRrzov54LcAk4onW9?si=YtGeEtZ5Rfmb_vkoobFOYA"
  },
  {
    nome: "1989",
    imagem: "https://upload.wikimedia.org/wikipedia/en/f/f6/Taylor_Swift_-_1989.png",
    curiosidade: "Marca a transição definitiva para o pop.",
    spotify: "https://open.spotify.com/album/5fy0X0JmZRZnVa2UEicIOl?si=WGs3-lOpRLWlhNKu6YnvKg"
  },
  {
    nome: "1989 (Taylor's Version)",
    imagem: "https://upload.wikimedia.org/wikipedia/en/2/2e/Taylor_Swift_-_1989_%28Taylor%27s_Version%29.png",
    curiosidade: "Regravação com produção refinada e faixas do cofre.",
    spotify: "https://open.spotify.com/album/64LU4c1nfjz1t4VnGhagcg?si=lI_VQNX6SxeoKf89GehuHg"
  },
  {
    nome: "Reputation",
    imagem: "https://upload.wikimedia.org/wikipedia/en/f/f2/Taylor_Swift_-_Reputation.png",
    curiosidade: "Estilo mais sombrio e eletrônico. A era das cobras!",
    spotify: "https://open.spotify.com/album/6DEjYFkNZh67HP7R9PSZvv?si=mRd3JpcsSru5k7jG8ddmmQ"
  },
  {
    nome: "Lover",
    imagem: "https://upload.wikimedia.org/wikipedia/en/c/cd/Taylor_Swift_-_Lover.png",
    curiosidade: "Álbum colorido e romântico, com temas leves e felizes.",
    spotify: "https://open.spotify.com/album/1NAmidJlEaVgA3MpcPFYGq?si=9OhVY0jMQBiZjl9UZ20ehg"
  },
  {
    nome: "Folklore",
    imagem: "https://upload.wikimedia.org/wikipedia/en/f/f8/Taylor_Swift_-_Folklore.png",
    curiosidade: "Gravado na pandemia. Atmosfera indie, introspectiva.",
    spotify: "https://open.spotify.com/album/2fenSS68JI1h4Fo296JfGr?si=FRXTpe6vQK6zSSgjpISYQw"
  },
  {
    nome: "Evermore",
    imagem: "https://upload.wikimedia.org/wikipedia/en/3/3a/Taylor_Swift_-_Evermore.png",
    curiosidade: "Complementa o Folklore, com letras intensas e místicas.",
    spotify: "https://open.spotify.com/album/2Xoteh7uEpea4TohMxjtaq?si=uf3Ho4VxTqSe8bayKR9ArQ"
  },
  {
    nome: "Midnights",
    imagem: "https://upload.wikimedia.org/wikipedia/en/b/bf/Taylor_Swift_-_Midnights.png",
    curiosidade: "Explora pensamentos noturnos com estilo pop moderno.",
    spotify: "https://open.spotify.com/album/151w1FgRZfnKZA9FEcg9Z3"
  },
  {
    nome: "The Tortured Poets Department",
    imagem: "https://upload.wikimedia.org/wikipedia/en/4/40/Taylor_Swift_-_The_Tortured_Poets_Department.png",
    curiosidade: "Letras profundas e melancólicas. Lançado em 2024.",
    spotify: "https://open.spotify.com/album/1Mo4aZ8pdj6L1jx8zSwJnt?si=exv6e6fWQniHMhEhg_WGgw"
  },
  {
    nome: "The Life of a Showgirl",
    imagem: "https://upload.wikimedia.org/wikipedia/en/placeholder.png", // substitua com a imagem oficial quando disponível
    curiosidade: "Era teatral e exuberante. Lançamento previsto para 2025.",
    spotify: "https://open.spotify.com/prerelease/6mkrNYyhrReQKarMFBlhUg?si=c904892f7f794fd5"
  }
];


let albumSecreto;
let tentativas = 0;
let recorde = null;

const input = document.getElementById("palpite");
const mensagem = document.getElementById("mensagem");
const imagem = document.getElementById("imagemAlbum");
const curiosidade = document.getElementById("curiosidade");
const somAcerto = document.getElementById("somAcerto");
const botaoReiniciar = document.getElementById("botaoReiniciar");
const recordeTexto = document.getElementById("recorde");
const botaoTentar = document.getElementById("botaoTentar");

function sortearAlbum() {
    return albuns[Math.floor(Math.random() * albuns.length)];
}

function iniciarJogo() {
albumSecreto = sortearAlbum();
tentativas = 0;
input.disabled = false;
input.value = "";
imagem.style.display = "none";
curiosidade.style.display = "none";
mensagem.textContent = "";
curiosidade.textContent = "";
botaoReiniciar.style.display = "none";
document.getElementById("linkSpotify").innerHTML = "";

}

function verificarPalpite() {
    const palpite = input.value.trim().toLowerCase();
    tentativas++;

    const linkSpotify = document.getElementById("linkSpotify");
    linkSpotify.innerHTML = `<a href="${albumSecreto.spotify}" target="_blank" style="color:#e46c32; font-weight:bold; text-decoration:none;">🎧 Ouça <strong>${albumSecreto.nome}</strong> no Spotify</a>`;


    if (!palpite) {
        mensagem.textContent = "Digite o nome de um álbum!";
        return;
    }

    if (palpite === albumSecreto.nome.toLowerCase()) {
        mensagem.innerHTML = `🎉 Você acertou! Era <strong>${albumSecreto.nome}</strong>.<br>Tentativas: ${tentativas}`;
        imagem.src = albumSecreto.imagem;
        imagem.style.display = "block";
        curiosidade.textContent = albumSecreto.curiosidade;
        curiosidade.style.display = "block";
        input.disabled = true;
        botaoReiniciar.style.display = "inline-block";
        botaoTentar.style.display = "none"; // não precisa mais
        somAcerto.play();

// Atualiza o recorde se necessário
if (recorde === null || tentativas < recorde) ;{
recorde = tentativas;
recordeTexto.textContent = ` Novo recorde: ${recorde} tentativa(s)!`;
}
} else if (albuns.some(a => a.nome.toLowerCase() === palpite)) {
mensagem.textContent = " Esse não é o álbum sorteado. Tente novamente!";
} else {
mensagem.textContent = "Esse nome não está na lista. Verifique a grafia.";
}
}

function reiniciarJogo() {
iniciarJogo();
}

// Inicia ao carregar a página
iniciarJogo();