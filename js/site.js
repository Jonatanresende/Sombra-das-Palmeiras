// Preencha com o WhatsApp da pousada, só dígitos, com 55 e DDD (ex.: "5585XXXXXXXXX").
const WHATSAPP = "";

const $ = (s) => document.querySelector(s);
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#ano").textContent = new Date().getFullYear();

// Menu e topo
const topo = $(".topo");
const botaoMenu = $(".menu-botao");
const alternarMenu = (abrir) => {
  topo.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-expanded", abrir);
};
botaoMenu.addEventListener("click", () => alternarMenu(!topo.classList.contains("aberto")));
$("#menu").addEventListener("click", () => alternarMenu(false));
addEventListener("keydown", (e) => e.key === "Escape" && alternarMenu(false));
const marcarTopo = () => topo.classList.toggle("rolou", scrollY > 40);
addEventListener("scroll", marcarTopo, { passive: true });
marcarTopo();

// Fotos do topo
const fotos = document.querySelectorAll(".slides img");
const pausa = $(".pausa");
let atual = 0;
let pausado = semMovimento;
pausa.hidden = semMovimento;
setInterval(() => {
  if (pausado || document.hidden) return;
  fotos[atual].classList.remove("ativo");
  atual = (atual + 1) % fotos.length;
  fotos[atual].classList.add("ativo");
}, 6000);
pausa.addEventListener("click", () => {
  pausado = !pausado;
  pausa.textContent = pausado ? "Retomar fotos" : "Pausar fotos";
  pausa.setAttribute("aria-pressed", pausado);
});

// Reserva
const form = $("#form-reserva");
const { entrada, saida, quarto, hospedes } = form.elements;
const iso = (d) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const diaSeguinte = (texto) => {
  const d = new Date(texto + "T12:00");
  d.setDate(d.getDate() + 1);
  return iso(d);
};
entrada.min = iso(new Date());
saida.min = diaSeguinte(entrada.min);
entrada.addEventListener("change", () => {
  if (!entrada.value) return;
  saida.min = diaSeguinte(entrada.value);
  if (saida.value && saida.value < saida.min) saida.value = "";
});

document.querySelectorAll("[data-quarto]").forEach((link) => {
  link.addEventListener("click", () => { quarto.value = link.dataset.quarto; });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!WHATSAPP) {
    $(".aviso").textContent = "A consulta pelo site ainda não está ativa.";
    return;
  }
  const br = (v) => v.split("-").reverse().join("/");
  const texto = `Olá! Quero consultar uma estadia.\nEntrada: ${br(entrada.value)}\nSaída: ${br(saida.value)}\nHóspedes: ${hospedes.value}\nAcomodação: ${quarto.value}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

// Animação ao rolar
const alvos = document.querySelectorAll(".revela");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
      if (!item.isIntersecting) return;
      item.target.classList.add("visivel");
      observador.unobserve(item.target);
    });
  }, { threshold: 0.15 });
  alvos.forEach((el) => observador.observe(el));
} else {
  alvos.forEach((el) => el.classList.add("visivel"));
}
