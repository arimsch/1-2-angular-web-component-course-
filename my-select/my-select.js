class MySelect extends HTMLElement {
  constructor() {
    super();

    this.selectTemplates = {
      mainElContent: (selectPopupOptions) => `
        <button class="select-button">Здесь будет выбранная опция</button>
        <div class="select-popup">
          <input placeholder="Search..." />
          ${selectPopupOptions}
        </div>
      `,

      option: (data) => `
        <label class="option" data-value="${data.value}">
          <input type="checkbox"/>
          ${data.textContent}
        </label>
      `,

      selectPopupOptions: (options) => `
        <div class="select-popup-options">
          ${options}
        </div>
      `,
    };
  }

  #selectButton;
  #selectPopup;
  #selectPopupSearch;
  #optionsBox;

  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.#createTemplate();
  }

  #createTemplate() {
    const options = Array.from(this.querySelectorAll("option"));
    this.#removeOptions();
    const selectPopupOptions = this.#renderOptions(options);
    const template = document.createElement("template");
    template.innerHTML =
      this.#getStyles() +
      this.selectTemplates.mainElContent(selectPopupOptions);
    this.shadowRoot.append(template.content.cloneNode(true));
    this.#initElements();
  }

  #renderOptions(options) {
    const optionsHTML = options
      .map((opt) => this.selectTemplates.option(opt))
      .join("");
    return this.selectTemplates.selectPopupOptions(optionsHTML);
  }

  #removeOptions() {
    this.querySelectorAll("option").forEach((opt) => opt.remove());
  }

  #initElements() {
    this.#selectButton = this.shadowRoot.querySelector(".select-button");
    this.#selectPopup = this.shadowRoot.querySelector(".select-popup");
    this.#selectPopupSearch = this.shadowRoot.querySelector(
      ".select-popup-search",
    );
    this.#optionsBox = this.shadowRoot.querySelector(".select-popup-options");
  }

  #getStyles() {
    return `
      <style>
        :host {
          display: inline-block;
        }
      </style>
    `;
  }
}

customElements.define("my-select", MySelect);
