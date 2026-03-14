class QAItem {
  constructor(question, answer) {
    this.question = question;
    this.answer = answer;
    this.isOpen = false;
    this.element = null;
  }

  toggleVisibility() {
    this.isOpen = !this.isOpen;
    this.updateCue();
  }

  updateCue() {
    if (this.isOpen) {
      this.element.classList.add("open");
    } else {
      this.element.classList.remove("open");
    }
  }

  render() {
    const item = document.createElement("div");
    item.classList.add("qa-item");

    const question = document.createElement("div");
    question.classList.add("qa-question");
    question.innerHTML = `<span>${this.question}</span><span class="qa-icon">+</span>`;

    const answer = document.createElement("div");
    answer.classList.add("qa-answer");
    answer.textContent = this.answer;

    item.appendChild(question);
    item.appendChild(answer);

    question.addEventListener("click", () => {
      this.toggleVisibility();
    });

    this.element = item;
    return item;
  }
}

const qaData = [
  new QAItem(
    "What is HTML?",
    "HTML stands for HyperText Markup Language. It is used to create the structure of web pages using elements like headings, paragraphs, links, and images.",
  ),
  new QAItem(
    "What is CSS?",
    "CSS stands for Cascading Style Sheets. It is used to style HTML elements by controlling colors, fonts, spacing, and layout.",
  ),
  new QAItem(
    "What is JavaScript?",
    "JavaScript is a programming language that makes web pages interactive. It can respond to user actions, update content, and communicate with servers.",
  ),
  new QAItem(
    "What is OOP?",
    "OOP stands for Object-Oriented Programming. It is a way of writing code using classes and objects. A class is a blueprint, and an object is created from that blueprint.",
  ),
  new QAItem(
    "What does the QAItem class do?",
    "The QAItem class stores a question and answer. It has methods to toggle the answer visibility, update the + or - icon, and render the HTML on the page.",
  ),
];

const container = document.getElementById("faq-container");

qaData.forEach((item) => {
  container.appendChild(item.render());
});
