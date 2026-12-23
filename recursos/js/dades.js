// Dades de l'etiqueta de Kellogg's Special K Classic, amb els arrodoniments originals.
// FEN, Moreiras i col. (2013): alvocat, pera i llet sencera.
// https://www.fen.org.es/MercadoAlimentosFEN/pdfs/aguacate.pdf
// https://www.fen.org.es/MercadoAlimentosFEN/pdfs/pera.pdf
// https://www.fen.org.es/MercadoAlimentosFEN/pdfs/lecheentera.pdf
// Panet: Panamar Bakery Group, AECOC TRADE.
// https://www.aecoctrade.es/es/producto/DXHhTkl9KP7R7lYzh5uT6L
// Formatge emmental: FEN, Libro Blanco de los Lácteos, 2a edició, p. 47.
// https://www.fen.org.es/storage/app/media/2025/Libro%20Blanco%20de%20los%20L%C3%A1cteos%202%C2%AA%20edici%C3%B3n%20revisada.pdf#page=48
// Oli d'oliva: https://www.fen.org.es/storage/app/media/flipbook/mercado-alimentos-fen/005-Aceites-Grasas.pdf#page=10
// Unitats didàctiques: terròs de 4 g, porció de formatge de 8 g i culleradeta de sal de 5 g.

// Les quantitats segueixen el mateix ordre que els botons (100 g i 30 g).
const dades = [
    {
        nom: 'Energia',
        valor: ['392 kcal', '118 kcal'],
        quantitat: [392, 118],
        tipus: 'alvocat',
        unitat: 200,
        detall: ['≈ 1,96 alvocats', '≈ 0,59 alvocats'],
        peu: ['1 alvocat de 200 g de pes total ≈ 200 kcal.', 'Representació arrodonida a meitats.'],
        extra: ['1660 kJ', '498 kJ']
    },
    {
        nom: 'Greixos',
        valor: ['1,3 g', '0,4 g'],
        quantitat: [1.3, 0.4],
        tipus: 'oli',
        unitat: 1,
        capacitat: 20,
        color: '#D5A937',
        detall: ['≈ 1,3 g d’oli', '≈ 0,4 g d’oli'],
        peu: ['1 g d’oli ≈ 1 g de greix.', 'Mesura virtual: 0–20 g.']
    },
    {
        nom: 'Greixos saturats',
        valor: ['0,3 g', '0,1 g'],
        quantitat: [0.3, 0.1],
        tipus: 'llet',
        unitat: 0.0195,
        capacitat: 20,
        color: '#F3EFE4',
        detall: ['≈ 15,38 g de llet', '≈ 5,13 g de llet'],
        peu: ['Llet sencera: 1,95 g de saturats / 100 g.', 'Mesura virtual: 0–20 g.']
    },
    {
        nom: 'Hidrats de carboni',
        valor: ['84 g', '25 g'],
        quantitat: [84, 25],
        tipus: 'pa',
        unitat: 27,
        detall: ['≈ 3,11 panets', '≈ 0,93 panets'],
        peu: ['1 panet rodó de 50 g ≈ 27 g d’hidrats.', 'Representació arrodonida a panets sencers.']
    },
    {
        nom: 'Sucres',
        valor: ['15 g', '4,5 g'],
        quantitat: [15, 4.5],
        tipus: 'sucre',
        unitat: 4,
        detall: ['3,75 terrossos', '1,125 terrossos'],
        peu: ['1 terròs de referència = 4 g.', 'Equivalència de sucres totals.']
    },
    {
        nom: 'Fibra alimentària',
        valor: ['6 g', '1,8 g'],
        quantitat: [6, 1.8],
        tipus: 'pera',
        unitat: 3.8,
        detall: ['≈ 1,58 peres', '≈ 0,47 peres'],
        peu: ['1 pera de 190 g ≈ 3,8 g de fibra.', 'Representació amb peres senceres i mitges.']
    },
    {
        nom: 'Proteïnes',
        valor: ['8 g', '2,4 g'],
        quantitat: [8, 2.4],
        tipus: 'formatge',
        unitat: 2.296,
        detall: ['≈ 3,48 porcions', '≈ 1,05 porcions'],
        peu: ['Porció didàctica: 8 g d’emmental.', 'Arrodoniment visual a mitges porcions.']
    },
    {
        nom: 'Sal',
        valor: ['0,84 g', '0,25 g'],
        quantitat: [0.84, 0.25],
        tipus: 'sal',
        unitat: 5,
        detall: ['16,8 % d’una culleradeta', '5 % d’una culleradeta'],
        peu: ['Culleradeta de referència: 5 g.', 'Porció de sal: volum simbòlic.']
    }
];
