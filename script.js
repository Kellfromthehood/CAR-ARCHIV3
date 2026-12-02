function pesquisar() {
    const campo = document.getElementById("campoPesquisa");
    const pesquisa = campo.value.trim();

    if (pesquisa === "") {
        alert("Digite o nome de um carro ou peça.");
        return;
    }

    const normalizar = texto => String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

    const termo = normalizar(pesquisa);

    // PESQUISAR MODELOS
    for (const marca in modelosPorMarca) {
        const modelosOriginais = modelosPorMarca[marca];

        const modelos = Array.isArray(modelosOriginais)
            ? modelosOriginais
            : Object.keys(modelosOriginais);

        const modeloEncontrado = modelos.find(modelo =>
            normalizar(modelo).includes(termo)
        );

        if (modeloEncontrado) {
            verModelo(marca, modeloEncontrado);
            return;
        }
    }

    // PESQUISAR MARCAS
    const marcaEncontrada = Object.keys(modelosPorMarca).find(marca =>
        normalizar(marca).includes(termo)
    );

    if (marcaEncontrada) {
        const cards = document.querySelectorAll("#carros .card");

        for (const card of cards) {
            const titulo = card.querySelector("h3");

            if (titulo && normalizar(titulo.textContent) === normalizar(marcaEncontrada)) {
                card.querySelector("button").click();
                return;
            }
        }

        alert("Marca encontrada, mas seu card não foi localizado.");
        return;
    }

    // PESQUISAR PEÇAS
    const pecas = [
        "Motor",
        "Freios",
        "Suspensão",
        "Sistema elétrico"
    ];

    const pecaEncontrada = pecas.find(peca =>
        normalizar(peca).includes(termo)
    );

    if (pecaEncontrada) {
        abrirPeca(pecaEncontrada);
        return;
    }

    alert("Nenhum carro, marca ou peça foi encontrado.");
}

function abrirPeca(nomeDaPeca) {

    const fichasPecas = {

        "Motor": {
            descricao: "O motor é responsável por transformar a energia do combustível em energia mecânica, gerando movimento para o veículo.",
            componentes: "Pistões, cilindros, virabrequim, bielas e válvulas.",
            funcionamento: "O motor realiza ciclos de admissão, compressão, combustão e escape.",
            importancia: "É o principal conjunto responsável pela movimentação do veículo."
        },

        "Freios": {
            descricao: "O sistema de freios permite reduzir a velocidade e parar o veículo com segurança.",
            componentes: "Discos, pastilhas, pinças, tambores e fluido de freio.",
            funcionamento: "Ao pressionar o pedal, a pressão hidráulica aciona os componentes responsáveis pela frenagem.",
            importancia: "É essencial para a segurança do motorista e dos passageiros."
        },

        "Suspensão": {
            descricao: "A suspensão conecta as rodas à estrutura do veículo e ajuda a absorver irregularidades do solo.",
            componentes: "Amortecedores, molas, braços, buchas e barras estabilizadoras.",
            funcionamento: "Seus componentes absorvem impactos e ajudam a manter os pneus em contato com o solo.",
            importancia: "Proporciona estabilidade, conforto e controle durante a condução."
        },

        "Sistema elétrico": {
            descricao: "O sistema elétrico fornece e distribui energia para os equipamentos elétricos do veículo.",
            componentes: "Bateria, alternador, motor de partida, fusíveis e fiação.",
            funcionamento: "A bateria armazena energia e o alternador gera eletricidade enquanto o motor funciona.",
            importancia: "Permite o funcionamento da partida, iluminação, sensores e equipamentos eletrônicos."
        }

    };

    const peca = fichasPecas[nomeDaPeca];

    if (!peca) {
        alert("Informações não encontradas.");
        return;
    }

    let ficha = document.getElementById("fichaTecnica");

    if (!ficha) {
        ficha = document.createElement("section");
        ficha.id = "fichaTecnica";
        ficha.className = "secao";
        document.querySelector("main").appendChild(ficha);
    }

    ficha.innerHTML = `
        <div class="ficha-cabecalho">
            <p class="subtitulo">CATÁLOGO DE PEÇAS</p>
            <h2>Ficha informativa</h2>
            <h3><span>${nomeDaPeca}</span></h3>
            <p>${peca.descricao}</p>
        </div>

        <div class="ficha-informacoes">

            <div class="ficha-item">
                <span>Componentes principais</span>
                <strong>${peca.componentes}</strong>
            </div>

            <div class="ficha-item">
                <span>Funcionamento</span>
                <strong>${peca.funcionamento}</strong>
            </div>

            <div class="ficha-item">
                <span>Importância</span>
                <strong>${peca.importancia}</strong>
            </div>

        </div>

        <button class="botao-voltar" onclick="voltarCatalogoPecas()">
            Voltar ao catálogo
        </button>
    `;

    ficha.scrollIntoView({ behavior: "smooth" });
}

function voltarCatalogoPecas() {
    document.getElementById("fichaTecnica").remove();

    document.getElementById("pecas").scrollIntoView({
        behavior: "smooth"
    });
}
function abrirSistema(nomeDoSistema) {

    const fichasSistemas = {

        "Sistema do motor": {
            descricao: "O sistema do motor é responsável por gerar a energia necessária para movimentar o veículo.",
            componentes: "Bloco do motor, pistões, cilindros, válvulas, virabrequim e cabeçote.",
            funcionamento: "Transforma a energia do combustível em movimento mecânico por meio da combustão.",
            importancia: "É essencial para o funcionamento e a movimentação do veículo."
        },

        "Sistema de freios": {
            descricao: "O sistema de freios permite reduzir a velocidade e parar o veículo.",
            componentes: "Discos, pastilhas, pinças, tambores e fluido de freio.",
            funcionamento: "Ao pressionar o pedal, a pressão hidráulica aciona os mecanismos de frenagem.",
            importancia: "É fundamental para a segurança do motorista e dos passageiros."
        },

        "Sistema de suspensão": {
            descricao: "O sistema de suspensão conecta as rodas à estrutura do veículo e absorve impactos.",
            componentes: "Amortecedores, molas, braços, buchas e barras estabilizadoras.",
            funcionamento: "Absorve irregularidades do solo e ajuda a manter os pneus em contato com a pista.",
            importancia: "Proporciona conforto, estabilidade e controle."
        },

        "Sistema elétrico": {
            descricao: "O sistema elétrico fornece energia aos equipamentos elétricos e eletrônicos do veículo.",
            componentes: "Bateria, alternador, motor de partida, fusíveis e fiação.",
            funcionamento: "A bateria armazena energia e o alternador produz eletricidade durante o funcionamento do motor.",
            importancia: "Permite o funcionamento da partida, iluminação e equipamentos eletrônicos."
        },

        "Sistema de arrefecimento": {
            descricao: "O sistema de arrefecimento controla a temperatura do motor.",
            componentes: "Radiador, bomba d'água, ventoinha, válvula termostática e líquido de arrefecimento.",
            funcionamento: "Circula o líquido de arrefecimento pelo motor para retirar o excesso de calor.",
            importancia: "Evita o superaquecimento e ajuda a preservar o motor."
        },

        "Sistema de combustível": {
            descricao: "O sistema de combustível armazena e fornece combustível ao motor.",
            componentes: "Tanque, bomba de combustível, filtros, tubulações e injetores.",
            funcionamento: "Transporta e controla a quantidade de combustível enviada ao motor.",
            importancia: "Garante o fornecimento adequado de combustível para o funcionamento do veículo."
        },

        "Sistema de direção": {
            descricao: "O sistema de direção permite controlar a trajetória do veículo.",
            componentes: "Volante, coluna de direção, caixa de direção, barras e terminais.",
            funcionamento: "Transmite os movimentos do volante para as rodas direcionais.",
            importancia: "Permite controlar a direção e realizar manobras com segurança."
        },

        "Sistema de escapamento": {
            descricao: "O sistema de escapamento conduz os gases produzidos pela combustão para fora do veículo.",
            componentes: "Coletor de escape, catalisador, tubos, silencioso e ponteira.",
            funcionamento: "Conduz os gases do motor, reduzindo ruídos e ajudando no controle de emissões.",
            importancia: "Contribui para reduzir a poluição e o ruído do veículo."
        }

    };

    const sistema = fichasSistemas[nomeDoSistema];

    if (!sistema) {
        alert("Informações não encontradas.");
        return;
    }

    const fichaAntiga = document.getElementById("fichaTecnica");

    if (fichaAntiga) {
        fichaAntiga.remove();
    }

    let ficha = document.createElement("section");

    ficha.id = "fichaTecnica";
    ficha.className = "secao";

    ficha.innerHTML = `
        <div class="ficha-cabecalho">
            <p class="subtitulo">CAR ARCHIVE / SISTEMAS</p>
            <h2>Ficha informativa</h2>
            <h3><span>${nomeDoSistema}</span></h3>
            <p>${sistema.descricao}</p>
        </div>

        <div class="ficha-informacoes">

            <div class="ficha-item">
                <span>Componentes principais</span>
                <strong>${sistema.componentes}</strong>
            </div>

            <div class="ficha-item">
                <span>Funcionamento</span>
                <strong>${sistema.funcionamento}</strong>
            </div>

            <div class="ficha-item">
                <span>Importância</span>
                <strong>${sistema.importancia}</strong>
            </div>

        </div>

        <button class="botao-voltar" onclick="voltarCatalogoSistemas()">
            Voltar aos sistemas
        </button>
    `;

    document.querySelector("main").appendChild(ficha);

    ficha.scrollIntoView({
        behavior: "smooth"
    });
}


