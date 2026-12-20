const carros = [
    { marca: "Toyota", 
      modelo: "Corolla", 
      ano: 2020,
      versao: "XEI 2.0 flex 16V Aut.",
      preco: 112596,
    
    
    cores: ["Branco", "Prata", "Preto", "Cinza", "Azul"],   
    consumoEstrada: 14.5,
    consumoCidade:11.8,
    velocidadeMax: 205,
    itensInternos: ["Ar-condicionado", "Banco de couro", "Computador de bordo", "Câmera de ré", "Controle de estabilidade"],
    },

    { marca: "Honda", 
      modelo: "Civic", 
      ano: 2019,
      versao: "Civic Sedan EX 2.0 Flex 16V Aut.4p",
      preco: 107970,
    
    cores: ["Branco", "Prata", "Preto", "Cinza", "Azul"],   
    consumoEstrada: 11.7,
    consumoCidade: 11,
    velocidadeMax: 197,
    itensInternos: ["Ar-condicionado", "Banco de Tecido", "Painel digital", "Sensor crepuscular", "Controle de estabilidade"],
    },

    { marca: "Volkswagen", 
      modelo: "Virtus", 
      ano: 2024,
      versao: "VIRTUS Highline 200 TSI 1.0 Flex 12V Aut",
      preco: 107762,
    
    cores: ["Branco", "Preto", "Cinza", "Azul"],   
    consumoEstrada: 15.9,
    consumoCidade: 12.3,
    velocidadeMax: 200,
    itensInternos: ["Ar-condicionado automático digital", "Central multimídia touchscreen com App-Connect", "Bancos com revestimento sintético", "Sensor de estacionamento traseiro", "Piloto automático (cruise control)"],
    },

    { marca: "BMW", 
      modelo: "320i", 
      ano: 2015,
      versao: "320iA 2.0 Turbo/ActiveFlex 16V/GP 4p",
      preco: 92796,
    
    
    cores: ["Branco", "Preto", "Cinza", "Azul",],   
    consumoEstrada: 13.0,
    consumoCidade: 9.0,
    velocidadeMax: 235,
    itensInternos: ["Ar-condicionado automático digital dual-zone", "Bancos em couro", "Sistema multimídia iDrive com tela central", "Sensor de estacionamento traseiro", "Piloto automático (cruise control)"],
    }
];

const lista = document.getElementById("lista-carros");
const contador = document.getElementById("contador");
let listaAtual = carros;
let selecionados = [];
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

function mostrarCarros(listaDeCarros) {
    
    lista.innerHTML = "";
    contador.textContent = `Mostrando ${listaDeCarros.length} de ${carros.length} carros`
    if (listaDeCarros.length === 0) {
        lista.innerHTML = "<p>Nenhum carro encontrado com os filtros aplicados.</p>";
        return;
    }    
        const ordenada = [...listaDeCarros];
        const criterio = document.getElementById("ordenar").value;
        if (criterio === "menor-preco") {
            ordenada.sort((a, b) => a.preco - b.preco);
        } else if (criterio === "maior-preco") {
            ordenada.sort((a, b) => b.preco - a.preco);
        } else if (criterio === "economico") {
            ordenada.sort((a, b) => b.consumoCidade - a.consumoCidade);
        } else if (criterio === "rapido") {
            ordenada.sort((a, b) => b.velocidadeMax - a.velocidadeMax);
        }
        ordenada.forEach(function(carro) {
            const card = document.createElement("div");
            card.className = "card";
            const termoBusca = `${carro.marca} ${carro.modelo} ${carro.ano} review`;
            const linkVideos = "https://www.youtube.com/results?search_query=" + encodeURIComponent(termoBusca);
            const termoConsumo = `${carro.marca} ${carro.modelo} ${carro.ano} consumo`;
            const linkConsumo = "https://www.youtube.com/results?search_query=" + encodeURIComponent(termoConsumo);
            const anos = Number(document.getElementById("anos-uso").value);
            const revenda = calcularRevenda(carro);
            const perda = carro.preco - revenda;
            const gastoTotal = calcularGasto(carro) * 12 * anos + perda;
            card.innerHTML = `<div class="card-topo marca-${carro.marca.toLowerCase()}">
                                <span class="card-marca">${carro.marca}</span>
                                <button class="btn-fav">${favoritos.includes(carro.modelo) ? "♥" : "♡"}</button>
                              </div>

                              <div class="card-corpo">
                                <h2>${carro.modelo} <small>${carro.ano}</small></h2>
                                <p class="detalhe">${carro.versao}</p>
                                <p class="preco">R$ ${carro.preco.toLocaleString("pt-BR")}</p>

                                <div class="stats">
                                  <div><span>Cidade</span><strong>${carro.consumoCidade} km/l</strong></div>
                                  <div><span>Velocidade</span><strong>${carro.velocidadeMax} km/h</strong></div>
                                  <div><span>Gasto/mês</span><strong>R$ ${calcularGasto(carro).toFixed(0)}</strong></div>
                                </div>

                                <details>
                                  <summary>Mais detalhes</summary>
                                  <p class="detalhe">Consumo na estrada: ${carro.consumoEstrada} km/l</p>
                                  <p class="detalhe">Revenda em ${anos} anos: R$ ${revenda.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}</p>
                                  <p class="perda">Perda de valor: R$ ${perda.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}</p>
                                  <p class="total">Custo total em ${anos} anos: R$ ${gastoTotal.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}</p>
                                  <p class="detalhe">Itens: ${carro.itensInternos.join(", ")}</p>
                                </details>
                              </div>

                              <div class="card-rodape">
                                  <label class="comparar"><input type="checkbox" ${selecionados.includes(carro.modelo) ? "checked" : ""}> Comparar</label>
                                  <a class="btn-video" href="${linkVideos}" target="_blank">Vídeos</a>
                                  <a class="btn-video" href="${linkConsumo}" target="_blank">Consumo</a>
                              </div>`;
            const botaoFav = card.querySelector(".btn-fav");
            botaoFav.addEventListener("click", function () {
                if (favoritos.includes(carro.modelo)) {
                    favoritos = favoritos.filter(function (m) {
                        return m !== carro.modelo;
                    });
                } else {
                    favoritos.push(carro.modelo);
                }
                localStorage.setItem("favoritos", JSON.stringify(favoritos));
                atualizarTudo();
            });
        const caixa = card.querySelector(".comparar input");
        caixa.addEventListener("change", function () {
            if (caixa.checked) {
                if (selecionados.length >= 3) {
                  caixa.checked = false;
                  alert("Você pode comparar no máximo 3 carros.");
                  return  
                }

                selecionados.push(carro.modelo);
            } else {
              selecionados = selecionados.filter(function (m) {
                return m !== carro.modelo;
              });
            }
            mostrarComparacao();
        })

        lista.appendChild(card);
        });
}

