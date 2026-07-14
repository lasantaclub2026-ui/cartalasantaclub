import { AfterViewInit, Component, NgZone } from '@angular/core';

type Producto = {
  nombre: string;
  categoria: string;
  subcategoria?: string;
  imagen: string;
  botella?: string;
  media?: string;
  precio?: string;
};

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {

  constructor(private ngZone: NgZone) {}

  seccionActiva = 'inicio';
  categoriaActual = 'Todos';

  categorias = [
  'Todos',
  'Licores',
  'Cervezas',
  'Cocteles',
  'Shots',
  'Otros'
];

  productos: Producto[] = [
    {
      nombre: 'AGUARDIENTE NARIÑO',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/nariño.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'AGUARDIENTE AMARILLO',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/amarillo.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'AGUARDIENTE ANTIOQUEÑO',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/antioqueño.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'RON VIEJO DE CALDAS',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/ron.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'RON VIEJO DE CALDAS 8 AÑOS',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/ron8años.png',
      botella: '$220.000',
    },
    {
      nombre: 'BACARDI LIMÓN',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/bacardilimon.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'JÄGERMEISTER',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/jagermeister.png',
      botella: '$300.000',
    },
    {
      nombre: 'SMIRNOFF TAMARINDO',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/tamarindo.png',
      botella: '$150.000',
    },
    {
      nombre: 'SMIRNOFF LULO',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/lulo.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'BRANDY DOMECQ',
      categoria: 'Licores',
      subcategoria: 'Licores Nacionales',
      imagen: 'assets/domeco.png',
      botella: '$150.000',
      media: '$90.000'
    },
    {
      nombre: 'OLMECA REPOSADO',
      categoria: 'Licores',
      subcategoria: 'TEQUILA',
      imagen: 'assets/olmeca.png',
      botella: '$180.000',
      media: '$110.000'
    },
    {
      nombre: 'JOSE CUERVO',
      categoria: 'Licores',
      subcategoria: 'TEQUILA',
      imagen: 'assets/josecuervo.png',
      botella: '$190.000',
      media: '$120.000'
    },
    {
      nombre: 'JIMADOR REPOSADO',
      categoria: 'Licores',
      subcategoria: 'TEQUILA',
      imagen: 'assets/jimador.png',
      botella: '$250.000',
      media: '$160.000'
    },
    {
      nombre: 'DON JULIO BLANCO',
      categoria: 'Licores',
      subcategoria: 'TEQUILA',
      imagen: 'assets/donjulio.png',
      botella: '$560.000',
    },
    {
      nombre: '1800 REPOSADO',
      categoria: 'Licores',
      subcategoria: 'TEQUILA',
      imagen: 'assets/1800.png',
      botella: '$580.000',
    },
    {
      nombre: 'RED LABEL',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/redlabel.png',
      botella: '$180.000',
      media: '$110.000'
    },
    {
      nombre: 'BUCHANAN´S DELUXE',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/buchanan.png',
      botella: '$340.000',
      media: '$210.000'
    },
    {
      nombre: 'BUCHANAN´S MASTER',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/buchananmaster.png',
      botella: '$400.000',
    },
    {
      nombre: 'SOMETHING SPECIAL',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/something.png',
      botella: '$180.000',
      media: '$100.000'
    },
    {
      nombre: 'BALLANTINE´S',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/ballantine.png',
      botella: '$180.000',
      media: '$100.000'
    },
    {
      nombre: 'OLD PARR',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/oldparr.png',
      botella: '$380.000',
      media: '$190.000'
    },
    {
      nombre: 'CHIVAS',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/chivas.png',
      botella: '$320.000',
      media: '$200.000'
    },
    {
      nombre: 'JACK DANIEL´S OLD',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/jackold.png',
      botella: '$320.000',
      media: '$170.000'
    },
    {
      nombre: 'JACK DANIEL´S HONEY',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/jackhoney.png',
      botella: '$320.000',
      media: '$170.000'
    },
    {
      nombre: 'JACK DANIEL´S APPLE',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/jackapple.png',
      botella: '$320.000',
      media: '$170.000'
    },
    {
      nombre: 'JACK DANIEL´S FIRE',
      categoria: 'Licores',
      subcategoria: 'WHISKY',
      imagen: 'assets/jackfire.png',
      botella: '$320.000',
      media: '$170.000'
    }, 
    {
      nombre: 'PECERA GRANDE',
      categoria: 'Licores',
      subcategoria: 'Para 5 personas',
      imagen: 'assets/peceragrande.png',
      precio: '$120.000',
    },
    { 
      nombre: 'PECERA MEDIANA',
      categoria: 'Licores',
      subcategoria: 'Para 3 personas',
      imagen: 'assets/peceramediana.png',
      precio: '$80.000',
    },
    {
      nombre: 'CORONA',
      categoria: 'Cervezas',
      imagen: 'assets/corona.png',
      precio: '$15.000',
    },
    {
      nombre: 'STELLA ARTOIS',
      categoria: 'Cervezas',
      imagen: 'assets/stella.png',
      precio: '$12.000',
    },
    {
      nombre: 'SMIRNOFF ICE APPLE',
      categoria: 'Cervezas',
      imagen: 'assets/ice.png',
      precio: '$20.000',
    },
    {
      nombre: 'MICHELOB',
      categoria: 'Cervezas',
      imagen: 'assets/michelob.png',
      precio: '$12.000',
    },
    {
      nombre: 'HEINEKEN',
      categoria: 'Cervezas',
      imagen: 'assets/heineken.png',
      precio: '$10.000',
    },
    {
      nombre: 'REDD´S',
      categoria: 'Cervezas',
      imagen: 'assets/reddsrose.png',
      precio: '$10.000',
    },
    {
      nombre: 'CLUB COLOMBIA',
      categoria: 'Cervezas',
      imagen: 'assets/club.png',
      precio: '$10.000',
    },
    {
      nombre: 'BUDWEISER',
      categoria: 'Cervezas',
      imagen: 'assets/budweiser.png',
      precio: '$10.000',
    },
    {
      nombre: 'AGUILA ORIGINAL',
      categoria: 'Cervezas',
      imagen: 'assets/aguila.png',
      precio: '$10.000',
    },
    {
      nombre: 'AGUILA LIGTH',
      categoria: 'Cervezas',
      imagen: 'assets/aguilalight.png',
      precio: '$10.000',
    },
    {
      nombre: 'CLASICA',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$14.000',
    },
    {
      nombre: 'CORONA',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$20.000',
    },
    {
      nombre: 'STELLA ARTOIS',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$18.000',
    },
    {
      nombre: 'MICHELOB',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$18.000',
    },
    {
      nombre: 'HEINEKEN',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$16.000',
    },
    {
      nombre: 'REDD´S',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$16.000',
    },
    {
      nombre: 'CLUB COLOMBIA',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$16.000',
    },
    {
      nombre: 'BUDWEISER',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$16.000',
    },
    {
      nombre: 'AGUILA',
      categoria: 'Cervezas',
      imagen: 'assets/michelada.png',
      subcategoria: 'MICHELADA',
      precio: '$16.000',
    },
    {
      nombre: 'SODA MICHELADA',
      categoria: 'Cervezas',
      imagen: 'assets/sodamichelada.png',
      subcategoria: 'SODA, LIMÓN Y SAL',
      precio: '$14.000',
    },
    {
      nombre: 'SODA ITALIANA',
      categoria: 'Cervezas',
      imagen: 'assets/sodaitaliana.png',
      subcategoria: 'SODA, LIMÓN Y SIROPE: MANZANA VERDE, MENTA, ARANDANOS, MARACUYA, SANDÍA, CEREZA, BLUE CURACAO',
      precio: '$18.000',
    },
    {
      nombre: 'MOJITO',
      categoria: 'Cocteles',
      imagen: 'assets/mojito.png',
      subcategoria: 'RON BLANCO, HIERBABUENA, LIMÓN, AZÚCAR Y SODA',
      precio: '$25.000',
    },
    {
      nombre: 'MARGARITA',
      categoria: 'Cocteles',
      imagen: 'assets/margarita.png',
      subcategoria: 'TEQUILA, TRIPLE SEC Y LIMÓN',
      precio: '$25.000',
    },
    {
      nombre: 'DAIQUIRI',
      categoria: 'Cocteles',
      imagen: 'assets/daiquiri.png',
      subcategoria: 'RON, LIMÓN Y AZÚCAR',
      precio: '$25.000',
    },
    {
      nombre: 'CHERRY DAIQUIRI',
      categoria: 'Cocteles',
      imagen: 'assets/cherrydaiquiri.png',
      subcategoria: 'RON BLANCO, CEREZA, LIMÓN Y AZÚCAR',
      precio: '$30.000',
    },
    {
      nombre: 'COSMOPOLITAN',
      categoria: 'Cocteles',
      imagen: 'assets/cosmopolitan.png',
      subcategoria: 'VODKA, TRIPLE SEC, CEREZA Y LIMÓN',
      precio: '$25.000',
    },
    {
      nombre: 'CUBA LIBRE',
      categoria: 'Cocteles',
      imagen: 'assets/cubalibre.png',
      subcategoria: 'RON, COCA-COLA Y LIMÓN',
      precio: '$30.000',
    },
    {
      nombre: 'WHISKY SOUR',
      categoria: 'Cocteles',
      imagen: 'assets/whiskysour.png',
      subcategoria: 'WHISKY, LIMÓN Y AZÚCAR',
      precio: '$30.000',
    },
    {
      nombre: 'SCREWDRIVER',
      categoria: 'Cocteles',
      imagen: 'assets/screwdriver.png',
      subcategoria: 'VODKA Y JUGO DE NARANJA',
      precio: '$25.000',
    },
    {
      nombre: 'BLUE LAGOON',
      categoria: 'Cocteles',
      imagen: 'assets/bluelagon.png',
      subcategoria: 'VODKA, BLUE CURACAO Y LIMÓN',
      precio: '$25.000',
    },
    {
      nombre: 'TEQUILA SUNRISE',
      categoria: 'Cocteles',
      imagen: 'assets/tequilasunrise.png',
      subcategoria: 'TEQUILA, JUGO DE NARANJA Y SANDÍA',
      precio: '$30.000',
    },
    {
      nombre: 'GIN TONIC',
      categoria: 'Cocteles',
      imagen: 'assets/gintonic.png',
      subcategoria: 'GINEBRA Y AGUA TONICA',
      precio: '$25.000',
    },
    {
      nombre: 'GIN TONIC FRUTOS ROJOS',
      categoria: 'Cocteles',
      imagen: 'assets/gintonicrojo.png',
      subcategoria: 'GINEBRA, FRUTOS ROJOS Y AGUA TONICA',
      precio: '$25.000',
    },
    {
      nombre: 'BLACK RUSSIAN',
      categoria: 'Cocteles',
      imagen: 'assets/blackrussian.png',
      subcategoria: 'VODKA Y LICOR DE CAFÉ',
      precio: '$30.000',
    },
    {
      nombre: 'HURRICANE',
      categoria: 'Cocteles',
      imagen: 'assets/hurricane.png',
      subcategoria: 'RON, SANDÍA Y CEREZA',
      precio: '$25.000',
    },
    {
      nombre: 'TOM COLLINS',
      categoria: 'Cocteles',
      imagen: 'assets/tomcollins.png',
      subcategoria: 'GINEBRA, LIMÓN, AZÚCAR Y SODA',
      precio: '$30.000',
    },
    {
      nombre: 'LEMON DROP MARTINI',
      categoria: 'Cocteles',
      imagen: 'assets/lemondrip.png',
      subcategoria: 'VODKA, JUGO DE NARANJA, LIMÓN Y AZÚCAR',
      precio: '$25.000',
    },
    {
      nombre: 'VODKA TONIC',
      categoria: 'Cocteles',
      imagen: 'assets/gintonic.png',
      subcategoria: 'VODKA Y AGUA TONICA',
      precio: '$25.000',
    },
    {
      nombre: 'MEXICAN MULE',
      categoria: 'Cocteles',
      imagen: 'assets/mexicanmule.png',
      subcategoria: 'TEQUILA, SODA Y LIMÓN',
      precio: '$25.000',
    },
     {
      nombre: 'HIERBA BENDITA',
      categoria: 'Cocteles',
      imagen: 'assets/coctelautor1.png',
      subcategoria: 'COCTEL DE AUTOR: GIN, VERMOUTH, LIMÓN, MANZANA VERDE Y MIXER DE MARGARITA',
      precio: '$40.000',
    },
    {
      nombre: 'VOLCANO PARTY',
      categoria: 'Cocteles',
      imagen: 'assets/coctelautor3.png',
      subcategoria: 'COCTEL DE AUTOR: SMIRNOFF TAMARINDO, GIN, SANDÍA, LIMÓN Y GOTAS DE AJÍ',
      precio: '$45.000',
    },
    {
      nombre: 'OLOCAUSTO',
      categoria: 'Cocteles',
      imagen: 'assets/coctelautor4.png',
      subcategoria: 'COCTEL DE AUTOR: WHISKY, VODKA, VERMOUTH, ARANDANO Y CREMA DE WHISKY',
      precio: '$45.000',
    },
    {
      nombre: 'AMORE MIO',
      categoria: 'Cocteles',
      imagen: 'assets/coctelautor2.png',
      subcategoria: 'COCTEL DE AUTOR: GIN, VODKA, CEREZA, JUGO DE NARANJA Y LIMÓN',
      precio: '$40.000',
    },
    {
      nombre: 'MÉXICO LINDO',
      categoria: 'Cocteles',
      imagen: 'assets/coctelautor5.png',
      subcategoria: 'COCTEL DE AUTOR: TEQUILA BLANCO, GIN, LIMÓN, CEREZA Y GOTAS DE AJÍ',
      precio: '$40.000',
    },
    {
      nombre: 'CUERNOS DEL DIABLO',
      categoria: 'Cocteles',
      imagen: 'assets/coctelautor6.png',
      subcategoria: 'COCTEL DE AUTOR: TEQUILA, WHISKY, RON, GIN, SANDÍA Y LIMÓN',
      precio: '$45.000',
    },
    {
      nombre: 'COFFE SIN',
      categoria: 'Shots',
      imagen: 'assets/shot8.png',
      subcategoria: 'LICOR CAFE, MIXER MARGARITA Y LIMÓN',
      precio: '$10.000',
    },
    {
      nombre: 'GREEN SIN',
      categoria: 'Shots',
      imagen: 'assets/shot1.png',
      subcategoria: 'VODKA, MANZANA VERDE Y LIMÓN',
      precio: '$10.000',
    },
    {
      nombre: 'BLESSED',
      categoria: 'Shots',
      imagen: 'assets/shot2.png',
      subcategoria: 'GIN, BLUE CURACAO, TRIPLE SEC Y LIMÓN',
      precio: '$12.000',
    },
    {
      nombre: 'RED BOMB',
      categoria: 'Shots',
      imagen: 'assets/shot3.png',
      subcategoria: 'WHISKY, CEREZA, SANDÍA, TRIPLE SEC Y LIMÓN',
      precio: '$10.000',
    },
    {
      nombre: 'CHERRY KISS',
      categoria: 'Shots',
      imagen: 'assets/shot3.png',
      subcategoria: 'TEQUILA, CEREZA Y TRIPLE SEC',
      precio: '$10.000',
    },
    {
      nombre: 'PALO SANTO',
      categoria: 'Shots',
      imagen: 'assets/shot4.png',
      subcategoria: 'RON, MARACUYÁ, TRIPLE SEC Y LIMÓN',
      precio: '$10.000',
    },
    {
      nombre: 'BESO PROHIBIDO',
      categoria: 'Shots',
      imagen: 'assets/shot1.png',
      subcategoria: 'GIN, MENTA, TRIPLE SEC Y LIMÓN',
      precio: '$12.000',
    },
    {
      nombre: 'FUEGO SANTO',
      categoria: 'Shots',
      imagen: 'assets/shot3.png',
      subcategoria: 'TEQUILA, TRIPLE SEC, SANDÍA, LIMÓN, SAL Y TAJÍN',
      precio: '$10.000',
    },
    {
      nombre: 'LA SERIESITA',
      categoria: 'Shots',
      imagen: 'assets/shot7.png',
      subcategoria: 'VODKA, SIROPE ARÁNDANOS, BLUE CURACAO Y LIMÓN',
      precio: '$10.000',
    },
    {
      nombre: 'LA DIABLA',
      categoria: 'Shots',
      imagen: 'assets/shot6.png',
      subcategoria: 'GIN, TEQUILA, RON, WHISKY, VODKA y LIMÓN',
      precio: '$12.000',
    },
    {
      nombre: 'GATORADE',
      categoria: 'Otros',
      imagen: 'assets/gatorade.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$12.000',
    },
    {
      nombre: 'AGUA',
      categoria: 'Otros',
      imagen: 'assets/agua.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$6.000',
    },
    {
      nombre: 'ELECTROLIT',
      categoria: 'Otros',
      imagen: 'assets/electrolit.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$18.000',
    },
    {
      nombre: 'RED BULL',
      categoria: 'Otros',
      imagen: 'assets/redbull.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$18.000',
    },
    {
      nombre: 'SODA',
      categoria: 'Otros',
      imagen: 'assets/soda.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$10.000',
    },
    {
      nombre: 'COCA-COLA', 
      categoria: 'Otros',
      imagen: 'assets/cocacola.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$10.000',
    },
    {
      nombre: 'BONFIEST',
      categoria: 'Otros',
      imagen: 'assets/bonfiest.png',
      subcategoria: 'BEBIDA SIN LICOR',
      precio: '$10.000, BOMBA: $20.000',
    },
  ];

  get productosFiltrados() {
    if (this.categoriaActual === 'Todos') {
      return this.productos;
    }

    return this.productos.filter(
      producto => producto.categoria === this.categoriaActual
    );
  }

  cambiarCategoria(categoria: string) {
  this.categoriaActual = categoria;

  setTimeout(() => {
    const carta = document.getElementById('carta');

    if (carta) {
      carta.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, 50);
}
  cambiarSeccion(seccion: string) {
  this.seccionActiva = seccion;
}

  ngAfterViewInit() {

    const sections = document.querySelectorAll('section, footer');

    const observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            this.ngZone.run(() => {
              this.seccionActiva = entry.target.id;
            });

          }

        });

      },
      {
        threshold: 0.35,
        rootMargin: '-120px 0px -40% 0px'
      }
    );

    sections.forEach(section => observer.observe(section));

  }

}