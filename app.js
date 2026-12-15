const translations = {
    ja: {
	header: "魔法の世界より",
	title: "ホグワーツから挑戦状",
	hint1: "封筒をクリックしてみて！",
	hint2: "出欠の回答を忘れずに！（ページ下部）",
	footer: "どんなに暗い時代でも、幸福は見つけられる。明かりをつけることさえ忘れなければ。",
    },
    "pt-BR": {
        header: "Diretamente do mundo da magia",
	title: "Carta de Hogwarts",
	hint1: "Clique no envelope e veja a magia acontecer!",
	hint2: "Não esqueça de marcar presença! (No fim da página)",
	footer: "\"A felicidade pode ser encontrada mesmo nas horas mais difíceis, se você lembrar de acender a luz.\""
    }
};

const envelope = document.getElementById("openLetter");
const invitation = document.getElementById("letter");

function getInitialLanguage() {
    const languages = navigator.languages?.length >= 1 ? 
                      navigator.languages : 
                      [navigator.languages];
    const ptBr = (language) => language.toLowerCase().startsWith("pt");
    return languages.some(ptBr) ? "pt-BR" : "ja";
}

function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
	element.textContent = translations[lang][key];
    });
    
}

const init_lang = getInitialLanguage();
setLanguage(init_lang);

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("is-open")) return;

  envelope.classList.add("is-open");
  envelope.setAttribute("aria-expanded", "true");
  document.documentElement.classList.remove("locked");

  const layout = document.createElement("div");
  layout.className = "invitation-layout";
  const invitation = document.createElement("img");

  if (init_lang == "pt-BR") {
     invitation.src = "./assets/convite_virtual_br.jpg"
     invitation.alt = "Convite"
  } else {
     invitation.src = "./assets/convite_virtual_jp.jpg"
     invitation.alt = "招待状"
  }
  
  const actions = document.createElement("nav");
  actions.className = "invitation-actions";
  actions.setAttribute("aria-label", "Invitation Link");

  const rsvp = document.createElement("a");
  rsvp.className = "invitation-link";
  rsvp.href = "https://forms.gle/mMzMhuUkz4jbbtvQ8";
  rsvp.textContent = init_lang === "pt-BR" ? "Confirmar presença" : "出欠のご連絡";

  const gifts = document.createElement("a"); 
  gifts.className = "invitation-link";
  gifts.href = init_lang === "pt-BR" ? "./gift_list_br.html" : "./gift_list_jp.html";
  gifts.textContent = init_lang === "pt-BR" ? "Lista de presentes" : "ギフトリスト";

  actions.append(rsvp, gifts);
  layout.append(invitation, actions);
  document.querySelector("#letter").append(layout);

  window.setTimeout(() => {
    invitation.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 850);
});
