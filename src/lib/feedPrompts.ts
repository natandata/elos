// Tema do dia do Elogram: mesmo tema pra todo mundo o dia inteiro (prova social —
// "várias pessoas postando sobre a mesma coisa hoje" puxa mais gente a postar do que
// um convite genérico). São 30 temas que giram em sequência, um por dia (sem repetir
// dentro de 30 dias), pelo dia do calendário de São Paulo. Sem tabela nova.
export type DailyTheme = { emoji: string; text: string };

const THEMES: readonly DailyTheme[] = [
  { emoji: "🍕", text: "O lanche que merece um “aleluia”" },
  { emoji: "🎧", text: "A música que não sai do seu fone" },
  { emoji: "📖", text: "Seu versículo do momento: no caderno ou na Bíblia" },
  { emoji: "🥱", text: "Selfie de quem acordou cedo (vale cara de sono)" },
  { emoji: "🐶", text: "Seu pet ou o bicho mais fofo que você viu hoje" },
  { emoji: "👟", text: "O tênis (ou chinelo) oficial do seu rolê" },
  { emoji: "🤝", text: "Você e um amigo do Elo em pose de dupla" },
  { emoji: "🌅", text: "O céu de hoje: sol, nuvem, chuva, vale tudo" },
  { emoji: "🎒", text: "O caos da sua mochila" },
  { emoji: "🎮", text: "O que você está jogando ou assistindo agora" },
  { emoji: "✏️", text: "Um desenho seu: pode ser rabisco, vale!" },
  { emoji: "🥤", text: "Sua bebida do dia, versão obra de arte" },
  { emoji: "🧠", text: "A matéria da escola que você ama (ou finge amar)" },
  { emoji: "🙌", text: "Um momento de adoração do seu jeito" },
  { emoji: "🤣", text: "A foto mais engraçada da sua galeria" },
  { emoji: "🪴", text: "Um cantinho do seu quarto" },
  { emoji: "🕺", text: "Seu passinho de dança (ou só o pé dele)" },
  { emoji: "🍫", text: "Seu doce favorito: confesse sem culpa" },
  { emoji: "🧢", text: "O acessório que tem a sua cara: boné, óculos, brinco…" },
  { emoji: "🏆", text: "Uma vitória de hoje, pequena ou gigante" },
  { emoji: "🚌", text: "O caminho da sua casa até o rolê" },
  { emoji: "🌳", text: "O verde mais bonito que você achou hoje" },
  { emoji: "🙏", text: "Pelo que você agradece hoje (escreva num papel!)" },
  { emoji: "🎸", text: "Seu instrumento, ou o que você sonha em tocar" },
  { emoji: "👀", text: "Algo que você viu e pensou “só Deus”" },
  { emoji: "🍳", text: "Sua refeição em modo chef" },
  { emoji: "🤪", text: "Sua careta mais criativa" },
  { emoji: "📚", text: "O que está na sua mesa de estudo" },
  { emoji: "💌", text: "Um bilhete de incentivo para alguém do Elo" },
  { emoji: "⚽", text: "Seu esporte ou brincadeira favorita" },
];

// A partir de 18/12/2026: só temas engraçados (foi o que engajou).
const FUNNY_THEMES: readonly DailyTheme[] = [
  { emoji: "😴", text: "A pior foto sua dormindo que alguém já tirou" },
  { emoji: "🐶", text: "Seu pet com cara de quem deve dinheiro" },
  { emoji: "🤳", text: "Recrie uma foto sua de quando era criança" },
  { emoji: "🍳", text: "Sua pior tentativa de cozinhar" },
  { emoji: "🌊", text: "Sua cara quando o Mar Vermelho abriu" },
  { emoji: "🎤", text: "Você cantando louvor no chuveiro (versão foto)" },
  { emoji: "🧓", text: "Imite uma foto de perfil de tia no Facebook" },
  { emoji: "👟", text: "O calçado mais sofrido da sua casa" },
  { emoji: "🐳", text: "Você quando Deus manda ir pra um lado e você vai pro outro (modo Jonas)" },
  { emoji: "🪪", text: "A foto de documento que te humilha (tampe os dados!)" },
  { emoji: "🤪", text: "Sua careta mais criativa" },
  { emoji: "🎄", text: "O item mais aleatório da decoração da sua casa" },
  { emoji: "🕺", text: "Congele no pior passinho de dança possível" },
  { emoji: "📸", text: "O último print inexplicável da sua galeria" },
  { emoji: "😐", text: "Sua cara quando o culto acaba e sua mãe ainda tá conversando" },
  { emoji: "🧢", text: "Monte o look mais sem noção com o que tiver no armário" },
  { emoji: "🍕", text: "O lanche que você comeria no céu" },
  { emoji: "✏️", text: "Desenhe alguém do Elo de memória (com todo respeito)" },
  { emoji: "🦁", text: "Sua versão Daniel: você sobrevivendo à cova (pode ser o seu cachorro)" },
  { emoji: "🛌", text: "Você “indo dormir cedo hoje”" },
  { emoji: "👯", text: "Você e um amigo recriando uma capa de filme" },
  { emoji: "🥔", text: "Dê um rosto pra uma fruta, legume ou objeto" },
  { emoji: "📦", text: "Você quando diz “tô chegando” e nem saiu de casa" },
  { emoji: "😎", text: "Pose de influenciador no lugar menos glamouroso que achar" },
  { emoji: "🌳", text: "Sua versão Zaqueu: você tentando enxergar alguma coisa" },
  { emoji: "🍫", text: "Sua cara quando pedem “me dá um pedaço?”" },
  { emoji: "🏆", text: "A conquista mais inútil da sua vida" },
  { emoji: "🎒", text: "A coisa mais estranha que tá no seu bolso ou na sua bolsa" },
  { emoji: "☀️", text: "Você vs. o calor de hoje" },
  { emoji: "🤣", text: "A foto mais engraçada da sua galeria" },
];
const FUNNY_FROM = Date.UTC(2026, 11, 18) / 86_400_000;

function todayBR(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
}

/** Tema de hoje: dia do calendário (SP) desde 1970, módulo 30 — um tema por dia, em rodízio. */
export function dailyFeedTheme(): DailyTheme {
  const [y, m, d] = todayBR().split("-").map(Number);
  const day = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  const list = day >= FUNNY_FROM ? FUNNY_THEMES : THEMES;
  return list[day % list.length];
}

/** Só o texto (com o emoji na frente), pra mostrar dentro do formulário de postar. */
export function dailyFeedPrompt(): string {
  const t = dailyFeedTheme();
  return `${t.emoji} ${t.text}`;
}
