function criaCalculadora() {
  return {
    display: document.querySelector('.display'),

    inicia() {
      this.cliqueBotoes();
      this.pressionaEnter();
    },

    cliqueBotoes() {
      document.addEventListener('click', (e) => {
        const el = e.target;

        // números e operadores
        if (el.classList.contains('btn-num')) {
          this.addNoDisplay(el.innerText);
        }

        // clear
        if (el.classList.contains('btn-clear')) {
          this.clearDisplay();
        }

        // delete
        if (el.classList.contains('btn-del')) {
          this.apagaUm();
        }

        // igual
        if (el.classList.contains('btn-eq')) {
          this.realizaConta();
        }
      });
    },

    addNoDisplay(valor) {
      this.display.value += valor;
      this.display.focus();
    },

    clearDisplay() {
      this.display.value = '';
    },

    apagaUm() {
      this.display.value = this.display.value.slice(0, -1);
    },

    realizaConta() {
      let conta = this.display.value;

      try {
        conta = eval(conta);

        if (!conta && conta !== 0) {
          alert('Conta inválida');
          return;
        }

        this.display.value = conta;
      } catch (e) {
        alert('Conta inválida');
        return;
      }
    },

    pressionaEnter() {
      this.display.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          this.realizaConta();
        }
      });
    },
  };
}

const calculadora = criaCalculadora();
calculadora.inicia();