function voltarCatalogoSistemas() {

    const ficha = document.getElementById("fichaTecnica");

    if (ficha) {
        ficha.remove();
    }

    document.getElementById("sistemas").scrollIntoView({
        behavior: "smooth"
    });

}
const modelosPorMarca = {

   "Volkswagen": {
    "Gol": {
        versao: "Gol Last Edition 1.0 MPI",
        ano: "2023",
        dados: {
            "Motor": "1.0 MPI aspirado, 3 cilindros, 999 cm³",
            "Potência": "84 cv (etanol) / 77 cv (gasolina)",
            "Torque": "10,4 kgfm (etanol) / 9,7 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Golf": {
        versao: "Golf GTI 2.0 TSI DSG",
        ano: "2019",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "230 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Velocidade máxima": "238 km/h",
            "Aceleração 0–100 km/h": "7 segundos",
            "Carroceria": "Hatch"
        }
    },

    "Jetta": {
        versao: "Jetta GLI 350 TSI",
        ano: "2024",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "231 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Polo": {
        versao: "Polo 1.0 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.0 TSI Turbo",
            "Potência": "116 cv",
            "Torque": "16,8 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Virtus": {
        versao: "Virtus Highline 200 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.0 TSI turbo, 3 cilindros, 999 cm³",
            "Potência": "128 cv (etanol) / 116 cv (gasolina)",
            "Torque": "20,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Velocidade máxima": "196 km/h",
            "Aceleração 0–100 km/h": "10 segundos",
            "Carroceria": "Sedã"
        }
    },

    "T-Cross": {
        versao: "T-Cross Highline 250 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.4 TSI turbo, 4 cilindros, 1.395 cm³",
            "Potência": "150 cv",
            "Torque": "25,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Velocidade máxima": "204 km/h (etanol) / 202 km/h (gasolina)",
            "Aceleração 0–100 km/h": "8,6 s (etanol) / 8,8 s (gasolina)",
            "Carroceria": "SUV"
        }
    },

    "Nivus": {
        versao: "Nivus Highline 200 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.0 TSI turbo, 3 cilindros, 999 cm³",
            "Potência": "128 cv (etanol) / 116 cv (gasolina)",
            "Torque": "20,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Velocidade máxima": "189 km/h (etanol) / 185 km/h (gasolina)",
            "Carroceria": "SUV cupê"
        }
    },

    "Tiguan": {
        versao: "Tiguan Allspace R-Line 2.0 TSI",
        ano: "2020",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "220 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 7 marchas",
            "Tração": "Integral 4Motion",
            "Combustível": "Gasolina",
            "Velocidade máxima": "223 km/h",
            "Aceleração 0–100 km/h": "6,8 segundos",
            "Carroceria": "SUV"
        }
    },

    "Passat": {
        versao: "Passat Highline 2.0 TSI",
        ano: "2019",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros",
            "Potência": "220 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Fusca": {
        versao: "Fusca 2.0 TSI",
        ano: "2014",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "211 cv",
            "Torque": "28,6 kgfm",
            "Câmbio": "DSG de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Velocidade máxima": "224 km/h",
            "Aceleração 0–100 km/h": "6,9 segundos",
            "Carroceria": "Cupê"
        }
    }
},

    "Chevrolet": [
        "Onix", "Cruze", "Camaro", "Tracker", "Equinox",
        "Montana", "S10", "Spin", "Cobalt", "Opala"
    ],

    "Fiat": [
        "Uno", "Palio", "Argo", "Cronos", "Mobi",
        "Fastback", "Pulse", "Toro", "Strada", "147"
    ],

    "Toyota": [
        "Corolla", "Corolla Cross", "Hilux", "Yaris",
        "SW4", "Etios", "Camry", "Supra", "RAV4", "Prius"
    ],

    "Honda": [
        "Civic", "Accord", "City", "Fit", "HR-V",
        "CR-V", "ZR-V", "NSX", "Prelude", "WR-V"
    ],

    "Ford": [
        "Mustang", "Focus", "Fusion", "Fiesta", "Ka",
        "Ranger", "Bronco", "Territory", "EcoSport", "GT"
    ],

    "BMW": [
        "M3", "M4", "M5", "M2", "320i",
        "330i", "X1", "X3", "X5", "i8"
    ],

    "Mercedes-Benz": [
        "Classe A", "Classe C", "Classe E", "Classe S",
        "AMG GT", "A45 AMG", "C63 AMG", "GLE", "GLC", "G-Class"
    ],

    "Audi": [
        "A3", "A4", "A5", "A6", "A8",
        "Q3", "Q5", "Q7", "R8", "RS6"
    ],

    "Porsche": [
        "911", "718 Cayman", "718 Boxster", "Cayenne",
        "Macan", "Panamera", "Taycan", "Carrera GT", "918 Spyder"
    ],

    "Ferrari": [
        "F40", "F50", "Enzo", "458 Italia", "488 GTB",
        "F8 Tributo", "296 GTB", "SF90", "LaFerrari", "12Cilindri"
    ],

    "Lamborghini": [
        "Aventador", "Huracán", "Urus", "Revuelto",
        "Gallardo", "Murciélago", "Diablo", "Countach", "Veneno"
    ],

    "McLaren": [
        "P1", "720S", "750S", "570S", "600LT",
        "765LT", "Artura", "Senna", "F1", "GT"
    ],

    "Nissan": [
        "GT-R", "350Z", "370Z", "Silvia S15", "Skyline",
        "Sentra", "Versa", "Kicks", "Frontier", "Leaf"
    ],

    "Hyundai": [
        "HB20", "Creta", "Tucson", "Elantra", "Azera",
        "Santa Fe", "i30", "Veloster", "Ioniq 5", "Kona"
    ],

    "Kia": [
        "Sportage", "Sorento", "Cerato", "Picanto",
        "Stinger", "EV6", "EV9", "Soul", "Rio", "Carnival"
    ],

    "Renault": [
        "Kwid", "Sandero", "Logan", "Duster", "Captur",
        "Oroch", "Megane", "Clio", "Fluence", "Kardian"
    ],

    "Peugeot": [
        "208", "2008", "308", "3008", "408",
        "508", "Partner", "206", "207", "RCZ"
    ],

    "Mitsubishi": [
        "Lancer", "Lancer Evolution", "Eclipse",
        "ASX", "Outlander", "Pajero", "L200",
        "Eclipse Cross", "3000GT"
    ],

    "Subaru": [
        "Impreza", "WRX", "WRX STI", "BRZ",
        "Forester", "Outback", "Legacy", "XV", "Levorg"
    ],

    "Volvo": [
        "XC40", "XC60", "XC90", "S60", "S90",
        "V60", "V90", "C30", "EX30", "EX90"
    ],

    "Jeep": [
        "Renegade", "Compass", "Commander",
        "Wrangler", "Grand Cherokee", "Gladiator",
        "Cherokee", "Avenger"
    ],

    "BYD": [
        "Dolphin", "Dolphin Mini", "Seal", "Yuan Plus",
        "Song Plus", "King", "Han", "Tan", "Shark"
    ],

    "Dodge": [
        "Charger", "Challenger", "Viper", "Durango",
        "Dart", "Journey", "RAM SRT-10", "Charger Daytona"
    ]

};


// CRIAR ÁREA DE MODELOS

const secaoCarros = document.querySelector("#carros");
const gradeMarcas = secaoCarros.querySelector(".cards");
console.log("Seção carros:", secaoCarros);
console.log("Grade de marcas:", gradeMarcas);
console.log("Botões explorar:", document.querySelectorAll("#carros .card button").length);
const resultadoModelos = document.createElement("div");

resultadoModelos.id = "resultadoModelos";
resultadoModelos.style.marginTop = "60px";

gradeMarcas.insertAdjacentElement("afterend", resultadoModelos);


// FUNCIONALIDADE DOS BOTÕES EXPLORAR

