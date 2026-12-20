NextDrive

Site para ajudar a escolher o próximo carro: compara preço, consumo, gasto com gasolina, revenda estimada e custo total de cada modelo, tudo em uma única página.

Projeto de estudo feito com HTML, CSS e JavaScript puro, sem backend e sem frameworks.

Funcionalidades

• Cards dos carros com marca, modelo, ano, versão, preço, consumo, velocidade máxima e itens internos
• Filtros por marca, faixa de preço e busca por modelo, funcionando juntos
• Ordenação por menor preço, maior preço, mais econômico e mais rápido
• Calculadora de gasolina: informe os km rodados por mês e o preço do litro e veja o gasto mensal de cada carro, no uso de cidade, estrada ou misto
• Revenda estimada, perda de valor e custo total por anos de uso e quilometragem
• Comparador: marque até 3 carros e veja uma tabela lado a lado
• Favoritos salvos no navegador (localStorage)
• Tema escuro e claro
• Links para vídeos de review e de consumo de cada modelo no YouTube
• Contador de resultados e mensagem quando nenhum carro é encontrado

Carros cadastrados

Carro	Versão	Preço (R$)
Toyota Corolla 2020	XEI 2.0 flex 16V Aut.	112.596
Honda Civic 2019	Sedan EX 2.0 Flex 16V Aut. 4p	107.970
Volkswagen Virtus 2024	Highline 200 TSI 1.0 Flex 12V Aut.	107.762
BMW 320i 2015	320iA 2.0 Turbo/ActiveFlex 16V/GP 4p	92.796

Tecnologias

• HTML5
• CSS3: variáveis, grid, flexbox, transições e temas por atributo
• JavaScript: manipulação do DOM, eventos, filter, sort, map e localStorage
• Fontes Inter e Montserrat, do Google Fonts

Como rodar

O projeto não precisa de instalação.

1. Baixe ou clone o repositório:
git clone https://github.com/SEU-USUARIO/nextdrive.git
2. Abra o arquivo index.html no navegador.

Se usar o VS Code, a extensão Live Server atualiza a página sozinha a cada alteração.

Como funciona

Os carros ficam em um array de objetos no arquivo JavaScript. A função aplicarFiltros lê os campos de marca, preço e busca e guarda o resultado em listaAtual. A função mostrarCarros ordena uma cópia dessa lista e cria um card para cada carro. Quando o usuário muda o km por mês, o preço do litro, o tipo de uso ou os anos de uso, a função atualizarTudo redesenha os cards e a tabela de comparação.

Cálculos

• Gasto mensal: km por mês ÷ consumo (km/l) × preço do litro. No uso misto, metade dos km é rodada na cidade e metade na estrada, somando os litros de cada parte.
• Revenda estimada: o carro perde 8% do valor por ano, com um desconto extra de 1,5% a cada 10.000 km rodados acima da média de 12.000 km por ano.
• Custo total: gasolina de todo o período mais a perda de valor.

Estimativas e limitações

• Os valores de revenda e custo total são estimativas baseadas em regras simples. A revenda real depende de conservação, cor, região e mercado.
• O custo total não inclui seguro, IPVA, manutenção nem financiamento.
• Os preços e o consumo foram digitados à mão e podem estar desatualizados. Confira na Tabela FIPE e na tabela do Inmetro antes de decidir uma compra.
• Os favoritos ficam salvos só no navegador e no computador em que foram marcados.

Próximos passos

☐ Adicionar mais carros (Argo, HB20, Siena e Gol)
☐ Comparação entre etanol e gasolina (regra dos 70%)
☐ Página de detalhes de cada carro
☐ Carregar os dados de um arquivo JSON com fetch()
☐ Modelo 3D que muda de cor
☐ Migrar para React, criar uma API com Node e guardar os carros no PostgreSQL

Créditos

• Preços: Tabela FIPE
• Consumo: Programa Brasileiro de Etiquetagem Veicular (Inmetro)
• Fontes: Google Fonts
• Projeto desenvolvido com a ajuda do Claude, da Anthropic, como parte dos meus estudos de Engenharia de Software