mostrarCarros(carros);
function mostrarComparacao() {
    const area = document.getElementById("comparador");
    const escolhidos = carros.filter(function (c) {
        return selecionados.includes(c.modelo);
    });

    if (escolhidos.length < 2){
        area.innerHTML ="";
        return;
    }

    function moeda(n) {
        return n.toLocaleString("pt-BR", {style: "currency", currency: "BRL", maximumFractionDigits: 0});
    }

    function linha(titulo, pegar) {
        let h = `<tr><td>${titulo}</td>`;
        escolhidos.forEach(function (c) {
            h += `<td>${pegar(c)}</td>`;
        });
        return h + "<tr>";
    }
    let html = "<table class='tabela'><tr><th></th>";
    escolhidos.forEach(function (c) {
        html += `<th>${c.marca} ${c.modelo}</th>`;
    });
    html += "</tr>";

    html += linha("preço", function(c) {return moeda(c.preco);});
    html += linha("Consumo cidade", function(c) {return c.consumoCidade + " km/l";});
    html += linha("Gasto mensal", function(c) {return moeda(calcularGasto(c));});
    html += linha("Velocidade máxima", function(c) {return c.velocidadeMax + " km/h";});
    html += linha("Revenda estimada", function(c) {return moeda(calcularRevenda(c));});

    html += "</table>";
    area.innerHTML = html;
}

const filtro = document.getElementById("filtro-marca").addEventListener("change", aplicarFiltros);
const filtroPreco = document.getElementById("filtro-preco").addEventListener("change", aplicarFiltros);


function calcularGasto(carro) {
  const km = Number(document.getElementById("km-mes").value);
  const precoLitro = Number(document.getElementById("preco-litro").value);
  const tipo = document.getElementById("tipo-uso").value;
  let gasto;

  if (tipo === "cidade") {
    gasto = (km / carro.consumoCidade) * precoLitro;
} else if (tipo === "estrada") {
    gasto = (km / carro.consumoEstrada) * precoLitro;
} else {
    const litros = (km / 2) / carro.consumoCidade + (km / 2) / carro.consumoEstrada;
    gasto = litros * precoLitro;
}

return gasto;
}

function calcularRevenda(carro) {
    const kmMes = Number(document.getElementById("km-mes").value);
    const anos = Number(document.getElementById("anos-uso").value);

    const kmTotal = kmMes * 12 * anos;
    const kmExcesso = Math.max(0, kmTotal - 12000 * anos);

    const valorPorTempo = carro.preco * (0.92 ** anos);
    const ajusteKm = (kmExcesso / 10000) * 0.015;

    return valorPorTempo * (1 - ajusteKm);
}

document.getElementById("km-mes").addEventListener("input", atualizarTudo);

document.getElementById("preco-litro").addEventListener("input", atualizarTudo); 

document.getElementById("tipo-uso").addEventListener("change", atualizarTudo);

document.getElementById("ordenar").addEventListener("change", function() {
    mostrarCarros(listaAtual);
});

function aplicarFiltros() {
    const marca = document.getElementById("filtro-marca").value;
    const faixa = document.getElementById("filtro-preco").value;
    const texto = document.getElementById("busca").value.toLowerCase();

    listaAtual = carros.filter(function(carro) {
        const passaMarca = marca === "todas" || carro.marca === marca;

        let passaPreco = true;
        if (faixa === "ate100") {
            passaPreco = carro.preco <= 100000;
        } else if (faixa === "100a110") {
            passaPreco = carro.preco > 100000 && carro.preco <= 110000;
        } else if (faixa === "acima110") {  
            passaPreco = carro.preco > 110000;  
        }

        const passaBusca = carro.modelo.toLowerCase().includes(texto);

        return passaMarca && passaPreco && passaBusca;
    });

    mostrarCarros(listaAtual);  
}   

document.getElementById("busca").addEventListener("input", aplicarFiltros);

document.getElementById("anos-uso").addEventListener("input", atualizarTudo);

function atualizarTudo(){
    mostrarCarros(listaAtual);
    mostrarComparacao();
}

document.getElementById("btn-tema").addEventListener("click", function() {
    const html = document.documentElement;
    const novo = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme", novo);
    localStorage.setItem("tema", novo);
})

const painel = document.getElementById("painel");

document.getElementById("btn-menu").addEventListener("click", function () {
    painel.classList.toggle("aberto");
});