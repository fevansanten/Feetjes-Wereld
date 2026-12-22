/*

  Bronnen:
  https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
  https://www.w3schools.com/js/js_htmldom_eventlistener.asp
  https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event
  https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect
  https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration/setProperty
  https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerleave_event

  De technieken met behulp van ChatGPT toegepast op mijn eigen 3D-kamer.
*/

/**************************
 * MARK: Elementen selecteren
 **************************/
/* De benodigde HTML-elementen selecteren */
const raam = document.querySelector("#wandelraam");
const popup = document.querySelector("#kamer-popup");
const sluiten = document.querySelector(".sluiten");

const ruimtes = document.querySelectorAll(
  /* Selecteert de wandelkamer en YouTube-kamer, zodat dezelfde muisinteractie op beide kamers toegepast kan worden. */
  "#kamer-popup .perspectief, #youtubekamer",
);

/* Rekening houden met gebruikers die minder beweging willen */
const minderBeweging = window.matchMedia("(prefers-reduced-motion: reduce)");

/**************************
 * MARK: Kamer openen
 **************************/
/* De popup openen wanneer er op het raam wordt geklikt */
raam.addEventListener("click", () => {
  /* Luisteren of de gebruiker op het raam klikt */
  popup.showModal();
});

/**************************
 * MARK: Kamer sluiten
 **************************/
/* De popup sluiten wanneer er op het kruisje wordt geklikt */
sluiten.addEventListener("click", () => {
  popup.close();
});

/**************************
 * MARK: Muisbeweging
 **************************/

ruimtes.forEach((perspectief) => {
  const kamer = perspectief.querySelector(".kamer");

  perspectief.addEventListener("pointermove", (event) => {
    if (minderBeweging.matches) return;

    /* De positie van de muis binnen het perspectief berekenen */
    const ruimte = perspectief.getBoundingClientRect();
    const x = (event.clientX - ruimte.left) / ruimte.width;
    const y = (event.clientY - ruimte.top) / ruimte.height;

    /* De kamer maximaal 20 graden naar iedere kant laten draaien */
    const rotateY = (x - 0.5) * 40;
    const rotateX = (0.5 - y) * 40;

    /* De berekende draaiing doorgeven aan de CSS-variabelen */
    kamer.style.setProperty("--rotate-y", `${rotateY}deg`);
    kamer.style.setProperty("--rotate-x", `${rotateX}deg`);
  });

  /**************************
   * MARK: Muis verlaat kamer
   **************************/
  /* De kamer terug laten draaien naar de oorspronkelijke positie */
  perspectief.addEventListener("pointerleave", () => {
    kamer.style.setProperty("--rotate-x", "0deg");
    kamer.style.setProperty("--rotate-y", "0deg");
  });
});
