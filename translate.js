// translate all at once with google
// https://www.w3schools.com/howto/howto_google_translate.asp

// custom translations with javascript

const translations = {
  en: {
    "page-title": "This is the page title",
    "buy-button": "Buy this pizza",
  },
  fi: {
    "page-title": "Tämä on sivun otsikko",
    "buy-button": "Osta tämä pizza",
  },
};

let currentLanguage = "en";

const switchLanguage = () => {
  currentLanguage = "fi";

  renderLocalizedContent();
};

const translate = (key) => {
  return translations[currentLanguage][key];
};

/* html:
<button id="switch-language-fi">Suomi</button>
<button id="switch-language-en">English</button>
*/

document.querySelector("#switch-language-fi").addEventListener("click", () => {
  switchLanguage("fi");
});

document.querySelector("#switch-language-en").addEventListener("click", () => {
  switchLanguage("en");
});

const createPageTitle = () => {
  const html = `
    <h1>${translate("page-title")}</h1>
  `;

  document.querySelector("#page-title-container").innerHTML = html;
};

const createBuyPizzaButton = () => {
  const html = `
    <button id="buy-pizza">${translate("buy-button")}</button>
  `;

  document.querySelector("#pizza-button-container").innerHTML = html;
};

const renderLocalizedContent = () => {
  createBuyPizzaButton();
  createPageTitle();
};