document.querySelectorAll("#carros .card").forEach(card => {

    const nomeMarca = card.querySelector("h3").textContent;
    const botao = card.querySelector("button");

   botao.addEventListener("click", () => {

    const modelosOriginais = modelosPorMarca[nomeMarca];

    const modelos = Array.isArray(modelosOriginais)
        ? modelosOriginais
        : Object.keys(modelosOriginais || {});

    if (modelos.length === 0) {
        alert("Nenhum modelo encontrado para essa marca.");
        return;
    }

    resultadoModelos.innerHTML = `

            <h2>Modelos ${nomeMarca}</h2>

            <p class="descricao">
                Explore os principais veículos da ${nomeMarca}.
            </p>

            <div class="cards">

                ${modelos.map(modelo => `

                    <div class="card">

                        <h3>${modelo}</h3>

                        <p>
                            Conheça o modelo ${modelo} e suas
                            características automotivas.
                        </p>

                        <button onclick="verModelo('${nomeMarca}', '${modelo}')">
                            Ver modelo
                        </button>

                    </div>

                `).join("")}

            </div>

        `;

        resultadoModelos.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// INFORMAÇÕES DO MODELO

function verModelo(marca, modelo) {
    const fichasTecnicas = {
      "Volkswagen": {
    "Gol": {
        versao: "Gol Last Edition 1.0 MPI",
        ano: "2023",
        dados: {
            "Motor": "1.0 MPI aspirado, 3 cilindros, 999 cm³",
            "Potência": "84 cv (etanol) / 77 cv (gasolina)",
            "Torque": "10,4 kgfm (etanol) / 9,7 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Velocidade máxima": "164 km/h",
            "Aceleração 0–100 km/h": "13,4 segundos",
            "Carroceria": "Hatch"
        }
    },

    "Golf": {
        versao: "Golf GTI 2.0 TSI DSG",
        ano: "2019",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "230 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Velocidade máxima": "238 km/h",
            "Aceleração 0–100 km/h": "7 segundos",
            "Carroceria": "Hatch"
        }
    },

    "Jetta": {
        versao: "Jetta GLI 350 TSI",
        ano: "2024",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "231 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Polo": {
        versao: "Polo Highline 1.0 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.0 TSI turbo, 3 cilindros, 999 cm³",
            "Potência": "116 cv (etanol) / 109 cv (gasolina)",
            "Torque": "16,8 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Virtus": {
        versao: "Virtus Highline 200 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.0 TSI turbo, 3 cilindros, 999 cm³",
            "Potência": "128 cv (etanol) / 116 cv (gasolina)",
            "Torque": "20,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Velocidade máxima": "196 km/h",
            "Aceleração 0–100 km/h": "10 segundos",
            "Carroceria": "Sedã"
        }
    },

    "T-Cross": {
        versao: "T-Cross Highline 250 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.4 TSI turbo, 4 cilindros, 1.395 cm³",
            "Potência": "150 cv",
            "Torque": "25,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Nivus": {
        versao: "Nivus Highline 200 TSI",
        ano: "2024",
        dados: {
            "Motor": "1.0 TSI turbo, 3 cilindros, 999 cm³",
            "Potência": "128 cv (etanol) / 116 cv (gasolina)",
            "Torque": "20,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Velocidade máxima": "189 km/h (etanol) / 185 km/h (gasolina)",
            "Aceleração 0–100 km/h": "9,9 segundos (etanol)",
            "Carroceria": "SUV cupê"
        }
    },

    "Tiguan": {
        versao: "Tiguan Allspace R-Line 2.0 TSI",
        ano: "2020",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "220 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 7 marchas",
            "Tração": "Integral 4Motion",
            "Combustível": "Gasolina",
            "Velocidade máxima": "223 km/h",
            "Aceleração 0–100 km/h": "6,8 segundos",
            "Carroceria": "SUV"
        }
    },

    "Passat": {
        versao: "Passat Highline 2.0 TSI",
        ano: "2019",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "220 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "DSG de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Velocidade máxima": "246 km/h",
            "Carroceria": "Sedã"
        }
    },

    "Fusca": {
        versao: "Fusca 2.0 TSI",
        ano: "2014",
        dados: {
            "Motor": "2.0 TSI turbo, 4 cilindros, 1.984 cm³",
            "Potência": "211 cv",
            "Torque": "28,6 kgfm",
            "Câmbio": "DSG de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Velocidade máxima": "224 km/h",
            "Aceleração 0–100 km/h": "6,9 segundos",
            "Carroceria": "Cupê"
        }
    }
},
        

       "Chevrolet": {
    "Onix": {
        versao: "Onix Premier 1.0 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.0 Turbo Flex, 3 cilindros",
            "Potência": "116 cv",
            "Torque": "16,8 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Cruze": {
        versao: "Cruze Sport6 Premier 1.4 Turbo",
        ano: "2023",
        dados: {
            "Motor": "1.4 Turbo Ecotec, 4 cilindros",
            "Potência": "153 cv",
            "Torque": "24,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Camaro": {
        versao: "Camaro SS 6.2 V8",
        ano: "2024",
        dados: {
            "Motor": "6.2 V8 aspirado",
            "Potência": "461 cv",
            "Torque": "62,9 kgfm",
            "Câmbio": "Automático de 10 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Tracker": {
        versao: "Tracker Premier 1.2 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.2 Turbo, 3 cilindros",
            "Potência": "133 cv",
            "Torque": "21,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Equinox": {
        versao: "Equinox Premier 1.5 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.5 Turbo, 4 cilindros",
            "Potência": "172 cv",
            "Torque": "27,8 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Montana": {
        versao: "Montana Premier 1.2 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.2 Turbo, 3 cilindros",
            "Potência": "133 cv",
            "Torque": "21,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Picape"
        }
    },

    "S10": {
        versao: "S10 High Country 2.8 Turbo Diesel",
        ano: "2024",
        dados: {
            "Motor": "2.8 Turbo Diesel, 4 cilindros",
            "Potência": "207 cv",
            "Torque": "52 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "Picape"
        }
    },

    "Spin": {
        versao: "Spin Premier 1.8",
        ano: "2024",
        dados: {
            "Motor": "1.8 SPE/4 ECO, 4 cilindros",
            "Potência": "111 cv",
            "Torque": "17,7 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Minivan"
        }
    },

    "Cobalt": {
        versao: "Cobalt Elite 1.8",
        ano: "2020",
        dados: {
            "Motor": "1.8 SPE/4 ECO, 4 cilindros",
            "Potência": "108 cv",
            "Torque": "17,1 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Opala": {
        versao: "Opala Diplomata SE 4.1",
        ano: "1992",
        dados: {
            "Motor": "4.1 de 6 cilindros em linha",
            "Potência": "121 cv",
            "Torque": "29 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    }
},

        "Fiat": {
    "Uno": {
        versao: "Uno Attractive 1.0",
        ano: "2021",
        dados: {
            "Motor": "1.0 Fire Evo, 4 cilindros",
            "Potência": "75 cv (etanol) / 73 cv (gasolina)",
            "Torque": "9,9 kgfm (etanol) / 9,5 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Palio": {
        versao: "Palio Sporting 1.6 16V",
        ano: "2017",
        dados: {
            "Motor": "1.6 E.torQ, 4 cilindros",
            "Potência": "117 cv (etanol) / 115 cv (gasolina)",
            "Torque": "16,8 kgfm (etanol) / 16,2 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Argo": {
        versao: "Argo Drive 1.0 Firefly",
        ano: "2024",
        dados: {
            "Motor": "1.0 Firefly, 3 cilindros",
            "Potência": "75 cv (etanol) / 71 cv (gasolina)",
            "Torque": "10,7 kgfm (etanol) / 10 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Cronos": {
        versao: "Cronos Drive 1.3",
        ano: "2024",
        dados: {
            "Motor": "1.3 Firefly, 4 cilindros",
            "Potência": "107 cv (etanol) / 98 cv (gasolina)",
            "Torque": "13,7 kgfm (etanol) / 13,2 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Mobi": {
        versao: "Mobi Trekking 1.0",
        ano: "2024",
        dados: {
            "Motor": "1.0 Firefly, 3 cilindros",
            "Potência": "75 cv (etanol) / 71 cv (gasolina)",
            "Torque": "10,7 kgfm (etanol) / 10 kgfm (gasolina)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch subcompacto"
        }
    },

    "Fastback": {
        versao: "Fastback Limited Edition 1.3 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.3 T270 Turbo, 4 cilindros",
            "Potência": "185 cv (etanol) / 180 cv (gasolina)",
            "Torque": "27,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV cupê"
        }
    },

    "Pulse": {
        versao: "Pulse Impetus 1.0 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.0 Turbo 200 Flex, 3 cilindros",
            "Potência": "130 cv (etanol) / 125 cv (gasolina)",
            "Torque": "20,4 kgfm",
            "Câmbio": "CVT com 7 marchas simuladas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Toro": {
        versao: "Toro Volcano 2.0 Turbo Diesel",
        ano: "2024",
        dados: {
            "Motor": "2.0 Multijet Turbo Diesel",
            "Potência": "170 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Integral 4x4",
            "Combustível": "Diesel",
            "Carroceria": "Picape"
        }
    },

    "Strada": {
        versao: "Strada Ranch 1.0 Turbo",
        ano: "2024",
        dados: {
            "Motor": "1.0 Turbo 200 Flex, 3 cilindros",
            "Potência": "130 cv (etanol) / 125 cv (gasolina)",
            "Torque": "20,4 kgfm",
            "Câmbio": "CVT com 7 marchas simuladas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Picape compacta"
        }
    },

    "147": {
        versao: "147 Rallye 1.3",
        ano: "1979",
        dados: {
            "Motor": "1.3 aspirado, 4 cilindros",
            "Potência": "72 cv",
            "Torque": "10,8 kgfm",
            "Câmbio": "Manual de 4 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    }
},

      "Toyota": {
    "Corolla": {
        versao: "Altis 2.0 Dynamic Force",
        ano: "2026",
        dados: {
            "Motor": "2.0 Flex aspirado",
            "Potência": "175 cv (etanol)",
            "Torque": "21,3 kgfm",
            "Câmbio": "CVT de 10 marchas simuladas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Corolla Cross": {
        versao: "XRE 2.0",
        ano: "2026",
        dados: {
            "Motor": "2.0 Dynamic Force Flex",
            "Potência": "175 cv (etanol)",
            "Torque": "21,3 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Hilux": {
        versao: "SRV 2.8 Turbo Diesel",
        ano: "2026",
        dados: {
            "Motor": "2.8 turbodiesel",
            "Potência": "204 cv",
            "Torque": "50,9 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "Picape"
        }
    },

    "Yaris": {
        versao: "XL Plus 1.5",
        ano: "2024",
        dados: {
            "Motor": "1.5 Flex aspirado",
            "Potência": "110 cv (etanol)",
            "Torque": "14,9 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "SW4": {
        versao: "SRX Platinum 2.8",
        ano: "2025",
        dados: {
            "Motor": "2.8 turbodiesel",
            "Potência": "204 cv",
            "Torque": "50,9 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "SUV"
        }
    },

    "Etios": {
        versao: "Platinum 1.5",
        ano: "2021",
        dados: {
            "Motor": "1.5 Flex aspirado",
            "Potência": "107 cv (etanol)",
            "Torque": "14,7 kgfm",
            "Câmbio": "Automático de 4 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Camry": {
        versao: "2.5 Hybrid",
        ano: "2021",
        dados: {
            "Motor": "2.5 aspirado + motor elétrico",
            "Potência": "211 cv (combinados)",
            "Torque": "22,5 kgfm (motor a combustão)",
            "Câmbio": "Automático e-CVT",
            "Tração": "Dianteira",
            "Combustível": "Híbrido",
            "Carroceria": "Sedã"
        }
    },

    "Supra": {
        versao: "GR Supra 3.0",
        ano: "2020",
        dados: {
            "Motor": "3.0 seis cilindros turbo",
            "Potência": "340 cv",
            "Torque": "51 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "RAV4": {
        versao: "SX Connect Hybrid",
        ano: "2025",
        dados: {
            "Motor": "2.5 aspirado + motores elétricos",
            "Potência": "222 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático e-CVT",
            "Tração": "Integral",
            "Combustível": "Híbrido",
            "Carroceria": "SUV"
        }
    },

    "Prius": {
        versao: "1.8 Hybrid",
        ano: "2021",
        dados: {
            "Motor": "1.8 aspirado + motor elétrico",
            "Potência": "122 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático e-CVT",
            "Tração": "Dianteira",
            "Combustível": "Híbrido",
            "Carroceria": "Hatch"
        }
    }
},

      "Honda": {
    "Civic": {
        versao: "Civic Touring 1.5 Turbo",
        ano: "2021",
        dados: {
            "Motor": "1.5 turbo",
            "Potência": "173 cv",
            "Torque": "22,4 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Accord": {
        versao: "Accord Advanced Hybrid",
        ano: "2025",
        dados: {
            "Motor": "2.0 aspirado + dois motores elétricos",
            "Potência": "207 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "e-CVT",
            "Tração": "Dianteira",
            "Combustível": "Híbrido",
            "Carroceria": "Sedã"
        }
    },

    "City": {
        versao: "City Touring 1.5",
        ano: "2025",
        dados: {
            "Motor": "1.5 i-VTEC Flex",
            "Potência": "126 cv",
            "Torque": "15,8 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Fit": {
        versao: "Fit EXL 1.5",
        ano: "2021",
        dados: {
            "Motor": "1.5 i-VTEC Flex",
            "Potência": "116 cv",
            "Torque": "15,3 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Monovolume"
        }
    },

    "HR-V": {
        versao: "HR-V Touring 1.5 Turbo",
        ano: "2026",
        dados: {
            "Motor": "1.5 DI VTEC Turbo Flex",
            "Potência": "177 cv",
            "Torque": "24,5 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "CR-V": {
        versao: "CR-V Advanced Hybrid",
        ano: "2025",
        dados: {
            "Motor": "2.0 aspirado + motores elétricos",
            "Potência": "184 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "e-CVT",
            "Tração": "Integral",
            "Combustível": "Híbrido",
            "Carroceria": "SUV"
        }
    },

    "ZR-V": {
        versao: "ZR-V Touring 2.0",
        ano: "2024",
        dados: {
            "Motor": "2.0 aspirado",
            "Potência": "161 cv",
            "Torque": "19,1 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "NSX": {
        versao: "NSX 3.5 V6 Hybrid",
        ano: "2022",
        dados: {
            "Motor": "3.5 V6 biturbo + motores elétricos",
            "Potência": "581 cv",
            "Torque": "65,9 kgfm",
            "Câmbio": "Automático de dupla embreagem de 9 marchas",
            "Tração": "Integral",
            "Combustível": "Híbrido",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Prelude": {
        versao: "Prelude e:HEV",
        ano: "2026",
        dados: {
            "Motor": "2.0 aspirado + motor elétrico",
            "Potência": "203 cv (sistema híbrido)",
            "Torque": "Sistema híbrido",
            "Câmbio": "e-CVT",
            "Tração": "Dianteira",
            "Combustível": "Híbrido",
            "Carroceria": "Cupê esportivo"
        }
    },

    "WR-V": {
        versao: "WR-V EXL 1.5",
        ano: "2026",
        dados: {
            "Motor": "1.5 i-VTEC Flex",
            "Potência": "126 cv",
            "Torque": "15,8 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    }
},

      "Ford": {
    "Mustang": {
        versao: "GT 5.0 V8",
        ano: "2024",
        dados: {
            "Motor": "5.0 V8 aspirado",
            "Potência": "488 cv",
            "Torque": "57,5 kgfm",
            "Câmbio": "Automático de 10 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Focus": {
        versao: "Titanium 2.0",
        ano: "2019",
        dados: {
            "Motor": "2.0 Direct Flex",
            "Potência": "178 cv",
            "Torque": "22,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Fusion": {
        versao: "Titanium 2.0 EcoBoost",
        ano: "2020",
        dados: {
            "Motor": "2.0 turbo EcoBoost",
            "Potência": "248 cv",
            "Torque": "38 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Fiesta": {
        versao: "Titanium 1.6",
        ano: "2019",
        dados: {
            "Motor": "1.6 Sigma Flex",
            "Potência": "128 cv",
            "Torque": "16 kgfm",
            "Câmbio": "Automático PowerShift de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Ka": {
        versao: "Freestyle 1.5",
        ano: "2021",
        dados: {
            "Motor": "1.5 Ti-VCT Flex",
            "Potência": "136 cv",
            "Torque": "16,1 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Ranger": {
        versao: "Limited 3.0 V6 Turbo Diesel",
        ano: "2025",
        dados: {
            "Motor": "3.0 V6 turbodiesel",
            "Potência": "250 cv",
            "Torque": "61,2 kgfm",
            "Câmbio": "Automático de 10 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "Picape"
        }
    },

    "Bronco": {
        versao: "Bronco Sport Wildtrak 2.0",
        ano: "2025",
        dados: {
            "Motor": "2.0 EcoBoost turbo",
            "Potência": "253 cv",
            "Torque": "38,7 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral 4x4",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Territory": {
        versao: "Titanium 1.5 EcoBoost",
        ano: "2026",
        dados: {
            "Motor": "1.5 EcoBoost turbo",
            "Potência": "169 cv",
            "Torque": "25,5 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "EcoSport": {
        versao: "Storm 2.0",
        ano: "2021",
        dados: {
            "Motor": "2.0 Direct Flex",
            "Potência": "176 cv",
            "Torque": "22,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Integral 4WD",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "GT": {
        versao: "Ford GT 3.5 V6 EcoBoost",
        ano: "2022",
        dados: {
            "Motor": "3.5 V6 biturbo",
            "Potência": "660 cv",
            "Torque": "76 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    }
},

       "BMW": {
    "M3": {
        versao: "M3 Competition",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros biturbo",
            "Potência": "530 cv",
            "Torque": "66,3 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã esportivo"
        }
    },

    "M4": {
        versao: "M4 Competition Coupé",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros biturbo",
            "Potência": "510 cv",
            "Torque": "66,3 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "M5": {
        versao: "M5 V8 Hybrid",
        ano: "2025",
        dados: {
            "Motor": "4.4 V8 biturbo + motor elétrico",
            "Potência": "727 cv",
            "Torque": "101,9 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral xDrive",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã esportivo"
        }
    },

    "M2": {
        versao: "M2 Coupé",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros biturbo",
            "Potência": "460 cv",
            "Torque": "56,1 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "320i": {
        versao: "320i M Sport",
        ano: "2025",
        dados: {
            "Motor": "2.0 TwinPower Turbo",
            "Potência": "184 cv",
            "Torque": "30,6 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "330i": {
        versao: "330i M Sport",
        ano: "2022",
        dados: {
            "Motor": "2.0 TwinPower Turbo",
            "Potência": "258 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "X1": {
        versao: "X1 sDrive20i",
        ano: "2025",
        dados: {
            "Motor": "2.0 TwinPower Turbo",
            "Potência": "204 cv",
            "Torque": "30,6 kgfm",
            "Câmbio": "Automático de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "X3": {
        versao: "X3 M50 xDrive",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros turbo",
            "Potência": "398 cv",
            "Torque": "59,1 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral xDrive",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "X5": {
        versao: "X5 xDrive50e",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros turbo + motor elétrico",
            "Potência": "489 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral xDrive",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "SUV"
        }
    },

    "i8": {
        versao: "i8 Coupé",
        ano: "2020",
        dados: {
            "Motor": "1.5 três cilindros turbo + motor elétrico",
            "Potência": "374 cv",
            "Torque": "58,1 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Integral",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Cupê esportivo"
        }
    }
},

     "Mercedes-Benz": {
    "Classe A": {
        versao: "A 200 AMG Line",
        ano: "2022",
        dados: {
            "Motor": "1.3 turbo",
            "Potência": "163 cv",
            "Torque": "25,5 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    },

    "Classe C": {
        versao: "C 300 AMG Line",
        ano: "2026",
        dados: {
            "Motor": "2.0 turbo híbrido-leve",
            "Potência": "258 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Classe E": {
        versao: "E 300 Exclusive",
        ano: "2025",
        dados: {
            "Motor": "2.0 turbo híbrido-leve",
            "Potência": "258 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Classe S": {
        versao: "S 580 e",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros turbo + motor elétrico",
            "Potência": "510 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Traseira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã de luxo"
        }
    },

    "AMG GT": {
        versao: "AMG GT 63 S E Performance",
        ano: "2025",
        dados: {
            "Motor": "4.0 V8 biturbo + motor elétrico",
            "Potência": "816 cv",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Integral 4MATIC+",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Cupê esportivo"
        }
    },

    "A45 AMG": {
        versao: "AMG A 45 S 4MATIC+",
        ano: "2023",
        dados: {
            "Motor": "2.0 turbo",
            "Potência": "421 cv",
            "Torque": "51 kgfm",
            "Câmbio": "Automático de dupla embreagem de 8 marchas",
            "Tração": "Integral 4MATIC+",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch esportivo"
        }
    },

    "C63 AMG": {
        versao: "AMG C 63 S E Performance",
        ano: "2024",
        dados: {
            "Motor": "2.0 turbo + motor elétrico",
            "Potência": "680 cv",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Integral 4MATIC+",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã esportivo"
        }
    },

    "GLE": {
        versao: "GLE 450 d 4MATIC",
        ano: "2025",
        dados: {
            "Motor": "3.0 seis cilindros turbodiesel",
            "Potência": "367 cv",
            "Torque": "76,5 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Integral 4MATIC",
            "Combustível": "Diesel",
            "Carroceria": "SUV"
        }
    },

    "GLC": {
        versao: "GLC 300 4MATIC",
        ano: "2025",
        dados: {
            "Motor": "2.0 turbo híbrido-leve",
            "Potência": "258 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Integral 4MATIC",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "G-Class": {
        versao: "AMG G 63",
        ano: "2025",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "585 cv",
            "Torque": "86,7 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "Integral 4MATIC",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    }
},

      "Audi": {
    "A3": {
        versao: "A3 Sedan Performance 2.0 TFSI",
        ano: "2026",
        dados: {
            "Motor": "2.0 turbo TFSI",
            "Potência": "204 cv",
            "Torque": "32,6 kgfm",
            "Câmbio": "Automático S tronic de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "A4": {
        versao: "A4 Prestige Plus 2.0 TFSI",
        ano: "2024",
        dados: {
            "Motor": "2.0 turbo TFSI",
            "Potência": "204 cv",
            "Torque": "32,6 kgfm",
            "Câmbio": "Automático S tronic de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "A5": {
        versao: "A5 Sedan S line",
        ano: "2026",
        dados: {
            "Motor": "2.0 turbo TFSI",
            "Potência": "272 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático S tronic de 7 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "A6": {
        versao: "A6 Sedan 3.0 TFSI",
        ano: "2024",
        dados: {
            "Motor": "3.0 V6 turbo",
            "Potência": "340 cv",
            "Torque": "50,9 kgfm",
            "Câmbio": "Automático S tronic de 7 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "A8": {
        versao: "A8 L 55 TFSI",
        ano: "2024",
        dados: {
            "Motor": "3.0 V6 turbo",
            "Potência": "340 cv",
            "Torque": "50,9 kgfm",
            "Câmbio": "Automático Tiptronic de 8 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã de luxo"
        }
    },

    "Q3": {
        versao: "Q3 Performance Black 2.0",
        ano: "2026",
        dados: {
            "Motor": "2.0 turbo TFSI",
            "Potência": "231 cv",
            "Torque": "34,7 kgfm",
            "Câmbio": "Automático Tiptronic de 8 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Q5": {
        versao: "Q5 S line 2.0 TFSI",
        ano: "2026",
        dados: {
            "Motor": "2.0 turbo TFSI",
            "Potência": "272 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático S tronic de 7 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Q7": {
        versao: "Q7 S line 3.0 TFSI",
        ano: "2026",
        dados: {
            "Motor": "3.0 V6 turbo",
            "Potência": "340 cv",
            "Torque": "50,9 kgfm",
            "Câmbio": "Automático Tiptronic de 8 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "SUV de luxo"
        }
    },

    "R8": {
        versao: "R8 V10 Performance",
        ano: "2023",
        dados: {
            "Motor": "5.2 V10 aspirado",
            "Potência": "620 cv",
            "Torque": "57,1 kgfm",
            "Câmbio": "Automático S tronic de 7 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "RS6": {
        versao: "RS6 Avant Performance",
        ano: "2025",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "630 cv",
            "Torque": "86,7 kgfm",
            "Câmbio": "Automático Tiptronic de 8 marchas",
            "Tração": "Integral quattro",
            "Combustível": "Gasolina",
            "Carroceria": "Perua esportiva"
        }
    }
},

       "Porsche": {
    "911": {
        versao: "911 Carrera GTS",
        ano: "2025",
        dados: {
            "Motor": "3.6 boxer híbrido turbo",
            "Potência": "541 cv",
            "Torque": "61,2 kgfm",
            "Câmbio": "Automático PDK de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "718 Cayman": {
        versao: "718 Cayman GTS 4.0",
        ano: "2025",
        dados: {
            "Motor": "4.0 boxer aspirado de 6 cilindros",
            "Potência": "400 cv",
            "Torque": "43,8 kgfm",
            "Câmbio": "Automático PDK de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "718 Boxster": {
        versao: "718 Boxster GTS 4.0",
        ano: "2025",
        dados: {
            "Motor": "4.0 boxer aspirado de 6 cilindros",
            "Potência": "400 cv",
            "Torque": "43,8 kgfm",
            "Câmbio": "Automático PDK de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Conversível"
        }
    },

    "Cayenne": {
        versao: "Cayenne S 2.9 V6",
        ano: "2025",
        dados: {
            "Motor": "2.9 V6 biturbo",
            "Potência": "474 cv",
            "Torque": "61,2 kgfm",
            "Câmbio": "Automático Tiptronic de 8 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Macan": {
        versao: "Macan 4 Electric",
        ano: "2025",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "408 cv",
            "Torque": "66,3 kgfm",
            "Câmbio": "Automático de uma marcha",
            "Tração": "Integral",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    },

    "Panamera": {
        versao: "Panamera 4 E-Hybrid",
        ano: "2025",
        dados: {
            "Motor": "2.9 V6 biturbo + motor elétrico",
            "Potência": "470 cv",
            "Torque": "66,3 kgfm",
            "Câmbio": "Automático PDK de 8 marchas",
            "Tração": "Integral",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã esportivo"
        }
    },

    "Taycan": {
        versao: "Taycan Turbo",
        ano: "2025",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "884 cv",
            "Torque": "Sistema elétrico",
            "Câmbio": "Automático de 2 marchas",
            "Tração": "Integral",
            "Combustível": "Elétrico",
            "Carroceria": "Sedã esportivo"
        }
    },

    "Carrera GT": {
        versao: "Carrera GT 5.7 V10",
        ano: "2005",
        dados: {
            "Motor": "5.7 V10 aspirado",
            "Potência": "612 cv",
            "Torque": "60,2 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "918 Spyder": {
        versao: "918 Spyder Hybrid",
        ano: "2015",
        dados: {
            "Motor": "4.6 V8 aspirado + dois motores elétricos",
            "Potência": "887 cv",
            "Torque": "129,5 kgfm",
            "Câmbio": "Automático PDK de 7 marchas",
            "Tração": "Integral",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Roadster"
        }
    }
},

       "Ferrari": {
    "F40": {
        versao: "F40 2.9 V8 Biturbo",
        ano: "1992",
        dados: {
            "Motor": "2.9 V8 biturbo",
            "Potência": "478 cv",
            "Torque": "58,8 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "F50": {
        versao: "F50 4.7 V12",
        ano: "1997",
        dados: {
            "Motor": "4.7 V12 aspirado",
            "Potência": "520 cv",
            "Torque": "47 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Enzo": {
        versao: "Enzo Ferrari 6.0 V12",
        ano: "2003",
        dados: {
            "Motor": "6.0 V12 aspirado",
            "Potência": "660 cv",
            "Torque": "67 kgfm",
            "Câmbio": "Automático sequencial de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "458 Italia": {
        versao: "458 Italia 4.5 V8",
        ano: "2015",
        dados: {
            "Motor": "4.5 V8 aspirado",
            "Potência": "570 cv",
            "Torque": "55,1 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "488 GTB": {
        versao: "488 GTB 3.9 V8 Biturbo",
        ano: "2020",
        dados: {
            "Motor": "3.9 V8 biturbo",
            "Potência": "670 cv",
            "Torque": "77,5 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "F8 Tributo": {
        versao: "F8 Tributo 3.9 V8",
        ano: "2023",
        dados: {
            "Motor": "3.9 V8 biturbo",
            "Potência": "720 cv",
            "Torque": "78,5 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "296 GTB": {
        versao: "296 GTB V6 Hybrid",
        ano: "2025",
        dados: {
            "Motor": "3.0 V6 biturbo + motor elétrico",
            "Potência": "830 cv (combinados)",
            "Torque": "75,4 kgfm",
            "Câmbio": "Automático de dupla embreagem de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Cupê esportivo"
        }
    },

    "SF90": {
        versao: "SF90 Stradale",
        ano: "2024",
        dados: {
            "Motor": "4.0 V8 biturbo + três motores elétricos",
            "Potência": "1.000 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de dupla embreagem de 8 marchas",
            "Tração": "Integral",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Superesportivo"
        }
    },

    "LaFerrari": {
        versao: "LaFerrari 6.3 V12 Hybrid",
        ano: "2015",
        dados: {
            "Motor": "6.3 V12 aspirado + motor elétrico",
            "Potência": "963 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Híbrido",
            "Carroceria": "Hipercarro"
        }
    },

    "12Cilindri": {
        versao: "12Cilindri 6.5 V12",
        ano: "2025",
        dados: {
            "Motor": "6.5 V12 aspirado",
            "Potência": "830 cv",
            "Torque": "69,1 kgfm",
            "Câmbio": "Automático de dupla embreagem de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    }
},

       "Lamborghini": {
    "Aventador": {
        versao: "Aventador SVJ 6.5 V12",
        ano: "2021",
        dados: {
            "Motor": "6.5 V12 aspirado",
            "Potência": "770 cv",
            "Torque": "73,4 kgfm",
            "Câmbio": "Automático ISR de 7 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Huracán": {
        versao: "Huracán EVO 5.2 V10",
        ano: "2023",
        dados: {
            "Motor": "5.2 V10 aspirado",
            "Potência": "640 cv",
            "Torque": "61,2 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Urus": {
        versao: "Urus S 4.0 V8",
        ano: "2024",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "666 cv",
            "Torque": "86,7 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Revuelto": {
        versao: "Revuelto 6.5 V12 Hybrid",
        ano: "2025",
        dados: {
            "Motor": "6.5 V12 aspirado + três motores elétricos",
            "Potência": "1.015 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de dupla embreagem de 8 marchas",
            "Tração": "Integral",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Superesportivo"
        }
    },

    "Gallardo": {
        versao: "Gallardo LP 560-4",
        ano: "2013",
        dados: {
            "Motor": "5.2 V10 aspirado",
            "Potência": "560 cv",
            "Torque": "55,1 kgfm",
            "Câmbio": "Automático E-Gear de 6 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Murciélago": {
        versao: "Murciélago LP 670-4 SV",
        ano: "2010",
        dados: {
            "Motor": "6.5 V12 aspirado",
            "Potência": "670 cv",
            "Torque": "67,3 kgfm",
            "Câmbio": "Automático ISR de 6 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Diablo": {
        versao: "Diablo VT 6.0",
        ano: "2001",
        dados: {
            "Motor": "6.0 V12 aspirado",
            "Potência": "550 cv",
            "Torque": "63,2 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Countach": {
        versao: "Countach LP5000 QV",
        ano: "1987",
        dados: {
            "Motor": "5.2 V12 aspirado",
            "Potência": "455 cv",
            "Torque": "50 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Veneno": {
        versao: "Veneno 6.5 V12",
        ano: "2014",
        dados: {
            "Motor": "6.5 V12 aspirado",
            "Potência": "750 cv",
            "Torque": "69,3 kgfm",
            "Câmbio": "Automático ISR de 7 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Hipercarro"
        }
    }
},

        // LOTE 4 - McLaren, Nissan, Hyundai e Kia

       "McLaren": {
    "P1": {
        versao: "McLaren P1 Hybrid",
        ano: "2015",
        dados: {
            "Motor": "3.8 V8 biturbo + motor elétrico",
            "Potência": "916 cv (combinados)",
            "Torque": "Sistema híbrido",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Hipercarro"
        }
    },

    "720S": {
        versao: "720S Coupé",
        ano: "2022",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "720 cv",
            "Torque": "78,5 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "750S": {
        versao: "750S Coupé",
        ano: "2025",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "750 cv",
            "Torque": "81,6 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "570S": {
        versao: "570S Coupé",
        ano: "2020",
        dados: {
            "Motor": "3.8 V8 biturbo",
            "Potência": "570 cv",
            "Torque": "61,2 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "600LT": {
        versao: "600LT Coupé",
        ano: "2020",
        dados: {
            "Motor": "3.8 V8 biturbo",
            "Potência": "600 cv",
            "Torque": "63,2 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "765LT": {
        versao: "765LT Coupé",
        ano: "2021",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "765 cv",
            "Torque": "81,6 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "Artura": {
        versao: "Artura Hybrid",
        ano: "2025",
        dados: {
            "Motor": "3.0 V6 biturbo + motor elétrico",
            "Potência": "700 cv (combinados)",
            "Torque": "72,4 kgfm",
            "Câmbio": "Automático de dupla embreagem de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Superesportivo"
        }
    },

    "Senna": {
        versao: "McLaren Senna 4.0 V8",
        ano: "2019",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "800 cv",
            "Torque": "81,6 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Hipercarro"
        }
    },

    "F1": {
        versao: "McLaren F1 6.1 V12",
        ano: "1998",
        dados: {
            "Motor": "6.1 V12 aspirado",
            "Potência": "627 cv",
            "Torque": "65,3 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Superesportivo"
        }
    },

    "GT": {
        versao: "McLaren GT 4.0 V8",
        ano: "2022",
        dados: {
            "Motor": "4.0 V8 biturbo",
            "Potência": "620 cv",
            "Torque": "64,2 kgfm",
            "Câmbio": "Automático de dupla embreagem de 7 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Grand tourer"
        }
    }
},

      "Nissan": {
    "GT-R": {
        versao: "GT-R Nismo 3.8 V6",
        ano: "2024",
        dados: {
            "Motor": "3.8 V6 biturbo",
            "Potência": "600 cv",
            "Torque": "66,5 kgfm",
            "Câmbio": "Automático de dupla embreagem de 6 marchas",
            "Tração": "Integral ATTESA E-TS",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "350Z": {
        versao: "350Z 3.5 V6",
        ano: "2008",
        dados: {
            "Motor": "3.5 V6 aspirado",
            "Potência": "313 cv",
            "Torque": "36,5 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "370Z": {
        versao: "370Z 3.7 V6",
        ano: "2020",
        dados: {
            "Motor": "3.7 V6 aspirado",
            "Potência": "332 cv",
            "Torque": "37 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Silvia S15": {
        versao: "Silvia Spec-R 2.0 Turbo",
        ano: "2002",
        dados: {
            "Motor": "2.0 quatro cilindros turbo SR20DET",
            "Potência": "250 cv",
            "Torque": "28 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Skyline": {
        versao: "Skyline GT-R R34 V-Spec II",
        ano: "2002",
        dados: {
            "Motor": "2.6 seis cilindros biturbo RB26DETT",
            "Potência": "280 cv (declarados)",
            "Torque": "40 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Integral ATTESA E-TS",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê esportivo"
        }
    },

    "Sentra": {
        versao: "Sentra Exclusive 2.0",
        ano: "2025",
        dados: {
            "Motor": "2.0 quatro cilindros aspirado",
            "Potência": "151 cv",
            "Torque": "20 kgfm",
            "Câmbio": "CVT XTRONIC",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Versa": {
        versao: "Versa Exclusive 1.6",
        ano: "2025",
        dados: {
            "Motor": "1.6 quatro cilindros aspirado",
            "Potência": "113 cv (etanol)",
            "Torque": "15,2 kgfm (etanol)",
            "Câmbio": "CVT XTRONIC",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Kicks": {
        versao: "Kicks Exclusive 1.0 Turbo",
        ano: "2026",
        dados: {
            "Motor": "1.0 três cilindros turbo",
            "Potência": "125 cv (etanol)",
            "Torque": "22,4 kgfm (etanol)",
            "Câmbio": "Automático DCT de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Frontier": {
        versao: "Frontier Platinum 2.3 Bi-Turbo",
        ano: "2025",
        dados: {
            "Motor": "2.3 quatro cilindros biturbo diesel",
            "Potência": "190 cv",
            "Torque": "45,9 kgfm",
            "Câmbio": "Automático de 7 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "Picape"
        }
    },

    "Leaf": {
        versao: "Leaf e+",
        ano: "2023",
        dados: {
            "Motor": "Motor elétrico",
            "Potência": "214 cv",
            "Torque": "34,7 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Dianteira",
            "Combustível": "Elétrico",
            "Carroceria": "Hatch"
        }
    }
},

       "Hyundai": {
    "HB20": {
        versao: "Comfort 1.0",
        ano: "2026",
        dados: {
            "Motor": "1.0 Kappa Flex, 3 cilindros",
            "Potência": "80 cv (etanol)",
            "Torque": "10,2 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Creta": {
        versao: "Comfort 1.0 TGDI",
        ano: "2026",
        dados: {
            "Motor": "1.0 Turbo Flex",
            "Potência": "120 cv (etanol)",
            "Torque": "17,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Tucson": {
        versao: "GLS 2.0",
        ano: "2020",
        dados: {
            "Motor": "2.0 aspirado",
            "Potência": "166 cv",
            "Torque": "20,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Elantra": {
        versao: "2.0 GLS",
        ano: "2020",
        dados: {
            "Motor": "2.0 aspirado",
            "Potência": "167 cv",
            "Torque": "20,6 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Azera": {
        versao: "3.0 V6",
        ano: "2018",
        dados: {
            "Motor": "3.0 V6",
            "Potência": "250 cv",
            "Torque": "28,8 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Santa Fe": {
        versao: "3.3 V6",
        ano: "2018",
        dados: {
            "Motor": "3.3 V6",
            "Potência": "270 cv",
            "Torque": "32,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "i30": {
        versao: "2.0 GLS",
        ano: "2016",
        dados: {
            "Motor": "2.0 aspirado",
            "Potência": "145 cv",
            "Torque": "19 kgfm",
            "Câmbio": "Automático de 4 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    },

    "Veloster": {
        versao: "1.6 GDI",
        ano: "2013",
        dados: {
            "Motor": "1.6 aspirado",
            "Potência": "140 cv",
            "Torque": "17 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê"
        }
    },

    "Ioniq 5": {
        versao: "Long Range",
        ano: "2024",
        dados: {
            "Motor": "Elétrico",
            "Potência": "228 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Traseira",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    },

    "Kona": {
        versao: "Signature Hybrid",
        ano: "2025",
        dados: {
            "Motor": "1.6 GDI híbrido",
            "Potência": "141 cv (sistema combinado)",
            "Torque": "27 kgfm (motor elétrico)",
            "Câmbio": "Automatizado de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Híbrido",
            "Carroceria": "SUV"
        }
    }
},

     "Kia": {
    "Sportage": {
        versao: "EX 1.6 Turbo MHEV",
        ano: "2026",
        dados: {
            "Motor": "1.6 Turbo híbrido leve",
            "Potência": "178 cv",
            "Torque": "27 kgfm",
            "Câmbio": "Automático DCT de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Sorento": {
        versao: "EX 2.2 Diesel",
        ano: "2026",
        dados: {
            "Motor": "2.2 Turbo Diesel",
            "Potência": "194 cv",
            "Torque": "45 kgfm",
            "Câmbio": "Automático DCT de 8 marchas",
            "Tração": "Integral",
            "Combustível": "Diesel",
            "Carroceria": "SUV"
        }
    },

    "Cerato": {
        versao: "2.0 EX",
        ano: "2020",
        dados: {
            "Motor": "2.0 aspirado",
            "Potência": "167 cv",
            "Torque": "20,6 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Picanto": {
        versao: "1.0",
        ano: "2018",
        dados: {
            "Motor": "1.0 Kappa",
            "Potência": "80 cv",
            "Torque": "10 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Stinger": {
        versao: "GT 3.3 V6",
        ano: "2022",
        dados: {
            "Motor": "3.3 V6 Twin-Turbo",
            "Potência": "370 cv",
            "Torque": "52 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Fastback"
        }
    },

    "EV6": {
        versao: "GT-Line",
        ano: "2024",
        dados: {
            "Motor": "Elétrico",
            "Potência": "325 cv",
            "Torque": "61,7 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral",
            "Combustível": "Elétrico",
            "Carroceria": "Crossover"
        }
    },

    "EV9": {
        versao: "GT-Line",
        ano: "2025",
        dados: {
            "Motor": "Elétrico",
            "Potência": "384 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    },

    "Soul": {
        versao: "1.6 EX",
        ano: "2018",
        dados: {
            "Motor": "1.6 aspirado",
            "Potência": "128 cv",
            "Torque": "16,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Crossover"
        }
    },

    "Rio": {
        versao: "1.6 EX",
        ano: "2020",
        dados: {
            "Motor": "1.6 aspirado",
            "Potência": "130 cv",
            "Torque": "16,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    },

    "Carnival": {
        versao: "3.5 V6",
        ano: "2025",
        dados: {
            "Motor": "3.5 V6",
            "Potência": "272 cv",
            "Torque": "33,8 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Minivan"
        }
    }
},

     "Renault": {
    "Kwid": {
        versao: "Evolution 1.0",
        ano: "2026",
        dados: {
            "Motor": "1.0 SCe, 3 cilindros",
            "Potência": "71 cv (etanol)",
            "Torque": "10 kgfm (etanol)",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Sandero": {
        versao: "1.6 Expression",
        ano: "2020",
        dados: {
            "Motor": "1.6 SCe, 4 cilindros",
            "Potência": "118 cv (etanol)",
            "Torque": "16 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Logan": {
        versao: "1.6 Zen",
        ano: "2020",
        dados: {
            "Motor": "1.6 SCe, 4 cilindros",
            "Potência": "118 cv (etanol)",
            "Torque": "16 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Duster": {
        versao: "Iconic 1.3 Turbo",
        ano: "2026",
        dados: {
            "Motor": "1.3 Turbo TCe",
            "Potência": "163 cv",
            "Torque": "27,5 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Captur": {
        versao: "Intense 1.3 Turbo",
        ano: "2022",
        dados: {
            "Motor": "1.3 Turbo TCe",
            "Potência": "170 cv",
            "Torque": "27,5 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Oroch": {
        versao: "Outsider 1.3 Turbo",
        ano: "2026",
        dados: {
            "Motor": "1.3 Turbo TCe",
            "Potência": "170 cv",
            "Torque": "27,5 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Picape"
        }
    },

    "Megane": {
        versao: "E-Tech Electric",
        ano: "2025",
        dados: {
            "Motor": "Elétrico",
            "Potência": "220 cv",
            "Torque": "30,6 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Dianteira",
            "Combustível": "Elétrico",
            "Carroceria": "Hatch"
        }
    },

    "Clio": {
        versao: "1.0 16V",
        ano: "2016",
        dados: {
            "Motor": "1.0 16V, 4 cilindros",
            "Potência": "80 cv (etanol)",
            "Torque": "10,5 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "Fluence": {
        versao: "Privilège 2.0",
        ano: "2018",
        dados: {
            "Motor": "2.0 16V",
            "Potência": "143 cv",
            "Torque": "20,3 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Sedã"
        }
    },

    "Kardian": {
        versao: "Première Edition 1.0 Turbo",
        ano: "2026",
        dados: {
            "Motor": "1.0 Turbo TCe, 3 cilindros",
            "Potência": "125 cv (etanol)",
            "Torque": "22,4 kgfm",
            "Câmbio": "Automático EDC de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    }
},

       "Peugeot": {
    "208": {
        versao: "Allure Turbo 200",
        ano: "2026",
        dados: {
            "Motor": "1.0 Turbo Flex, 3 cilindros",
            "Potência": "130 cv (etanol)",
            "Torque": "20,4 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "2008": {
        versao: "Allure Turbo 200",
        ano: "2026",
        dados: {
            "Motor": "1.0 Turbo Flex",
            "Potência": "130 cv (etanol)",
            "Torque": "20,4 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "3008": {
        versao: "GT",
        ano: "2024",
        dados: {
            "Motor": "1.6 Turbo",
            "Potência": "165 cv",
            "Torque": "24,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "308": {
        versao: "Griffe 1.6 THP",
        ano: "2020",
        dados: {
            "Motor": "1.6 Turbo THP",
            "Potência": "173 cv",
            "Torque": "24,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    },

    "408": {
        versao: "Griffe 1.6 THP",
        ano: "2020",
        dados: {
            "Motor": "1.6 Turbo THP",
            "Potência": "173 cv",
            "Torque": "24,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "508": {
        versao: "GT 1.6 THP",
        ano: "2020",
        dados: {
            "Motor": "1.6 Turbo",
            "Potência": "225 cv",
            "Torque": "30,6 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "206": {
        versao: "Presence 1.4",
        ano: "2008",
        dados: {
            "Motor": "1.4 Flex, 4 cilindros",
            "Potência": "82 cv (etanol)",
            "Torque": "12,8 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "207": {
        versao: "Passion XR 1.4",
        ano: "2012",
        dados: {
            "Motor": "1.4 Flex",
            "Potência": "82 cv (etanol)",
            "Torque": "12,8 kgfm",
            "Câmbio": "Manual de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "307": {
        versao: "Presence 2.0",
        ano: "2011",
        dados: {
            "Motor": "2.0 16V",
            "Potência": "143 cv",
            "Torque": "20 kgfm",
            "Câmbio": "Automático de 4 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "Hatch"
        }
    },

    "5008": {
        versao: "Griffe 1.6 THP",
        ano: "2020",
        dados: {
            "Motor": "1.6 Turbo THP",
            "Potência": "165 cv",
            "Torque": "24,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    }
},

       "Mitsubishi": {
    "Lancer": {
        versao: "GT 2.0",
        ano: "2018",
        dados: {
            "Motor": "2.0 16V aspirado",
            "Potência": "160 cv",
            "Torque": "20,1 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "L200": {
        versao: "Triton Sport 2.4 Diesel",
        ano: "2024",
        dados: {
            "Motor": "2.4 Turbo Diesel",
            "Potência": "190 cv",
            "Torque": "43,9 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "Picape"
        }
    },

    "Pajero": {
        versao: "Full 3.2 Diesel",
        ano: "2018",
        dados: {
            "Motor": "3.2 Turbo Diesel",
            "Potência": "200 cv",
            "Torque": "44,7 kgfm",
            "Câmbio": "Automático de 5 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "SUV"
        }
    },

    "ASX": {
        versao: "2.0 CVT",
        ano: "2020",
        dados: {
            "Motor": "2.0 16V MIVEC",
            "Potência": "170 cv",
            "Torque": "23 kgfm",
            "Câmbio": "CVT",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Outlander": {
        versao: "GT 3.0 V6",
        ano: "2020",
        dados: {
            "Motor": "3.0 V6",
            "Potência": "240 cv",
            "Torque": "31 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Eclipse Cross": {
        versao: "HPE-S 1.5 Turbo",
        ano: "2026",
        dados: {
            "Motor": "1.5 Turbo",
            "Potência": "165 cv",
            "Torque": "25,5 kgfm",
            "Câmbio": "CVT de 8 marchas simuladas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Pajero Sport": {
        versao: "HPE 2.4 Diesel",
        ano: "2025",
        dados: {
            "Motor": "2.4 Turbo Diesel",
            "Potência": "190 cv",
            "Torque": "43,9 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "4x4",
            "Combustível": "Diesel",
            "Carroceria": "SUV"
        }
    },

    "Eclipse": {
        versao: "GT 3.8 V6",
        ano: "2008",
        dados: {
            "Motor": "3.8 V6",
            "Potência": "265 cv",
            "Torque": "36 kgfm",
            "Câmbio": "Automático de 5 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê"
        }
    },

    "3000GT": {
        versao: "VR-4 3.0 V6 Twin-Turbo",
        ano: "1998",
        dados: {
            "Motor": "3.0 V6 Twin-Turbo",
            "Potência": "320 cv",
            "Torque": "43,5 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê"
        }
    },

    "Pajero TR4": {
        versao: "2.0 Flex",
        ano: "2015",
        dados: {
            "Motor": "2.0 16V",
            "Potência": "140 cv (etanol)",
            "Torque": "22 kgfm",
            "Câmbio": "Automático de 4 marchas",
            "Tração": "4x4",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    }
},

     "Subaru": {
    "Impreza": {
        versao: "2.0i",
        ano: "2020",
        dados: {
            "Motor": "2.0 Boxer aspirado",
            "Potência": "156 cv",
            "Torque": "20 kgfm",
            "Câmbio": "CVT Lineartronic",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    },

    "WRX": {
        versao: "2.4 Turbo",
        ano: "2022",
        dados: {
            "Motor": "2.4 Boxer Turbo",
            "Potência": "275 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "WRX STI": {
        versao: "2.5 Turbo",
        ano: "2018",
        dados: {
            "Motor": "2.5 Boxer Turbo",
            "Potência": "310 cv",
            "Torque": "41,5 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Forester": {
        versao: "2.0i-S e-BOXER",
        ano: "2025",
        dados: {
            "Motor": "2.0 Boxer híbrido leve",
            "Potência": "150 cv",
            "Torque": "20 kgfm",
            "Câmbio": "CVT Lineartronic",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido",
            "Carroceria": "SUV"
        }
    },

    "Outback": {
        versao: "2.5i",
        ano: "2020",
        dados: {
            "Motor": "2.5 Boxer aspirado",
            "Potência": "175 cv",
            "Torque": "24 kgfm",
            "Câmbio": "CVT Lineartronic",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "Perua"
        }
    },

    "Legacy": {
        versao: "2.5i",
        ano: "2018",
        dados: {
            "Motor": "2.5 Boxer aspirado",
            "Potência": "175 cv",
            "Torque": "24 kgfm",
            "Câmbio": "CVT Lineartronic",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "BRZ": {
        versao: "2.4 Boxer",
        ano: "2023",
        dados: {
            "Motor": "2.4 Boxer aspirado",
            "Potência": "228 cv",
            "Torque": "25,5 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê"
        }
    },

    "XV": {
        versao: "2.0i-S",
        ano: "2022",
        dados: {
            "Motor": "2.0 Boxer",
            "Potência": "156 cv",
            "Torque": "20 kgfm",
            "Câmbio": "CVT Lineartronic",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "Crossover"
        }
    },

    "Crosstrek": {
        versao: "2.0 e-BOXER",
        ano: "2024",
        dados: {
            "Motor": "2.0 Boxer híbrido leve",
            "Potência": "150 cv",
            "Torque": "20 kgfm",
            "Câmbio": "CVT Lineartronic",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido",
            "Carroceria": "Crossover"
        }
    },

    "Tribeca": {
        versao: "3.6 H6",
        ano: "2012",
        dados: {
            "Motor": "3.6 Boxer H6",
            "Potência": "258 cv",
            "Torque": "35,7 kgfm",
            "Câmbio": "Automático de 5 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    }
},

        // LOTE 6 - VOLVO, JEEP, BYD E DODGE

        "Volvo": {
    "XC40": {
        versao: "T5 Recharge",
        ano: "2024",
        dados: {
            "Motor": "1.5 Turbo híbrido plug-in",
            "Potência": "262 cv (sistema combinado)",
            "Torque": "43,3 kgfm",
            "Câmbio": "Automático de 7 marchas",
            "Tração": "Dianteira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "SUV"
        }
    },

    "XC60": {
        versao: "T8 Recharge",
        ano: "2025",
        dados: {
            "Motor": "2.0 Turbo + motor elétrico",
            "Potência": "462 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "SUV"
        }
    },

    "XC90": {
        versao: "T8 Recharge",
        ano: "2025",
        dados: {
            "Motor": "2.0 Turbo + motor elétrico",
            "Potência": "462 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "SUV"
        }
    },

    "S60": {
        versao: "T8 Recharge",
        ano: "2024",
        dados: {
            "Motor": "2.0 Turbo + motor elétrico",
            "Potência": "462 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã"
        }
    },

    "S90": {
        versao: "T8 Recharge",
        ano: "2024",
        dados: {
            "Motor": "2.0 Turbo + motor elétrico",
            "Potência": "462 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã"
        }
    },

    "V40": {
        versao: "T4 Momentum",
        ano: "2019",
        dados: {
            "Motor": "2.0 Turbo",
            "Potência": "190 cv",
            "Torque": "30,6 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Hatch"
        }
    },

    "V60": {
        versao: "T8 Recharge",
        ano: "2024",
        dados: {
            "Motor": "2.0 Turbo + motor elétrico",
            "Potência": "455 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Perua"
        }
    },

    "C40": {
        versao: "Recharge Twin Motor",
        ano: "2024",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "408 cv",
            "Torque": "67,3 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral AWD",
            "Combustível": "Elétrico",
            "Carroceria": "Crossover"
        }
    },

    "EX30": {
        versao: "Single Motor Extended Range",
        ano: "2025",
        dados: {
            "Motor": "Elétrico",
            "Potência": "272 cv",
            "Torque": "35 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Traseira",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    },

    "EX90": {
        versao: "Twin Motor Performance",
        ano: "2025",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "517 cv",
            "Torque": "92,8 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral AWD",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    }
},

      "Jeep": {
    "Renegade": {
        versao: "Altitude 1.3 Turbo",
        ano: "2027",
        dados: {
            "Motor": "1.3 Turbo Flex",
            "Potência": "176 cv",
            "Torque": "27,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Compass": {
        versao: "Sport T270",
        ano: "2026",
        dados: {
            "Motor": "1.3 Turbo Flex",
            "Potência": "176 cv",
            "Torque": "27,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Commander": {
        versao: "Limited T270",
        ano: "2026",
        dados: {
            "Motor": "1.3 Turbo Flex",
            "Potência": "176 cv",
            "Torque": "27,5 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Flex",
            "Carroceria": "SUV"
        }
    },

    "Wrangler": {
        versao: "Rubicon 2.0 Turbo",
        ano: "2025",
        dados: {
            "Motor": "2.0 Turbo",
            "Potência": "272 cv",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "4x4",
            "Combustível": "Gasolina",
            "Carroceria": "Jipe"
        }
    },

    "Grand Cherokee": {
        versao: "4xe",
        ano: "2024",
        dados: {
            "Motor": "2.0 Turbo híbrido plug-in",
            "Potência": "380 cv",
            "Torque": "64,9 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "4x4",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "SUV"
        }
    },

    "Gladiator": {
        versao: "Rubicon 3.6 V6",
        ano: "2024",
        dados: {
            "Motor": "3.6 V6 Pentastar",
            "Potência": "284 cv",
            "Torque": "35,4 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "4x4",
            "Combustível": "Gasolina",
            "Carroceria": "Picape"
        }
    },

    "Cherokee": {
        versao: "Limited 3.2 V6",
        ano: "2019",
        dados: {
            "Motor": "3.2 V6",
            "Potência": "271 cv",
            "Torque": "32,2 kgfm",
            "Câmbio": "Automático de 9 marchas",
            "Tração": "4x4",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Avenger": {
        versao: "Altitude T200 MHEV",
        ano: "2026",
        dados: {
            "Motor": "1.2 Turbo híbrido leve",
            "Potência": "130 cv",
            "Torque": "23,5 kgfm",
            "Câmbio": "Automático CVT",
            "Tração": "Dianteira",
            "Combustível": "Híbrido leve",
            "Carroceria": "SUV"
        }
    },

    "Patriot": {
        versao: "Limited 2.4",
        ano: "2017",
        dados: {
            "Motor": "2.4 aspirado",
            "Potência": "174 cv",
            "Torque": "22,8 kgfm",
            "Câmbio": "CVT",
            "Tração": "Integral",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Liberty": {
        versao: "Sport 3.7 V6",
        ano: "2012",
        dados: {
            "Motor": "3.7 V6",
            "Potência": "210 cv",
            "Torque": "32 kgfm",
            "Câmbio": "Automático de 4 marchas",
            "Tração": "4x4",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    }
},

      "BYD": {
    "Dolphin": {
        versao: "GS",
        ano: "2026",
        dados: {
            "Motor": "Elétrico",
            "Potência": "95 cv",
            "Torque": "18,4 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Dianteira",
            "Combustível": "Elétrico",
            "Carroceria": "Hatch"
        }
    },

    "Dolphin Mini": {
        versao: "GL",
        ano: "2026",
        dados: {
            "Motor": "Elétrico",
            "Potência": "75 cv",
            "Torque": "13,8 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Dianteira",
            "Combustível": "Elétrico",
            "Carroceria": "Hatch"
        }
    },

    "Dolphin Plus": {
        versao: "Plus",
        ano: "2026",
        dados: {
            "Motor": "Elétrico",
            "Potência": "204 cv",
            "Torque": "31,6 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Dianteira",
            "Combustível": "Elétrico",
            "Carroceria": "Hatch"
        }
    },

    "Seal": {
        versao: "Premium AWD",
        ano: "2026",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "530 cv",
            "Torque": "68,3 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral AWD",
            "Combustível": "Elétrico",
            "Carroceria": "Sedã"
        }
    },

    "Yuan Plus": {
        versao: "AWD",
        ano: "2027",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "449 cv",
            "Torque": "57,1 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral AWD",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    },

    "Song Plus": {
        versao: "DM-i",
        ano: "2026",
        dados: {
            "Motor": "1.5 aspirado + motor elétrico",
            "Potência": "239 cv (sistema combinado)",
            "Torque": "40,8 kgfm",
            "Câmbio": "Automático híbrido",
            "Tração": "Dianteira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "SUV"
        }
    },

    "King": {
        versao: "GS DM-i",
        ano: "2026",
        dados: {
            "Motor": "1.5 aspirado + motor elétrico",
            "Potência": "209 cv (sistema combinado)",
            "Torque": "32,2 kgfm",
            "Câmbio": "Automático híbrido",
            "Tração": "Dianteira",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Sedã"
        }
    },

    "Han": {
        versao: "EV AWD",
        ano: "2025",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "517 cv",
            "Torque": "71,4 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral AWD",
            "Combustível": "Elétrico",
            "Carroceria": "Sedã"
        }
    },

    "Tan": {
        versao: "EV AWD",
        ano: "2025",
        dados: {
            "Motor": "Dois motores elétricos",
            "Potência": "517 cv",
            "Torque": "69,3 kgfm",
            "Câmbio": "Redução de marcha única",
            "Tração": "Integral AWD",
            "Combustível": "Elétrico",
            "Carroceria": "SUV"
        }
    },

    "Shark": {
        versao: "GL",
        ano: "2025",
        dados: {
            "Motor": "1.5 Turbo + dois motores elétricos",
            "Potência": "437 cv (sistema combinado)",
            "Torque": "65 kgfm",
            "Câmbio": "Automático híbrido",
            "Tração": "Integral AWD",
            "Combustível": "Híbrido plug-in",
            "Carroceria": "Picape"
        }
    }
},

      "Dodge": {
    "Charger": {
        versao: "R/T 5.7 V8 HEMI",
        ano: "2023",
        dados: {
            "Motor": "5.7 V8 HEMI",
            "Potência": "375 cv",
            "Torque": "54 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Challenger": {
        versao: "SRT Hellcat 6.2 V8",
        ano: "2023",
        dados: {
            "Motor": "6.2 V8 Supercharged",
            "Potência": "717 cv",
            "Torque": "89,8 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê"
        }
    },

    "Viper": {
        versao: "SRT 8.4 V10",
        ano: "2017",
        dados: {
            "Motor": "8.4 V10 aspirado",
            "Potência": "654 cv",
            "Torque": "82,9 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Esportivo"
        }
    },

    "Durango": {
        versao: "SRT 6.4 V8",
        ano: "2021",
        dados: {
            "Motor": "6.4 V8 HEMI",
            "Potência": "482 cv",
            "Torque": "64,9 kgfm",
            "Câmbio": "Automático de 8 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Dart": {
        versao: "GT 2.4",
        ano: "2016",
        dados: {
            "Motor": "2.4 Tigershark",
            "Potência": "186 cv",
            "Torque": "23,4 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Dianteira",
            "Combustível": "Gasolina",
            "Carroceria": "Sedã"
        }
    },

    "Journey": {
        versao: "R/T 3.6 V6",
        ano: "2018",
        dados: {
            "Motor": "3.6 V6",
            "Potência": "280 cv",
            "Torque": "34,9 kgfm",
            "Câmbio": "Automático de 6 marchas",
            "Tração": "Integral AWD",
            "Combustível": "Gasolina",
            "Carroceria": "SUV"
        }
    },

    "Ram SRT-10": {
        versao: "Viper V10 8.3",
        ano: "2006",
        dados: {
            "Motor": "8.3 V10",
            "Potência": "507 cv",
            "Torque": "71,1 kgfm",
            "Câmbio": "Manual de 6 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Picape"
        }
    },

    "Charger Daytona": {
        versao: "Daytona 426 HEMI",
        ano: "1969",
        dados: {
            "Motor": "7.0 V8 HEMI",
            "Potência": "425 cv",
            "Torque": "67,7 kgfm",
            "Câmbio": "Manual de 4 marchas",
            "Tração": "Traseira",
            "Combustível": "Gasolina",
            "Carroceria": "Cupê"
        }
    }
},
    };

    const ficha = fichasTecnicas[marca]?.[modelo];
console.log("Marca recebida:", marca);
console.log("Modelo recebido:", modelo);
console.log(
    "Modelos cadastrados:",
    Object.keys(fichasTecnicas[marca] || {})
);
    const fichaAntiga = document.getElementById("fichaTecnica");
    if (fichaAntiga) fichaAntiga.remove();

    const elemento = document.createElement("div");
    elemento.id = "fichaTecnica";

    if (!ficha) {
        elemento.innerHTML = `
            <div class="aviso-ficha">
                <h2>${marca} ${modelo}</h2>
                <p>A ficha técnica deste modelo ainda está sendo cadastrada.</p>
            </div>
        `;
    } else {
        const campos = Object.entries(ficha.dados);

        elemento.innerHTML = `
            <div class="ficha-cabecalho">
                <span>CAR ARCHIVE / FICHA TÉCNICA</span>
                <h2>${marca} ${modelo}</h2>
                <p>${ficha.versao} • ${ficha.ano}</p>
            </div>

            <div class="ficha-informacoes">
                ${campos.map(([titulo, valor]) => `
                    <div class="ficha-item">
                        <span>${titulo}</span>
                        <strong>${valor}</strong>
                    </div>
                `).join("")}
            </div>

            <button class="botao-voltar" id="botaoVoltar">
    Voltar aos modelos
</button>
        `;
    }

    resultadoModelos.appendChild(elemento);

    elemento.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    const botaoVoltar = elemento.querySelector("#botaoVoltar");

    if (botaoVoltar) {
        botaoVoltar.addEventListener("click", () => {
            elemento.remove();

            resultadoModelos.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }
}