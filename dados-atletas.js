class Atleta {
	constructor(nome, idade, peso, altura, notas) {
		this.nome = nome
		this.idade = idade
		this.peso = peso
		this.altura = altura
		this.notas = notas
	}

	calculaCategoria() { // para calcular a categoria do atleta;
		// Infantil: 9 a 11 anos
		// Juvenil: 12 e 13 anos
		// Intermediário: 14 e 15 anos
		// Adulto: 16 a 30 anos
		// Sem categoria: demais idades
		var idade = this.idade;
		if (idade >= 9 && idade < 12) {
			return "Infantil";
		}
		else if (idade >= 12 && idade < 14) {
			return "Juvenil";
		}
		else if (idade >= 14 && idade < 16) {
			return "Intermediário";
		}
		else if (idade >= 16 && idade < 31) {
			return "Adulto";
		}
		else {
			return "Sem categoria";
		}
	}
	calculaIMC() { // para calcular o IMC do atleta;
		var peso = this.peso;
		var altura = this.altura;
		return peso / (altura * altura);
	}
	calculaMediaValida() { // para calcular a média válida do atleta.
		var notas = this.notas.slice().sort((x,y) => y-x);
		return notas.reduce((x,y) => x+y) / notas.length;
	}
	obtemNomeAtleta() { //, que retorna o nome do atleta
		return this.nome;
	}
	obtemIdadeAtleta() { //, que retorna a idade do atleta
		return this.idade;
	}
	obtemPesoAtleta() { //, que retorna o peso do atleta
		return this.peso;
	}
	obtemNotasAtleta() { //, que retorna as notas do atleta
		return this.notas;
	}
	obtemCategoria() { //, que retorna a categoria do atleta
		return this.calculaCategoria();
	}
	obtemIMC() { //, que retorna o IMC do atleta
		return this.calculaIMC();
	}
	obtemMediaValida() {//, que retorna a média válida do atleta
		return this.calculaMediaValida();
	}
}

// Declara o atleta
const atleta = new Atleta("Cesar Abascal",
	30, 80, 1.70,
	[10, 9.34, 8.42, 10, 7.88]);
