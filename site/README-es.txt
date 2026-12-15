ON THE BOX — una web para saber dónde ver pelis y series en el Reino Unido
==========================================================================

Qué es
------
Una sola página web que responde a una pregunta: ¿qué servicio británico
tiene la película o la serie que quieres, y dónde ves la tele en directo?
Todo funciona en el navegador: sin servidor, sin base de datos, sin cuentas y
sin analítica.

Qué hay en la carpeta
---------------------
on-the-box.html         la descarga principal: toda la página en un archivo.
                        Tócalo y se abre, sin descomprimir y sin instalar nada
app-manifest.json       la copia que busca el propio archivo on-the-box.html
guides/                 las guías imprimibles de TV: live-tv-guide.pdf y
                        live-tv-guide-es.pdf, las mismas dos como webs, y
                        live-tv-guide-phone.pdf / -es.pdf: una columna,
                        para leer en el móvil; además free-to-watch.html y
                        -es.html, la lista de gratis para imprimir
on-the-box/             la misma página como carpeta, para publicarla online
  index.html            toda la página: estructura, estilos y datos
                        en un archivo
  manifest.json         permite instalarla como app en el móvil
  app-manifest.json     el manifiesto al que apunta la página
  service-worker.js     copia sin conexión y renovación de la caché
  icon-180.png          iconos para la pantalla de inicio
  icon-192.png
  icon-512.png
  icon-maskable-512.png
  guides/               las mismas guías y la lista de gratis otra vez,
                        para que la carpeta funcione por sí sola
README.txt              la versión en inglés de este archivo
install-android.png     los pasos de instalación en Android, en una imagen
install-android-es.png  la misma imagen en español
README-es.txt           este archivo en español

Cómo usarla
-----------
La descarga principal es on-the-box.html. Es toda la página en un solo archivo:
tócalo donde lo hayas descargado y se abre; no hay que descomprimir ni
instalar nada, y todo menos los enlaces en vivo funciona sin conexión.

El zip sirve para otras dos cosas. Para publicar la web, sube el contenido de
on-the-box/ a cualquier alojamiento estático y mantén los nombres de los
archivos como están: sin servidor, sin base de datos y sin nada que compilar.
Para instalarla como app, usa la dirección web, como explica la sección de
instalación: los navegadores solo la ofrecen por HTTPS. También puedes abrir
on-the-box/index.html directamente desde la carpeta.

Instalarla como app
-------------------
Solo se puede instalar desde la dirección web, no desde un archivo guardado ni
desde una copia compartida por http sin cifrar: el navegador solo instala una
página que llega por HTTPS. Una copia abierta así ya lo dice en la página, en
vez de mostrar un botón que allí no puede funcionar.

Abre https://kitty-tickle-transport-78g9fv.freebuff.site y pulsa el botón
«Instalar app» de la página o sigue los pasos de tu dispositivo.

Android (Chrome) — se instala como app
  1. Abre https://kitty-tickle-transport-78g9fv.freebuff.site en Chrome.
     Escríbela o pégala; no la abras desde un enlace de otra app ni en una
     pestaña de incógnito.
  2. Toca el botón dorado «Instalar app» / Install app que hay bajo la
     introducción (el texto depende del idioma del móvil) y luego «Instalar»
     / Install en la ventana. Elige esa opción, no «Añadir a pantalla de
     inicio».
  3. Ábrela desde el cajón de aplicaciones, no desde un icono del escritorio.
  4. Para comprobar que es una app de verdad: en Ajustes → Aplicaciones debe
     aparecer On the Box con el botón Desinstalar.

  Si en Ajustes > Aplicaciones no aparece On the Box, el móvil creó un acceso
  directo en lugar de una app, y reinstalar no lo cambia. Chrome tampoco
  instala desde una pestaña de incógnito, por eso el paso 1 pide no usarla.
  En cualquier caso la página funciona con normalidad (buscador, pestañas,
  idioma, enlaces y copia sin conexión), y la sección de accesos directos de
  más abajo es la forma de usarla.

Android (Samsung Internet, Firefox, otros navegadores)
  Estos crean un acceso directo en la pantalla de inicio en lugar de una app,
  y el acceso directo vuelve a abrir la web dentro del navegador con su
  barra de direcciones. Firefox no puede instalar webs: la página te lo dice
  cuando tocas el botón de instalar. Chrome es el que más probabilidades
  tiene de crear una app de verdad en vez de un acceso directo.

iPhone y iPad (solo Safari)
  Chrome y Firefox en iPhone y iPad no pueden instalar webs. Abre la
  dirección en Safari, toca el botón Compartir y luego «Añadir a pantalla de
  inicio». Normalmente se abre a pantalla completa desde el icono.

En iPhone y iPad, usa la dirección web en lugar de esta descarga: Safari no
puede abrir una página que va dentro de un zip.

Windows (Chrome o Edge)
  Pulsa el icono de instalar del extremo derecho de la barra de direcciones,
  o abre el menú y elige «Instalar página como app». En Edge es
  «Aplicaciones», y luego «Instalar este sitio como aplicación». Se abre
  en su propia ventana y aparece en el menú Inicio.

Comprobar la instalación en el móvil
------------------------------------
Hazlo en este orden, en Chrome en el móvil.

  1. Escribe o pega la dirección en la barra de direcciones. No la abras
     desde un enlace de otra app ni en una pestaña de incógnito.
  2. Busca el botón dorado «Instalar app» bajo la introducción. Debe
     aparecer solo.
  3. Tócalo. Chrome debe ofrecer Instalar. Elige esa opción, no «Añadir a
     pantalla de inicio». Si no sale ninguna ventana, apunta lo que dice
     la página.
  4. Cierra Chrome y abre On the Box desde el cajón de aplicaciones, no
     desde un icono del escritorio. No debe verse la barra de direcciones.
  5. Abre Ajustes y luego Aplicaciones. Debe aparecer On the Box, con el
     botón Desinstalar. Si no aparece, Chrome creó un acceso directo.
  6. Abre la app una vez con internet, activa el modo avión y ábrela otra
     vez. La página y sus tarjetas deben seguir viéndose.
  7. Toca Español, cierra la app y ábrela de nuevo. Debe seguir en
     español.
  8. Si también tienes la descarga: abre on-the-box.html desde Descargas.
     El botón de instalar debe haber desaparecido, y una línea debe
     remitirte a la dirección web. En español dice lo mismo.

Acceso directo en la pantalla de inicio (cuando no se puede instalar)
---------------------------------------------------------------------
Algunos móviles solo crean un acceso directo en lugar de una app: el icono
abre la web en el navegador, con la barra de direcciones a la vista. Aun así
funciona, se actualiza solo y guarda una copia sin conexión en cuanto abres
la página una vez.

Android (Chrome)
  1. Abre la misma dirección en Chrome.
  2. Toca el menú de tres puntos, arriba a la derecha, y luego Añadir a
     pantalla de inicio.
  3. Ponle de nombre «On the Box» y guarda.
  4. Ábrelo desde el icono; carga en una pestaña del navegador.

  En Edge: menú, luego «Añadir al teléfono» y luego «Añadir a pantalla de
  inicio». En Samsung Internet: menú, luego «Añadir página a» y luego
  «Pantalla de inicio». Abre la dirección en el navegador, no en una pestaña
  de incógnito ni desde un enlace de otra app.

iPhone y iPad (Safari)
  Toca Compartir, luego «Añadir a pantalla de inicio» y luego Añadir. Suele
  abrirse a pantalla completa; en algunos aparatos se abre con una barra.

Lo que no te ofrece un acceso directo: ni una entrada en Ajustes >
Aplicaciones, ni un sitio en el cajón de aplicaciones, ni una ventana propia,
ni que se vea a pantalla completa. Para quitarlo, mantén pulsado el icono y
bórralo. No deja nada en el móvil.

Una copia abierta desde la carpeta (sin instalar)
  Muestra la página completa, pero no se puede instalar: ni icono en la
  pantalla de inicio, ni entrada en el cajón de aplicaciones, ni copia sin
  conexión. Instálala desde la dirección web.

Idiomas
-------
Inglés y español, con los botones EN / ES de arriba. Los títulos, los nombres
de los canales y sus diales se quedan como están en las listas británicas;
todo lo demás está traducido, incluidas las tarjetas de los servicios
gratis.

Qué hay en la página
--------------------
- 356 títulos (películas, series, tele infantil, anime y clásicos) con el
  servicio británico que los tiene y un enlace a justwatch.com/uk para
  comprobarlo.
- Tarjetas de suscripción de 14 servicios con los precios «desde» actuales en
  el Reino Unido.
- 16 servicios gratis: BBC iPlayer, ITVX, Channel 4, 5, U, Freeview, Freely,
  Tubi, Pluto TV, CBS on Pluto TV, Plex, Samsung TV Plus, Rakuten TV,
  STV Player, S4C Clic y BFI Player.
- 191 filas de canales en directo con los diales de Freeview, Sky,
  Glass/Stream, Virgin y Freesat, más una sección con la guía de tele.
- Filas de música y vídeos musicales, y qué pone cada canal.
- Una sección de descargas que explica qué servicios dejan guardar
  programas sin conexión y en qué aparatos.
- Indicaciones sobre control parental y un botón para instalar la app que le
  pide al navegador que la instale cuando puede y, si no, muestra las
  instrucciones de tu dispositivo.

Notas de precisión
------------------
Los precios y los números de canal se comprobaron en diciembre de 2026 en
las webs de los propios servicios y en listas de canales publicadas. La
disponibilidad cambia constantemente: por eso cada tarjeta enlaza al
servicio o a JustWatch, que siempre está al día. Los catálogos gratis, en
especial, rotan cada mes.

Aquí no se aloja ninguna emisión y no se enlaza nada raro: cada enlace va a
un servicio británico con licencia o a una cadena.

Actualizaciones
---------------
Diciembre de 2026
- Se añadieron otros 35 títulos gratis: 17 películas y 18 series. Cada servicio
  gratis se comprobó en JustWatch UK el 15 de diciembre de 2026. Las películas
  son What Women Want (5, YouTube); Meet the Fockers (ITVX); How the Grinch
  Stole Christmas, Jingle All the Way (Channel 4); A Christmas Carol (Tubi,
  Plex); The Quiet American (Prime Video Free, Plex); Nativity 2: Danger in
  the Manger! (BBC iPlayer, Plex, YouTube); Birdman or (The Unexpected Virtue
  of Ignorance), Incendies (Plex); Margin Call (Tubi, Plex, Pluto TV);
  Coherence (Tubi, Plex); It Follows (ITVX, Plex); Glengarry Glen Ross (Tubi,
  Pluto TV, YouTube); The Birdcage (Prime Video Free, YouTube); O Brother,
  Where Art Thou? (YouTube); WarGames (Prime Video Free, YouTube); Monster
  (Tubi, ITVX). Las series son Law & Order: Special Victims Unit, The Good
  Wife (5); Halt and Catch Fire (Tubi, ITVX, 5); Humans (Channel 4, Prime
  Video Free, 5); The Devil's Hour (ITVX, Prime Video Free); Star Trek:
  Strange New Worlds, Black Sails, The Staircase (ITVX); The Blacklist, Abbott
  Elementary (Channel 4); Toast of London (Channel 4, U); The Marlow Murder
  Club (Channel 4, U, BBC iPlayer); Shakespeare & Hathaway - Private
  Investigators (BBC iPlayer, U); North & South (U); Kim's Convenience (Pluto
  TV, Plex); Leverage, Rectify, Ash vs Evil Dead (Tubi). En los dos idiomas. El
  catálogo ya tiene 1001 títulos, 559 de ellos gratis: 164 películas y 395
  series.
- JustWatch UK ya lista servicios gratis para seis títulos más, así que se
  añaden: BBC iPlayer para Bluey, Octonauts, Postman Pat: Special Delivery
  Service y Peter Rabbit; BBC iPlayer y 5 para Fireman Sam; Tubi para Planet
  Earth. Bing, In the Night Garden, JoJo & Gran Gran y Dennis & Gnasher
  Unleashed! ya mostraban BBC iPlayer, así que no cambian. Comprobados el 15 de
  diciembre de 2026. En los dos idiomas. El catálogo tiene ahora 966 títulos,
  524 gratis: 147 películas y 377 series.
- Se revisaron en JustWatch UK las 549 fichas que mostraban un servicio gratis. En
  39 de ellas JustWatch UK ya no lista ese servicio gratis, así que se quitó.
  Comprobadas el 15 de diciembre de 2026. Películas: Poor Things, Pearl, Sexy
  Beast, Scarface, Attack the Block, Django Unchained (Channel 4); The Wolf of
  Wall Street, Hell or High Water, Scream, The Silence of the Lambs (BBC iPlayer);
  Harry Potter and the Philosopher's Stone, Harry Potter and the Deathly Hallows:
  Part 2, The Queen (ITVX); Cloverfield, Spotlight, A Beautiful Mind (YouTube);
  Dracula (Plex). Series: The Chase, The Wombles (ITVX); First Dates, Countryfile,
  Newsround, Blue Peter, Planet Earth, The Sixth Commandment, Steeltown Murders
  (BBC iPlayer; Steeltown Murders sigue en Channel 4 y U); I'm Alan Partridge (U);
  Go Jetters (CBeebies; sigue en BBC iPlayer); Bluey, Octonauts, Bing, In the
  Night Garden, Teletubbies, Fireman Sam, Postman Pat: Special Delivery Service,
  Peter Rabbit, JoJo & Gran Gran, Bob the Builder, Dennis & Gnasher Unleashed!
  (YouTube; Teletubbies sigue en Plex y Prime Video Free). En los dos idiomas. El
  catálogo ya tiene 966 títulos, 518 de ellos gratis: 147 películas y 371 series.
  Mastermind se quedó como estaba porque JustWatch UK no tiene ficha del concurso
  de 1972.
- Se añadieron otros 35 títulos gratis: 17 películas y 18 series. Cada servicio
  gratis se comprobó en JustWatch UK el 15 de diciembre de 2026. Las películas
  son The Hunger Games, Catching Fire, Mockingjay - Part 1 y The Ballad of
  Songbirds & Snakes, Planes, Trains and Automobiles (BBC iPlayer); Home Alone,
  Home Alone 2: Lost in New York, Arthur Christmas (Channel 4); Elf, Meet the
  Parents (ITVX); The Grinch (BBC iPlayer, ITVX); The Big Short (Plex); The King
  of Comedy (Tubi); Paths of Glory, The Night of the Hunter (Tubi, Prime Video
  Free, YouTube); Local Hero (Plex, Pluto TV); Spaceballs (YouTube). Las series
  son Strike, Industry, Rome, The Trip, What We Do in the Shadows, Colin from
  Accounts (BBC iPlayer); Merlin (BBC iPlayer, Prime Video Free); The West Wing,
  Modern Family, The Good Doctor (Channel 4); Parks and Recreation, Elementary
  (Channel 4, U); Jonathan Creek (Channel 4, BBC iPlayer, U); All Creatures
  Great & Small, Blue Bloods (5); Mr. Bean (Prime Video Free, ITVX, Plex); Top
  Gear (BBC iPlayer, U, Tubi, Plex); Farscape (ITVX, Tubi, Plex, Pluto TV, Prime
  Video Free). En los dos idiomas. El catálogo ya tiene 966 títulos, 549 de ellos
  gratis: 164 películas y 385 series.
- Se revisaron en JustWatch UK las 92 fichas que faltaban en servicios de
  suscripción. 4 son gratis y ahora lo muestran. Comprobadas el 15 de diciembre
  de 2026: Red One (ITVX), Battlestar Galactica (ITVX), Better Call Saul (Plex)
  y Seinfeld (Plex). JustWatch pone las dos últimas como Plex Live TV, los canales
  gratis en directo de Plex. En los dos idiomas. El catálogo ya tiene 931 títulos,
  514 de ellos gratis: 147 películas y 367 series. Ya se han revisado en
  JustWatch UK todas las fichas que no mostraban servicio gratis.
- 35 fichas que no mostraban servicio gratis sí lo tienen en JustWatch UK, y ahora
  lo muestran. Comprobadas el 15 de diciembre de 2026. Películas: Everything
  Everywhere All at Once (Channel 4); Past Lives, The Holiday, Last Christmas,
  The Wolf of Wall Street, The Substance, Scream, Shaun the Sheep Movie (BBC
  iPlayer); The Gruffalo, Room on the Broom, Stick Man, Zog, The Highway Rat,
  Superworm, Tiddler, The Snail and the Whale (BBC iPlayer); Barbie, Portrait of
  a Lady on Fire, Love Actually (ITVX); Roman Holiday, Forrest Gump, Cloverfield
  (YouTube); Unfaithful, Damage (Plex); Cruel Intentions (Tubi); How to Have Sex
  (Channel 4). Series: The Traitors (UK), Doctor Who (2005), Strictly Come
  Dancing, Interview with the Vampire, Deadly 60, Dodger (BBC iPlayer); Call the
  Midwife (BBC iPlayer, U); Gilmore Girls (5); Fallout (Prime Video Free). En los
  dos idiomas. El catálogo ya tiene 931 títulos, 510 de ellos gratis: 146
  películas y 364 series.
- Cómo se hizo la comprobación: se revisaron en JustWatch UK todas las fichas sin
  ningún servicio (48) y todas las que solo tenían alquiler, compra o Sky Cinema
  (93). De las 313 fichas en servicios de suscripción se revisaron 221. Las otras
  92, casi todas en Netflix, HBO Max y Disney+, aún necesitan revisión.
- Se añadieron otros 35 títulos gratis: 4 películas y 31 series. Cada servicio
  gratis se comprobó en JustWatch UK el 15 de diciembre de 2026. Las películas
  son The Colditz Story (BBC iPlayer), Carry On Sergeant (ITVX), Carry On Cleo
  (Tubi) y Dracula (Plex). Las series son Grace, Angela Black, The Sister, A
  Confession, Professor T, The Larkins, Archie, Joan, Douglas Is Cancelled,
  Nolly, Tom Jones (ITVX); White House Farm (Channel 4, ITVX); Manhunt (ITVX, 5);
  The Reckoning, Boat Story, Ludwig (BBC iPlayer); Steeltown Murders (BBC iPlayer,
  Channel 4, U); Home, The Windsors, Year of the Rabbit, This Way Up, Big Mood,
  Don't Hug Me I'm Scared (Channel 4); Goodnight Sweetheart, George and Mildred,
  Dempsey and Makepeace, Boon (ITVX); Lovejoy, Bergerac (Channel 4, U); Topsy and
  Tim y Baby Jake (BBC iPlayer). En los dos idiomas. El catálogo ya tiene 931
  títulos, 475 de ellos gratis: 120 películas y 355 series.
- Raa Raa the Noisy Lion no mostraba servicio y ahora muestra BBC iPlayer.
  Comprobado en JustWatch UK el 15 de diciembre de 2026.
- Se añadieron otros 35 títulos gratis: 5 películas y 30 series. Cada servicio
  gratis se comprobó en JustWatch UK el 15 de diciembre de 2026. Las películas
  son The Last Emperor (Tubi), The Dark Crystal (Prime Video Free, ITVX, Plex,
  Pluto TV, YouTube), Willow (ITVX), Erik the Viking (Prime Video Free) y Red Road
  (Plex). Las series son Prime Suspect, The Street, Remember Me, The Tower, The
  Ipcress File, Stonehouse, Litvinenko, Malpractice, Payback, DI Ray, Ridley,
  McDonald & Dodds (ITVX); Ashes to Ashes, The Fall (BBC iPlayer, Prime Video
  Free); The Pact, Such Brave Girls (BBC iPlayer); Hotel Portofino, The Gathering,
  Queenie, Alice & Jack, Truelove, The Change, Everyone Else Burns (Channel 4);
  Victoria (ITVX, 5); All Creatures Great and Small, Our Yorkshire Farm, The
  Hotel Inspector (5); Waiting for God, Birds of a Feather (Channel 4, U); The
  Thin Blue Line (Prime Video Free, BBC iPlayer). En los dos idiomas. El catálogo
  ya tiene 896 títulos, 439 de ellos gratis: 116 películas y 323 series.
- Se añadieron otros 35 títulos gratis: 2 películas y 33 series. Cada servicio
  gratis se comprobó en JustWatch UK el 15 de diciembre de 2026. Las películas
  son The Fallen Idol y The Family Way (Plex). Las series son The Hour, The
  Mallorca Files, The Other One (Prime Video Free); Shakespeare & Hathaway, The
  Chelsea Detective, Mock the Week, Alma's Not Normal (U); Hope Street, Beyond
  Paradise, The Gold, Three Girls, Guilt, King Gary, Starstruck, Escape to the
  Country, Twirlywoos, Justin's House, Gigglebiz, Timmy Time, The Dumping Ground,
  So Awkward, Jamie Johnson, The Beaker Girls, Odd Squad, Art Ninja y The Next
  Step (BBC iPlayer); Des, The Pembrokeshire Murders, Little Boy Blue, Tipping
  Point (ITVX); 24 Hours in A&E, 8 Out of 10 Cats Does Countdown y Dead Pixels
  (Channel 4). En los dos idiomas. El catálogo ya tiene 861 títulos, 404 de ellos
  gratis: 111 películas y 293 series.
- Dos películas que no mostraban servicio gratis ahora lo muestran: Alfie en
  YouTube y Jaws en BBC iPlayer. Las dos comprobadas en JustWatch UK el 15 de
  diciembre de 2026.
- Se añadieron 35 títulos gratis más: 5 películas y 30 series. Cada servicio
  gratis se comprobó en JustWatch UK el 15 de diciembre de 2026. Las películas
  nuevas son Prisoners, Capote, The Railway Children, Attack the Block y
  Scrapper. Las series nuevas son The Cleaner, Mum, Him & Her, Rev., Twenty
  Twelve, W1A, Staged, Not Going Out, Two Doors Down, Still Game, Last Tango in
  Halifax, Wallander, Hinterland, The Virtues, Father Brown, Sister Boniface
  Mysteries, Magpie Murders, Annika, The Sixth Commandment, The Long Shadow,
  Richard Osman's House of Games, Only Connect, The Great Pottery Throw Down,
  Homes Under the Hammer, The Supervet, The Adventures of Paddington, Supertato,
  Pip and Posy, Moon and Me y Alphablocks. En los dos idiomas. El catálogo ya
  tiene 826 títulos, 367 de ellos gratis: 107 películas y 260 series.
- 17 títulos que no mostraban ningún servicio ahora muestran el servicio gratis
  que tienen: Heat en Channel 4; Get Out, Brooklyn, Aftersun, The Thick of It,
  This Country, Happy Valley, Silent Witness, The Repair Shop, The Great British
  Sewing Bee, Vigil, I May Destroy You, Chuggington, Horrible Histories, The
  Worst Witch y Hetty Feather en BBC iPlayer; The Queen en ITVX. Todos
  comprobados en JustWatch UK el 15 de diciembre de 2026.
- Las listas de gratis para imprimir ya encajan en un folio A4 y en la pantalla
  del móvil. En A4 las filas son un poco más juntas, así que la lista ocupa 9
  hojas en vez de 10, y las notas del final van con las últimas filas, no solas
  en una hoja casi vacía. Los márgenes son de 14 mm a los lados y arriba, y de
  13 mm abajo. En el móvil el servicio gratis va debajo de cada título, así que
  ningún título se aprieta ni se corta y la página ya no se mueve de lado. En
  los dos idiomas.
- La lista de gratis ya se puede imprimir desde la propia web. Hay dos archivos
  nuevos en guides/: free-to-watch.html en inglés y free-to-watch-es.html en
  español. Cada uno lista los 315 títulos gratis, 97 películas y 218 series, con
  el servicio gratis de cada uno, y está hecho para imprimir en A4. La parte
  «Enlaces de descarga para compartir» de la página enlaza los dos archivos, en
  los dos idiomas, así que cualquiera los puede bajar de la web o del zip. El
  zip ya tiene 34 archivos.
- Se añadieron 35 títulos gratis más: 14 películas y 21 series. Todas se ven
  gratis en el Reino Unido, con anuncios o con el canon de la televisión. Los
  servicios gratis son BBC iPlayer, ITVX, Channel 4, 5, U, Plex, Pluto TV,
  YouTube y Prime Video Free. Cada servicio gratis se comprobó en JustWatch UK
  el 15 de diciembre de 2026. En los dos idiomas. El catálogo ya tiene 791
  títulos. No cambió ninguna fila de canales, así que la lista sigue con 242
  filas y las guías y sus PDF son los mismos de antes.
- Se añadieron 35 títulos de los años 2010: 22 películas y 13 series. Dónde se
  ve cada uno en el Reino Unido se comprobó en JustWatch UK el 14 de diciembre de
  2026. En los dos idiomas. El catálogo ya tiene 756 títulos. No cambió ninguna
  fila de canales, así que la lista sigue con 242 filas y las guías y sus PDF son
  los mismos de antes.
- Se añadieron 35 títulos gratis: 8 películas y 27 series. Todas se ven gratis
  en el Reino Unido, con anuncios o con el canon de la televisión. Los servicios
  gratis son BBC iPlayer, ITVX, Channel 4, 5, U, Tubi, Plex y Pluto TV. Cada
  servicio gratis se comprobó en JustWatch UK el 14 de diciembre de 2026. En los
  dos idiomas. El catálogo ya tiene 721 títulos. No cambió ninguna fila de
  canales, así que la lista sigue con 242 filas y las guías y sus PDF son los
  mismos de antes.
- Se añadieron 35 títulos de los años 60 y 70: 25 películas y 10 series. Once
  son gratis con anuncios, en BBC iPlayer, ITVX, Channel 4, U, Tubi, Plex,
  Pluto TV o YouTube. Las demás están en un servicio de suscripción, o para
  alquilar o comprar. Dónde se ve cada una en el Reino Unido se comprobó en
  JustWatch UK el 14 de diciembre de 2026. En los dos idiomas. La pestaña Cine
  VHS ya lista 124 películas y el catálogo 686 títulos. No cambió ninguna fila
  de canales, así que la lista sigue con 242 filas y las guías y sus PDF son los
  mismos de antes.
- Se añadieron 35 títulos de los años 2020: 27 películas y 8 series. Ocho son
  gratis con anuncios, en BBC iPlayer, ITVX o Channel 4. Las demás están en un
  servicio de suscripción, o para alquilar o comprar. Dónde se ve cada una en el
  Reino Unido se comprobó en JustWatch UK el 14 de diciembre de 2026. En los dos
  idiomas. El catálogo ya tiene 651 títulos. No cambió ninguna fila de canales,
  así que la lista sigue con 242 filas y las guías y sus PDF son los mismos de
  antes.
- Se añadieron 35 títulos de los años 80: 25 películas y 10 series. Catorce son
  gratis con anuncios, en BBC iPlayer, ITVX, Channel 4, U, Tubi o Plex. Las
  demás están en un servicio de suscripción, o para alquilar o comprar. Dónde
  se ve cada una en el Reino Unido se comprobó en JustWatch UK el 14 de
  diciembre de 2026. En los dos idiomas. La pestaña Cine VHS ya lista 99
  películas y el catálogo 616 títulos. No cambió ninguna fila de canales, así
  que la lista sigue con 242 filas y las guías y sus PDF son los mismos de
  antes.
- Se añadieron otros 35 títulos de los años 2000: 18 películas y 17 series. Once
  son gratis con anuncios, en BBC iPlayer, ITVX, Channel 4 o Tubi. Las demás
  están en un servicio de suscripción, o para alquilar o comprar. Dónde se ve
  cada una en el Reino Unido se comprobó en JustWatch UK el 14 de diciembre de
  2026. En los dos idiomas. El catálogo ya tiene 581 títulos. No cambió ninguna
  fila de canales, así que la lista sigue con 242 filas y las guías y sus PDF son
  los mismos de antes.
- Se añadieron 35 títulos de los años 2000: 18 películas y 17 series. Dieciocho
  son gratis con anuncios, en BBC iPlayer, ITVX, Channel 4, 5, U, Tubi o
  YouTube. Las demás están en un servicio de suscripción, o para alquilar o
  comprar. Dónde se ve cada una en el Reino Unido se comprobó en JustWatch UK el
  14 de diciembre de 2026. En los dos idiomas. El catálogo ya tiene 546 títulos.
  No cambió ninguna fila de canales, así que la lista sigue con 242 filas y las
  guías y sus PDF son los mismos de antes.
- Se añadieron 35 títulos de los años 90: 17 películas y 18 series. Nueve son
  gratis con anuncios, en BBC iPlayer, ITVX, Channel 4, 5 o U. Las demás están
  en un servicio de suscripción, o para alquilar o comprar. Dónde se ve cada
  una en el Reino Unido se comprobó en JustWatch UK el 14 de diciembre de 2026.
  En los dos idiomas. El catálogo ya tiene 511 títulos. No cambió ninguna fila
  de canales, así que la lista sigue con 242 filas y las guías y sus PDF son los
  mismos de antes.
- Se añadieron 35 títulos antiguos más: 23 películas y 12 series, todas emitidas
  por primera vez antes de 1990. La pestaña Cine VHS ya lista 74 películas.
  Cuatro de las películas nuevas y once de las series nuevas son gratis con
  anuncios. Las demás están en un servicio de suscripción, o para alquilar o
  comprar. Dónde se ve cada una en el Reino Unido se comprobó en JustWatch UK
  el 14 de diciembre de 2026. En los dos idiomas. El catálogo ya tiene 476
  títulos. No cambió ninguna fila de canales, así que la lista sigue con 242
  filas y las guías y sus PDF son los mismos de antes.
- Se añadió Cold Storage (2026) a la lista de películas. No es gratis en el
  Reino Unido: JustWatch UK no mostraba ninguna opción gratis el 14 de
  diciembre de 2026. Está en NOW (Sky Cinema) con suscripción, y se puede
  alquilar o comprar. Así que no aparece con el filtro «Solo gratis». En los dos
  idiomas. El catálogo ya tiene 441 títulos. No cambió ninguna fila de canales,
  así que la lista sigue con 242 filas y las guías y sus PDF son los mismos de
  antes.
- Se añadieron 35 títulos antiguos: 20 películas y 15 series, todas emitidas por
  primera vez antes de 1990. La pestaña Cine VHS ya lista 51 películas. Ocho de
  las películas nuevas solo se pueden alquilar o comprar; las demás son gratis
  o están en un servicio de suscripción. Dónde se ve cada una en el Reino Unido
  se comprobó en JustWatch UK el 14 de diciembre de 2026. En los dos idiomas. El
  catálogo ya tiene 440 títulos. No cambió ninguna fila de canales, así que la
  lista sigue con 242 filas y las guías y sus PDF son los mismos de antes.
- Se quitaron los botones Animación y Zombis de debajo de las pestañas, porque
  la pestaña Familiar lista el estante Animación y la pestaña Terror lista el
  estante Zombis. El botón Infantil vuelve, para poder elegir el estante
  Infantil dentro de cualquier pestaña. En los dos idiomas, 14 de diciembre de
  2026. No cambió ninguna fila de canales, así que la lista sigue con 242 filas
  y las guías y sus PDF son los mismos de antes.
- También se quitó el botón Infantil de debajo de las pestañas, porque la
  pestaña Infantil hace lo mismo. En los dos idiomas, 14 de diciembre de 2026.
  No cambió ninguna fila de canales, así que la lista sigue con 242 filas y las
  guías y sus PDF son los mismos de antes.
- Se quitaron los botones Terror y Comedia de debajo de las pestañas, porque las
  pestañas nuevas hacen lo mismo, y también el botón «Clásicos (antes de 1990)»,
  porque Cine VHS lo cubre. Los demás botones de género se quedan. En los dos
  idiomas, 14 de diciembre de 2026. No cambió ninguna fila de canales, así que
  la lista sigue con 242 filas y las guías y sus PDF son los mismos de antes.
- Se añadieron cuatro pestañas arriba: Cine VHS, Familiar, Terror y Comedia.
  Cine VHS lista las películas hechas antes de 1990. Familiar lista las
  películas y series para toda la familia, de los estantes Infantil y Animación.
  Terror lista los títulos de terror y zombis, y Comedia lista el estante de
  comedia. En el móvil la fila de pestañas se desliza de lado y la pestaña que
  tocas se pone a la vista, y la descarga CSV lleva el nombre de la pestaña
  abierta. En los dos idiomas, 14 de diciembre de 2026. No cambió ninguna fila
  de canales, así que la lista sigue con 242 filas y las guías y sus PDF son
  los mismos de antes.
- Los números de Freeview de CBBC y CBeebies estaban mal: las dos filas ponían
  «Freeview 201–204». CBBC está en Freeview 201 y CBBC HD en el 203. CBeebies
  está en el 202 y CBeebies HD en el 204. Las filas ya ponen eso, y la tarjeta
  de CBBC / CBeebies también. En los dos idiomas, comprobado el 14 de diciembre
  de 2026 en las páginas de canales de Freeview. La lista sigue con 242 filas y
  las guías con 242 canales: 6 páginas para imprimir en inglés y 6 en español,
  13 en el móvil en inglés y 14 en español.
- Se añadieron tres filas de Freeview, porque la lista cambió el 9 de diciembre
  de 2026. Inside Crime se puso en Freeview 92, donde estaba Blaze +1, y emite
  crimen real como Crimes That Shook Britain; BLAZE sigue en el 64. wedoTV Big
  Stories empezó en Freeview 140, y Love World Television Network en Freeview
  293. Las tres son gratis. En los dos idiomas. Además, algunos nombres de
  canal en español estaban una fila desplazados, así que unas filas mostraban
  el nombre de la fila de arriba; después mostraron el nombre correcto. La
  lista tenía entonces 242 filas y las guías 242 canales: 6 páginas para
  imprimir en inglés y 6 en español, 13 en el móvil en inglés y 14 en español.
- Cinco filas se actualizaron en esta entrega con lo que se pudo comprobar el
  14 de diciembre de 2026. Warhammer TV queda marcada como CAÍDA: warhammertv.com dio un error SSL
  (código 525), así que sus precios de 6,99 £/mes y 61,99 £/año no están
  comprobados y puede que la app tampoco funcione. Crunchyroll ya no pone "desde
  5,99 £/mes": su propia página mostraba 9,99, 13,99 y 17,99 $ al mes desde fuera
  del Reino Unido, y ofrece 7 días de prueba gratis de MEGA FAN. Los precios de
  MysteryX (4,99 £), Hallmark (4,49 £) y Sky Kids (8 £) quedan marcados como no
  comprobados, porque Amazon y Sky no nos los mostraron. La nota de anime de la
  página ya no repite la cifra de 5,99 £. En los dos idiomas. La lista sigue con
  239 filas y las guías con 239 canales: 6 páginas para imprimir en inglés y 6 en
  español, 13 en el móvil en inglés y 14 en español.
- Dos filas se corrigieron en esta entrega. Feed Your VCR vendía su DVD por
  lista de espera y solo enseñaba una cinta firmada de su propia colección, así que
  la fila ya no decía que vendiera una cinta firmada. Classix tenía 25 canales en
  directo propios además de películas a la carta, y funcionaba también en iPhone y
  iPad, así que ya no ponía que no fuera un canal en directo. En los dos idiomas,
  comprobado el 14 de diciembre de 2026.
- Tres recuentos de películas se corrigieron en esta entrega. Archive Watch
  ponía entonces 39.852 títulos, el total de su propia página Browse, en vez
  de 42.848. BnW Movies ponía entonces "unas 506" películas, la cifra de su lista de
  21 páginas, en vez de más de 530; la web sigue anunciando 530+ en su título.
  Retro Drive-In nombraba entonces sus 455 películas, más dibujos antiguos y seriales,
  en vez de "cientos". En los dos idiomas, comprobado el 14 de diciembre de 2026.
  La lista tenía entonces 239 filas y las guías 239 canales: 6 páginas para
  imprimir en inglés y 6 en español, 13 en el móvil en inglés y 14 en español.
- Cuatro filas puestas al día después de abrir otra vez cada web. HibingeTV ya
  listaba 1.096 películas gratis de dominio público y tele antigua, así que los
  recuentos por género salieron de la fila. Public Movie Tube ponía entonces
  "unas 270 películas", que es lo que listan sus páginas, en vez de 273. Classix
  vendía entonces también un plan de por vida de 49,99 $, junto a 4,99 $/mes y
  29,99 $/año; su parte gratis seguía siendo gratis y no pedía tarjeta. OldieFlix
  ofrecía entonces una cuenta gratis y opcional que sincroniza tu lista y lo
  que estás viendo entre aparatos y añade perfiles; todas las películas seguían
  viéndose sin cuenta. En los dos idiomas, comprobado el 14 de diciembre de 2026.
  La lista tenía entonces 239 filas y las guías 239 canales.
- Nueva fila: Feed Your VCR, feedyourvcr.com. Cientos de cintas VHS raras,
  películas malas y vídeos caseros de otras personas, que suben a internet según
  se digitalizan: vídeos de instrucciones malísimos, clips informativos raros y
  una película entera que es una pecera durante una hora. Las cintas y los clips
  son gratis de ver y no hay suscripción. La web también tiene juegos de
  navegador hechos con los vídeos y vende su propio DVD y una cinta firmada. Es
  solo web, así que no tiene número en Freeview ni en Sky. En los dos idiomas,
  comprobado el 14 de diciembre de 2026. La lista tenía entonces 239 filas y las guías 239 canales.
- Nueva fila: Online VCR OS, onlinevcr.ca. Un vídeo VHS falso en el escritorio
  del navegador: cintas VHS en directo por Twitch los martes, viernes y
  domingos, un segundo canal de Twitch llamado HESHFLIX y un archivo de vídeo
  arte con siete clips del Internet Archive y YouTube. Es gratis de ver y no
  tiene suscripción. Es el proyecto de arte de una sola persona, así que tiene
  cintas y clips, no una filmoteca. Es solo web, así que no tiene número en
  Freeview ni en Sky. En los dos idiomas, comprobado el 14 de diciembre de 2026.
  La lista tenía entonces 238 filas y las guías 238 canales: 6 páginas para imprimir
  en inglés y 6 en español, 13 en el móvil en los dos idiomas.
- Tres webs gratis de cine de dominio público entraron en la lista, para
  películas antiguas de todo tipo: jungla y Tarzán, cine familiar, comedia,
  ciencia ficción, romanos de espada y sandalia, acción y suspense. Archive
  Watch, archivewatch.org: 42.848 películas y series del Internet Archive, con
  búsqueda por género, década y orden alfabético, gratis, sin cuenta y sin
  anuncios, en la web y en Apple TV, iPhone, iPad, Mac, Android, Google TV, Fire
  TV y Roku. HibingeTV, hibingetv.com: películas de dominio público y tele
  antigua ordenadas por género, con 437 películas de comedia, 110 de terror, 103
  de aventuras, 82 de suspense, 61 del oeste y 49 para toda la familia, gratis y
  sin pago. Public Movie Tube, publicmovietube.com: 273 películas de dominio
  público por género, desde películas de Tarzán hasta El chico, gratis. Las tres
  son webs o apps, no canales en directo, así que ninguna tiene número en
  Freeview ni en Sky. En los dos idiomas, comprobado el 14 de diciembre de 2026.
  La lista tenía entonces 237 filas y las guías 237 canales: 6 páginas para imprimir
  en inglés y 6 en español, 13 en el móvil en los dos idiomas.
- Nueva fila: RetroFlix, retroflix.org. Un archivo gratis de películas y dibujos
  animados de dominio público con más de 3.000 títulos — cine mudo, dibujos de
  los años 30, documentales antiguos y anime — y los vídeos se ven desde
  Internet Archive. No tiene anuncios, no pide cuenta, no tiene suscripción, es
  solo web y no tiene número en Freeview ni en Sky. En los dos idiomas,
  comprobado el 14 de diciembre de 2026. La lista tenía entonces 234 filas y las
  guías 234 canales: 5 páginas para imprimir en inglés y 6 en español, 13 en el
  móvil en los dos idiomas.
- Cuatro webs gratis de cine retro entraron en la lista en directo: BnW Movies
  (más de 530 películas en blanco y negro de dominio público), OldieFlix (terror
  antiguo, cine negro, dibujos y tele antigua), Retro Drive-In (cientos de
  películas de serie B, cine de culto y dibujos antiguos) y YTB.my (4.697
  películas de dominio público, del cine mudo a los años 60). Las cuatro son
  gratis, sin cuenta y sin suscripción, solo web, y no tienen número en Freeview
  ni en Sky. En los dos idiomas, comprobado el 14 de diciembre de 2026. La lista
  tenía entonces 233 filas y las guías 233 canales: 5 páginas para imprimir en
  inglés y 6 en español, 13 en el móvil en los dos idiomas.
- Nueva fila: Classix, classixapp.com. Una web de cine clásico con más de 1.000
  películas de los años 20 a los 80, además de series clásicas y 25 canales en
  directo. Es gratis y sin anuncios; Classix+ es el plan de pago, unos 4,99 $
  al mes o 29,99 $ al año. La fila abre la web, y el botón de Android abre la
  app Classix en Google Play. En los dos idiomas, comprobado el 14 de diciembre
  de 2026. La lista en directo tiene ahora 229 filas, y las guías tienen 229
  canales: 5 páginas para imprimir en inglés y 6 en español, 13 en el móvil en
  los dos idiomas.
- Sky One ha vuelto. Sky cerró Sky Showcase y Sky Max el 24 de febrero de 2026 y
  devolvió Sky One al mismo número, así que la fila que decía «Sky Showcase (was
  Sky One)» ahora dice Sky One, con la fecha del cambio. Sus números no cambian:
  Sky 106, Sky Glass/Stream 106 y Virgin 109. Sky Atlantic también está ya en
  Virgin: llegó el 1 de abril de 2026 al 111 de Virgin, así que esa fila ya no
  dice que no está en Virgin. Las dos filas en los dos idiomas. Comprobado el 14
  de diciembre de 2026 en el anuncio de Sky y en la guía de canales de Virgin.
  Las cuatro guías están rehechas: 228 canales, 5 páginas para imprimir, 12 en
  el móvil en inglés y 13 en español.
- Travelxp ahora dice que es gratis en Sky, pero la web y la app piden un plan de
  pago. Su página «dónde verlo» dice que sus canales lineales son gratis y que
  el servicio 4K no lo es, y su página de suscripción vende Red HD por 49,99 $
  al año y Red 4K por 59,99 $ al año, sin prueba gratis. En los dos idiomas.
  Comprobado el 14 de diciembre de 2026.
- Las filas de U (U&Dave, U&Drama, U&W, U&Yesterday, U&Eden) ahora dicen que la
  app U pide una cuenta gratuita. Las filas de discovery+ (Quest, Really, TLC,
  Quest Red, DMAX, Food Network) ahora dicen que discovery+ pide un plan de
  pago: su único plan en el Reino Unido cuesta 3,99 £ al mes. Sky Arts ya no
  abre NOW, que pide dinero; abre la página gratis de Freeview y avisa de que no
  hay emisión gratis en la web. Las seis filas (Quest, Really, TLC, Quest Red,
  DMAX, Food Network) abren su página gratis de Freeview. En los dos idiomas.
  Comprobado el 14 de diciembre de 2026.
- GB News ahora dice que su web pide una cuenta gratuita, porque el directo de
  gbnews.com está detrás de un registro. Sky News Arabia ahora abre la página de
  directo del canal árabe, skynewsarabia.com/web/livestream, y no la de Sky News
  en inglés. Los dos cambios en los dos idiomas. Comprobado el 14 de diciembre
  de 2026.
- Se quitó la fila CNN International de la lista en directo, en los dos idiomas.
  La fila decía que CNN International era gratis en cnn.com, pero ahora cnn.com
  lleva a una página de vídeo que pide un operador de televisión, así que lo de
  gratis ya no era cierto. Comprobado el 14 de diciembre de 2026. Las cuatro guías tienen ahora 228 canales, 5 páginas para imprimir, 12 en el móvil en inglés y 13 en español.
- Botones de Google Play arreglados. Trece filas ya no muestran botón, porque la
  búsqueda devolvía otra app o nada útil: Anime-Planet, GINX TV, B4U Movies,
  B4U Music, That's TV, TRT World, Television X, Xpanded TV, Babestation,
  XVideos, Pornhub, XNXX y YouPorn. MUTV y LFCTV abren ahora su propia página
  de la app en vez de una búsqueda: Manchester United TV - MUTV, y ALL RED
  Video, la app que antes se llamaba LFCTV GO. Comprobado en Google Play el
  14 de diciembre de 2026. Las guías y los PDF no llevan enlaces, así que solo
  cambiaron la página y el zip.
- El botón Ver en directo de la fila Pokémon TV abre ahora la dirección
  británica del canal en Pluto TV
  (pluto.tv/uk/live-tv/6683cd71a1d7ad000866ec6a) en lugar de la de EE. UU.
  (6675c7868768aa0008d7f1c7). Pluto TV usa un identificador distinto en cada
  país, y el de EE. UU. llevaba a los visitantes británicos a la copia
  estadounidense de la página. De dónde salen los datos: las listas de
  canales que mantiene el proyecto EPG para Pluto TV (pluto.tv_uk y
  pluto.tv_us), y el mismo logo del canal con los dos identificadores,
  comprobado el 14 de diciembre de 2026. Las guías y los PDF no llevan
  enlaces, así que solo cambiaron la página y el zip.
- Nueva fila en Directo: VHS Vault, la tienda de vídeo retro de BackWhen TV.
  Da películas y series de 1980 a 2005 en estanterías de cintas en 3D que se
  recorren con el mando, en una app para Android TV, Google TV, Fire TV,
  móviles y tabletas. La app se instala con la app gratis Downloader (código
  9638119) o con el archivo de backwhentv.com; en Roku es una instalación
  manual mientras espera entrar en la tienda de Roku. La fila dice que es a
  la carta, no un canal en directo, así que no tiene número en Freeview ni en
  Sky. De dónde salen los datos: las páginas de BackWhen TV, comprobadas el
  14 de diciembre de 2026. Las cuatro guías se rehicieron con la fila:
  229 canales, 5 páginas para imprimir, 12 para el móvil.
- Nueva fila en Directo: Pokémon TV. Da el canal gratuito de Pokémon de
  WildBrain: Pluto TV y Samsung TV Plus, 25 temporadas de la serie original
  de Ash y Pikachu, con horario fijo y anuncios. Dice que la antigua app
  Pokémon TV cerró en marzo de 2024 y que los episodios completos están
  ahora también en el canal oficial Pokémon TV de YouTube, y que no tiene
  número en Freeview ni en Sky. De dónde salen los datos: la página oficial
  de Pokémon en el Reino Unido incluye el canal en directo de Pluto TV y el
  canal de YouTube, y la nota de WildBrain de febrero de 2026 nombra Pluto
  TV y Samsung TV Plus en el Reino Unido. Las cuatro guías se han rehecho
  con la fila: 228 canales, 5 páginas para imprimir y 12 para el móvil.
- Las dos guías en PDF para el móvil llevan la misma nota de Android TV y
  Google TV, bajo la línea de Vizio, y siguen teniendo 12 páginas cada una.
- Las dos guías en PDF para imprimir llevan también la nota de Android TV y
  Google TV, bajo la línea de Vizio, así la hoja impresa dice dónde conseguir
  un navegador. Siguen teniendo 5 páginas.
- Las dos guías web nombran también Android TV y Google TV arriba: esas
  teles tampoco traen navegador, así que la línea manda primero a Google
  Play Store. Los PDF para imprimir no cambian.
- Los pasos «En tu tele» incluyen ahora las teles Android TV y Google TV: no
  traen navegador propio, así que los pasos abren Google Play Store desde la
  fila de apps, instalan un navegador desde ahí y escriben la dirección de la
  web.
- El texto Grande mantiene el ancho de la hoja, así la página ya no salta de
  lado al cambiar el tamaño, y los botones del selector son más grandes para el mando.
- Las dos guías web tienen un selector de tamaño de texto: Normal o texto
  Grande, se elige con un clic, se recuerda y no aparece en el móvil ni al imprimir.
- El texto de las guías en pantallas anchas baja otro paso, como se pidió:
  nombres a 15px, detalles a 14px y hoja de 1300px.
- El texto de las guías en pantallas anchas sube ahora un poco menos: nombres
  a 17px, detalles a 15px y hoja de 1400px, en vez de 17/16px en 1500px.
- Las dos guías web usan texto más grande en pantallas anchas, desde 1200px,
  igual que la web principal: nombres a 17px, detalles a 16px y una hoja más
  ancha, para leer desde el sofá en una tele. El móvil y el PDF no cambian.
- Las dos guías web muestran ahora en la pestaña del navegador el mismo icono
  rojo con el triángulo que la web principal, así que las tres páginas
  coinciden.
- Los pasos de instalación terminan ahora con una nota corta: si ya tienes el
  icono antiguo, quítalo y vuelve a añadir la app, para que salga el rojo. Los
  pasos de la tele llevan la misma nota para el marcador guardado.
- El icono pequeño de la pestaña del navegador es ahora el cuadro rojo con el
  triángulo que muestran los móviles y las teles al instalar la app, en lugar
  de un cuadro oscuro con una marca dorada. A 16 píxeles, el icono anterior
  parecía blanco y negro. La página, el manifiesto y la caché sin conexión
  llevan ahora una versión nueva del icono, así que el aparato coge el de
  color. El icono que ya está en la pantalla de inicio sigue igual hasta que
  quites la app y la vuelvas a poner.
- Las guías imprimibles terminan ahora con el mismo grupo de juegos de mesa, en
  los dos idiomas: las dos webs, los dos PDF de imprenta y los dos PDF para el
  móvil. Las filas van un poco más juntas, así que cada idioma sigue saliendo
  en cinco páginas A4.
- La pestaña de TV en directo tiene una sección nueva, «Juegos de mesa: ver y
  jugar», con tres sitios gratis para ver o jugar: No Rolls Barred y Shut Up
  & Sit Down en YouTube (británicos, sin cuenta) y Board Game Arena, donde una
  cuenta gratis entra en cualquier mesa y solo abrir mesa de los títulos
  premium pide el plan de pago. Comprobado el 13 de diciembre de 2026.
- El catálogo tiene ahora un filtro de un toque, «Protagonizadas por mujeres»,
  junto a «Solo gratis», y otro, «Gratis y protagonizadas por mujeres»,
  para los 18 títulos que cumplen las dos cosas.
- Los pasos de instalación escritos en este archivo coinciden ahora palabra
  por palabra con las dos imágenes de instalación, en los dos idiomas.
- La redacción de estas notas se ha revisado para que suene a español y no a
  una traducción del inglés.
- El código de la web solo cambia en una cosa: Ghosts (BBC, 2019), que está en
  BBC iPlayer y Netflix, deja el catálogo en 270 títulos.
- Diez películas de amor se suman al estante de Romance, comprobadas en cada
  servicio: The Notebook, Before Sunrise, 10 Things I Hate About You, Pretty
  Woman, The Holiday, Past Lives, Rye Lane, Last Christmas, Crazy Rich Asians
  y Roman Holiday. El catálogo llega ahora a 302 títulos.
- Nueve películas para mayores de 18 años se suman a un estante nuevo,
  Picante, comprobadas en cada servicio: Eyes Wide Shut, Showgirls, The
  Handmaiden, Fatal Attraction, Unfaithful, Blue Is the Warmest Colour, Cruel
  Intentions, The Dreamers y The Piano Teacher. El catálogo llega a 311.
- Doce películas más protagonizadas por mujeres, comprobadas en cada
  servicio: Kill Bill: Vol. 1, Erin Brockovich, Million Dollar Baby, The Devil
  Wears Prada, Mean Girls, Bridesmaids, Hidden Figures, Lady Bird, Promising
  Young Woman, Nomadland, The Favourite y CODA. El catálogo llega a 323.
- Diez películas más para mayores de 18 en el estante Picante, comprobadas en
  cada servicio: Crash, Boogie Nights, The Duke of Burgundy, Nymphomaniac
  Vol. I y Vol. II, Benedetta, Titane, Blue Velvet, Mulholland Drive y Damage.
  El catálogo llega a 333 títulos.
- La descarga principal es ahora el archivo único on-the-box.html, que se abre
  sin descomprimir; el zip queda para publicar la web e instalarla.
- Doce series más protagonizadas por mujeres, comprobadas en cada servicio:
  Mare of Easttown, Big Little Lies, Sharp Objects, Unbelievable, Dead to Me,
  Bad Sisters, I May Destroy You, The Diplomat, Orange Is the New Black,
  Gilmore Girls, Call the Midwife y Sex and the City. El catálogo llega a 345
  títulos.
- La insignia 18 aparece también en las películas de terror que la BBFC
  clasifica para mayores de 18: The Substance, The Exorcist, The Thing,
  Midsommar, Scream, Hellraiser, Barbarian, Ready or Not y Evil Dead Rise.
  El resto del estante es para 15 años y no lleva insignia.
- Siete películas de romance más y una serie, comprobadas en cada servicio:
  Sleepless in Seattle, You've Got Mail, Portrait of a Lady on Fire, Moulin
  Rouge!, Silver Linings Playbook, Palm Springs y Brooklyn, además de Buffy
  la cazavampiros completa. El catálogo llega a 356 títulos.
- La insignia 18 aparece también en las 25 series que la BBFC clasifica para
  mayores de 18, desde The Sopranos, Breaking Bad y Peaky Blinders hasta The
  White Lotus, The Boys, Sex and the City y The Inbetweeners. Las series con
  calificación 15 o inferior, como Fleabag y Buffy, no llevan insignia.
- Film4 +1 se suma a la lista de tele en directo: Freeview 47, Sky 314,
  Virgin 430 y Freesat 301, comprobados en la guía de canales de Channel 4;
  no está en Sky Glass ni Sky Stream.
- La ficha de Buffy indica ahora que incluye las siete temporadas, en los dos
  idiomas, para que nadie tenga que adivinar si está la serie completa.
- El estante de Clásicos (todo lo anterior a 1990: 47 títulos, 27 películas y
  20 series) tiene ahora un botón de descarga. Guarda la lista que estás viendo
  en un CSV con título, año, género y dónde verlo, que se abre en Excel o
  Numbers. Los filtros cuentan: con "Solo gratis" se descargan solo los gratis.
- En el móvil, la descarga de Clásicos ocupa todo el ancho: es una
  barra encima de las fichas en lugar de una píldora pequeña con hueco al lado.
  En el ordenador sigue igual.
- El botón de descarga está ahora en todos los estantes, no solo en Clásicos:
  cualquier lista filtrada se puede guardar en CSV (los 356 títulos, Películas,
  Series, Infantil, un género, solo gratis, con mujeres, o una búsqueda). El
  nombre dice qué parte es: on-the-box-peliculas-comedia-gratis.csv.
- El botón de descarga está en la barra, junto al buscador, así que sigue a la
  vista mientras bajas por una lista larga. En el móvil se esconde el texto y
  queda una flecha grande junto al buscador.
- La barra fija ahora esquiva el reloj del móvil y el hueco de la cámara cuando
  la página va como app instalada, así que la flecha de descarga nunca queda
  bajo la barra de estado. En pantallas sin muesca no cambia nada.
- How to Lose a Guy in 10 Days (2003) se suma a Romance, comprobada en
  JustWatch UK: está en Netflix, Prime Video y Paramount+, y la BBFC le da
  12A. Es cosa de dos, así que no cuenta como protagonizada por mujeres.
  El catálogo llega a 356 títulos.
- The Proposal (2009) y 27 Dresses (2008) se suman a Romance, comprobadas en
  JustWatch UK: The Proposal está en Prime Video y Disney+, 27 Dresses en
  Disney+, y la BBFC da 12 a las dos. El catálogo llega a 356 títulos.
- La lista de canales en español vuelve a cuadrar con la inglesa: desde
  Film4 +1 cada fila mostraba los números del canal siguiente. Ahora los 192
  canales coinciden, y la guía imprimible de TV (inglés y español) se ha
  rehecho con esa misma lista.
- La franja que se queda fija arriba en el móvil ahora solo lleva el buscador
  y la flecha de descarga, unos 65px en vez de 160: las pestañas bajan con la
  página en lugar de viajar con la franja. La flecha sigue libre del reloj y
  del notch, y la franja desaparece en la vista de TV en directo, donde no hay
  nada que buscar ni descargar.
- Las pestañas vuelven a viajar en la franja fija, en una sola fila fina que
  se desliza de lado en el móvil, así que Cine o Series quedan a un toque
  desde cualquier punto de la página. Con las pestañas la franja mide 113px en
  un móvil de 320, frente a 65px sin ellas, y baja a 64px en la vista de TV en
  directo, donde desaparece el buscador.
- En el móvil las cinco pestañas pasan a Todo, Películas, Series, Infantil y
  Directo, así que las cinco caben en una pantalla de 320 sin deslizar. En
  pantallas anchas siguen diciendo Todo, Películas, Series, Infantil y TV en
  directo y canales.
- U&DaveJaVu se suma a la lista de TV en directo: U&Dave una hora después y
  gratis. Freeview 74 (no en todas las zonas), Sky 211 (212 en Gales) y
  Virgin 327, comprobados en la lista oficial de Freeview y en las guías de
  canales británicas de noviembre de 2026. No está en Sky Glass/Stream ni en
  Freesat, y no tiene directo en la app U. Las dos guías imprimibles se han
  rehecho con él: 193 canales.
- La zona de instalación ofrece ahora la página entera como descarga zip,
  junto al botón de instalar, con una línea que explica que, una vez
  descomprimida, se abre sin conexión en el móvil, la tablet o el navegador
  de la tele.
- El archivo suelto on-the-box.html tiene ahora su propia copia del
  manifiesto de la app en el zip, así que al abrirlo desde la descarga ya no
  aparece un manifiesto que falta en la consola del navegador.
- El zip incluye ahora también las guías imprimibles de TV en directo: los
  PDF en inglés y español y sus dos versiones web, en una carpeta guides.
- La carpeta guides incluye ahora ediciones para el móvil:
  live-tv-guide-phone.pdf y live-tv-guide-phone-es.pdf, en una columna A4,
  para leerlas en el móvil sin desplazar de lado. Las ediciones de impresión
  no cambian.
- La vista de TV en directo enlaza ahora las seis guías en la propia página:
  los PDF de impresión, los PDF para el móvil y las versiones de navegador,
  en inglés y español. Se sirven desde la web en guides/, además de ir en el zip.
- El pie de página enumera ahora las seis guías en tres líneas cortas
  (impresión, móvil, navegador), cada una en inglés y español. En pantallas
  estrechas los dos enlaces se mantienen juntos, así que ninguna línea
  empieza por el punto separador.
- Los dos enlaces a las guías de navegador terminan ahora en .html, así que
  también funcionan al abrir la página desde una carpeta descomprimida. En la
  web esa dirección redirige a la misma guía, así que allí no cambia nada.
- El zip incluye ahora icon-180.png también en su nivel superior, así que el
  icono de inicio del iPhone se encuentra al abrir la página desde la carpeta.
- Abierta desde la carpeta, el botón "descargar la página en un zip" se
  oculta, porque el zip no puede contenerse a sí mismo. En la web se mantiene.
- Las tres tarjetas de guías de la vista de TV en directo ocupan ahora todo el
  ancho: tres columnas iguales en ordenador o televisor, y en tableta la
  tercera tarjeta usa la fila entera en vez de dejar un hueco a su lado.
- La zona de instalación ahora explica los pasos de cada móvil además de
  mostrar el botón: iPhone e iPad (Compartir, «Añadir a pantalla de
  inicio» y «Añadir»), Android en Chrome (los tres puntos, «Instalar app»
  e «Instalar») y Android en Samsung Internet («Añadir página a» y
  «Pantalla de inicio», que solo abre dentro del navegador). Los pasos
  aparecen en móviles y tabletas, en inglés y en español.
- Cartoon Network tiene ahora su propia tarjeta en la pestaña infantil,
  con dónde encontrarlo: Sky 601-602, Virgin 704-705 y NOW, y sus series
  en HBO Max.
- Cartoonito también tiene su propia tarjeta en la pestaña infantil, con
  Sky 610, Sky Glass/Stream 211, Virgin 706 y NOW.
- El buscador encuentra ahora también canales, no solo películas y
  series: escribe «Cartoon Network» y aparece con sus números y un
  enlace para verlo en directo.
- Boomerang también tiene tarjeta en la pestaña infantil: Sky 603,
  Sky Glass/Stream 210, Virgin 730 y NOW.
- La búsqueda respeta la pestaña en la que estás: en Infantil solo salen
  series y canales infantiles, y en Películas no salen canales.
- Nickelodeon también tiene tarjeta en la pestaña infantil: Sky 604,
  Sky Glass/Stream 205, Virgin 712 y NOW.
- Sky Kids también tiene tarjeta en la pestaña infantil: Sky 609,
  Sky Glass/Stream 203, Virgin 707 y NOW.
- Los canales infantiles gratis (POP, Tiny Pop, Ketchup TV y Ketchup Too)
  tienen ya tarjeta en la pestaña infantil, con su número de Freeview.
- El resto de canales infantiles también: Nick Jr, Nicktoons, Disney Jr,
  BabyTV y CBBC/CBeebies, cada uno con sus números.
- POP UP (Freeview 207) y Cartoon Classics (Freeview 210) también tienen
  tarjeta, ambos gratis y en streaming.
- RTÉjr / Cúla4 tiene tarjeta, con sus números para Irlanda del Norte:
  Sky 621 y 624, Sky Glass/Stream 213 y 214.
- Esa tarjeta son ahora dos: RTÉjr (2011) en Sky 621 y Sky Glass/Stream
  213, y Cúla4 (2023) en Sky 624 y 214.
- La fila de Sony Entertainment TV ahora solo dice Sony TV, el nombre que
  usa la guía de Sky.
- BritBox tiene tarjeta avisando de que ya no existe: desde abril de
  2024 sus series solo están en ITVX Premium.
- Esa tarjeta sigue arriba en la pestaña Telly con cualquier género
  elegido, para que nadie busque una app que cerró. El recuento de
  arriba dice "13 series y 1 servicio de Terror" en vez de contar el
  aviso como una serie.
- La lista de canales y la de música de la pestaña Live TV tienen su
  botón "Descargar esta lista (CSV)", para guardar todos los canales
  como hoja de cálculo, en el idioma que esté en pantalla.
- Las tres filas de Utsav vuelven a ser Star Plus, Star Gold y Star
  Bharat, como las lista la guía de Sky desde el 13 de agosto de 2026;
  la nota dice qué nombre tenía cada una antes.
- Ya están las tres filas de canales que faltaban: Cartoon Classics en
  Freeview 210 (entre los infantiles), Sky 607 y 608 en las filas de
  CBBC y CBeebies, y Freeview 98 en Travelxp.
- La tarjeta de CBBC / CBeebies ya da también los números de Sky, así
  que dice lo mismo que las filas de canales de abajo.
- La lista de canales se ha cotejado con la lista oficial de Freeview del
  18 de noviembre de 2026. Cartoon Classics ya no está en Freeview 210,
  y su fila y su tarjeta lo dicen; POP es el 205 y Tiny Pop el 206, no
  un rango 205-207; Travelxp se queda solo con su número de Sky, porque
  Freeview 98 es wedotv Movies UK; Great! Romance también está en
  Freeview 52, con su nombre navideño hasta enero. Añadidos: POP UP
  (207), wedotv Movies UK (98), Great! Player (62) y Lucky Cat TV (63).
- La tarjeta de Sky Stream da el precio real sin permanencia (18 £, no
  15 £) y Ultimate desde 24 £; HBO Max dice tres planes, no cuatro, y
  da el precio de TNT Sports con 12 meses.
- Las guías imprimibles de TV en directo (HTML y PDF, en inglés y en
  español) se han rehecho con la lista actual: 198 canales y 8 filas de
  música, con los cambios de nombre y las últimas incorporaciones, y
  fechadas el 5 de diciembre de 2026.
- Se han corregido las tarjetas de gratis: la app de 5 incluye 5DRAMA y
  5ACTION, además de los canales de Paramount, y la tarjeta de Freely ya
  dice que también se vende como aparato que se enchufa. Se ha quitado la
  frase sin confirmar sobre CBS News 24/7 de la tarjeta de CBS en Pluto TV.
- Ya está Red One (2024): la película navideña de acción con Dwayne
  Johnson y Chris Evans, en streaming en Prime Video.
- Se han revisado las tarjetas de pago. HBO Max ya tiene cuatro planes
  (faltaba el de 5,99 £ estándar con anuncios), la tarjeta de Shudder
  cambia el precio de la App Store, que no pudimos confirmar, por el
  canal de Prime Video de 4,99 £, y Virgin TV empieza en 31,99 £ con el
  paquete de más de 200 canales; el de Flex TV (28,99 £) va aparte.
- Se han puesto al día tres tarjetas de gratis: U incluye U&Eden y nombra
  los dos canales de pago (U&Gold y U&Alibi); BFI Player dice que es
  sobre todo una suscripción de 6,99 £ al mes, con alquileres y una
  sección de archivo gratis; y la tarjeta de CBS aclara que la cadena
  estadounidense no emite aquí, en vez de decir que CBS no tiene canal.
- Se han revisado y corregido veinticinco fichas de películas y series.
  La mayoría decía Prime Video cuando Prime solo las alquila, así que
  ahora ponen "Solo para alquilar" (Oppenheimer, Whiplash, Nope,
  Showgirls y otras), y The Twilight Zone pone "Solo para comprar".
  Top Gun: Maverick pasa a Paramount+ y NOW Cinema, 28 Days Later a
  BBC iPlayer, Halloween a Shudder, Gomorrah y Chernobyl a NOW, y
  The King's Speech se queda solo con ITVX.
- Las fichas sin suscripción llevan ahora una etiqueta "Solo para
  alquilar" (To rent only en inglés) en el hueco de los canales, en vez
  de la frase al final de la descripción, y The Twilight Zone muestra
  "Solo para comprar". Así esas fichas ya no quedan vacías.
- 28 Days Later ya no está en BBC iPlayer y solo se puede alquilar
  (3,49 £), así que lleva la etiqueta de solo alquiler. Notting Hill ya
  no es gratis en Channel 4; está en NOW (Sky Cinema).
- Nueve películas han salido de BBC iPlayer: Bridget Jones's Diary,
  Longlegs, Shaun the Sheep Movie, Past Lives, Blue Velvet, Zog,
  Last Christmas, Get Out y The Substance. Mantienen sus otros
  servicios, y Past Lives, Blue Velvet, Longlegs y Zog llevan ahora la
  etiqueta de solo alquiler. (Sus ventanas en iPlayer terminan entre
  el 8 de diciembre de 2026 y el 31 de enero de 2027.)
- Hetty Feather sale de BBC iPlayer el 5 de marzo de 2027, cuando
  caducan sus últimos episodios, así que la ficha muestra ahora la
  etiqueta de solo compra (Apple TV y Amazon venden la serie).
  Mortimer & Whitehouse: Gone Fishing, Gavin & Stacey y This Country
  siguen en iPlayer: sus episodios restantes llegan hasta diciembre
  de 2027, diciembre de 2034 y mayo de 2027.
- Tres fichas avisan ahora de lo que sale pronto de BBC iPlayer: las
  temporadas 1–3 y 5 de Gone Fishing el 31 de enero de 2027, las
  temporadas 2–3 de This Country el 27 de enero de 2027, y Gavin &
  Stacey, todas sus temporadas y especiales, el 14 de febrero de 2027.
- BBC iPlayer desaparece de seis fichas cuya emisión acaba antes de
  marzo: Octonauts, Bluey, Fireman Sam, Bob the Builder, Peter Rabbit
  y The Worst Witch. Cada una mantiene sus otros servicios.
- Cinco fichas avisan ahora de cuándo acaban sus episodios en BBC
  iPlayer: Topsy and Tim el 31 de marzo de 2027, Would I Lie to You?
  para el 1 de abril de 2027, y cuatro episodios de Grace's Amazing
  Machines (10 de abril), Swashbuckle (15 de abril) y los especiales
  de Dodger (18 de abril).
- Tres fichas dan ya su fecha de salida de iPlayer: Raa Raa the Noisy
  Lion el 30 de abril de 2027, Yes Minister el 6 de mayo de 2027 y
  Grizzy and the Lemmings para el 2 de junio de 2027. La nota de This
  Country dice ahora que se va del todo el 26 de mayo de 2027.
- La ficha de QI dice ahora que 339 de sus episodios salen de BBC
  iPlayer para el 3 de marzo de 2027, mientras que cuatro siguen
  hasta marzo de 2028.
- Cinco fichas dicen ya qué episodios suyos salen de BBC iPlayer en
  2027: The Traitors pierde su extra The Fireplace el 4 de febrero,
  Silent Witness las temporadas 29, 1 y 5 para el 28 de mayo, los
  episodios de We're All Friends de Something Special el 25 de abril,
  la temporada 1 de The Next Step el 30 de abril y la 1 de Malory
  Towers el 17 de mayo.
- Seis fichas muestran ya la etiqueta de solo compra, porque ninguna
  tiene otro servicio de streaming: Raa Raa the Noisy Lion, This
  Country, Dodger, Silent Witness, The Traitors y Something Special,
  todas a la venta en Apple TV. Topsy and Tim y The Next Step salen
  de la lista: no se venden ni se emiten en ningún otro sitio del
  Reino Unido.
- Las seis fichas de solo compra dan ya una idea del precio en
  Apple TV: 8,99 £ Raa Raa, 7,99 £ los volúmenes de Something
  Special, 9,99 £ Dodger, entre 7,99 y 9,99 £ The Traitors, 9,99 £
  por temporada This Country (The Aftermath 2,49 £) y entre 9,99 y
  15,99 £ Silent Witness.
- Doctor Who muestra ya la etiqueta de solo compra: la serie de 2005
  se vende en descarga en Amazon Video y Sky Store. Old Jack's Boat y
  The Story of Tracy Beaker salen de la lista, porque ninguna se vende
  en digital aquí.
- Otras trece fichas muestran la etiqueta de solo compra, porque se
  venden en el Reino Unido y no tienen otro servicio: Happy Valley,
  Vigil, I May Destroy You, Call the Midwife, The Thick of It, The
  Great British Sewing Bee, The Repair Shop, Interview with the
  Vampire, Postman Pat: Special Delivery Service, Chuggington,
  Horrible Histories, Deadly 60 y Scooby-Doo and Guess Who?.
- Las siete películas de Julia Donaldson — The Gruffalo, Room on the
  Broom, Stick Man, The Highway Rat, Superworm, Tiddler y The Snail
  and the Whale — muestran una nueva etiqueta «Para comprar o
  alquilar». Todas se pueden comprar o alquilar en el Reino Unido,
  así que ninguna de las dos etiquetas anteriores era correcta.
- Strictly Come Dancing muestra la etiqueta de solo compra, porque
  algunas de sus temporadas se venden en Apple TV.
- Antiques Roadshow incluye ahora U junto a BBC iPlayer: 68
  episodios, al parecer de una sola temporada reciente, gratis con
  anuncios.
- In the Night Garden incluye ahora YouTube junto a BBC iPlayer: su
  canal oficial publica episodios completos.
- Bluey, Teletubbies, Octonauts y Bob the Builder incluyen ahora
  YouTube: sus canales oficiales publican episodios completos.
- Siete series infantiles más incluyen ahora YouTube: Fireman Sam,
  Postman Pat, Peter Rabbit, Bing, JoJo & Gran Gran, Dennis & Gnasher
  y Go Jetters.
- Go Jetters ya no incluye YouTube: solo hay recopilaciones, no episodios completos.
- Go Jetters incluye ahora CBeebies en lugar de YouTube: los episodios completos están en la tele.
- Spelunkr se suma a la lista de tele gratis: 39 canales retro hechos con cintas del archivo.
- Texto de la ficha de Spelunkr recortado a dos líneas para que el enlace quede alineado.
- Pluto TV UK enlaza ya directamente a pluto.tv/gb/, no al viejo redireccionamiento /uk/.
- Channelbox entra en la lista gratis: más de 90 canales en Freeview 271 y Freely 561.
- Añadida la videoteca gratis de YouTube: películas de estudio con anuncios, sin suscripción.
- La ficha de Channelbox ya no da cifra: canales gratis en 271 y 561.
- Las fichas de iPlayer, ITVX, Channel 4 y 5 avisan de que hace falta cuenta gratis.
- CBS en Pluto TV enlaza ya con la página británica de Pluto, no la estadounidense.
- Alargado el texto de Channelbox para que su enlace quede alineado.
- La entradilla de la lista gratis nombra ya YouTube y Channelbox.
- Añadida El tercer hombre: de 1949, en blanco y negro, gratis en Plex.
- Añadido Christmas Plus: películas y canales navideños gratis.
- Añadido Late Fee TV: canales retro de dominio público, gratis y sin cuenta.
- Añadido 90sTV: música, dibujos y anuncios de los 90, desde YouTube.
- La intro de la lista gratis ahora nombra 90sTV para clips de los 90.
- Añadido Turnstr+: películas y series gratis de cineastas independientes.
- Descripción de Turnstr+ acortada para igualar la tarjeta a las demás.
- La tarjeta de Plex ya tiene el mismo alto que las de al lado.
- Las tarjetas gratis tienen altura mínima: las cortas ya no encogen.
- Tarjetas gratis: las descripciones ya empiezan a la misma altura.
- Descripciones más largas para BBC iPlayer, Plex, Samsung TV Plus y Rakuten TV.
- Tarjetas de pago alineadas: descripción, etiquetas y enlace a la misma altura.
- Los nombres de canal tienen dos líneas fijas: las ubicaciones alinean.
- Las descargas comparten altura de fila: los enlaces "Cómo funciona" alinean.
- Las filas gratis comparten altura: los enlaces "Abrir" alinean.
- Las filas de la guía de TV comparten altura: la segunda ya no es más alta.
- Nueva sección «En la tele»: pasos en Samsung y LG, y compartir pantalla.
- Modo tele desde 1400px: texto mayor y cabecera compacta.
- Pasos de tele: escribe la dirección desde SmartThings o ThinQ.
- Modo tele ahora desde 1200px: también en televisores de 1280.
- Modo tele: las etiquetas de servicio y género suben a 16px.
- Modo tele: buscador, pestañas y géneros más compactos; se ven las películas.
- Modo tele: géneros y buscador más compactos; se ve más la primera fila.
- Modo tele: cabecera de 286 a 183px; el idioma pasa a la esquina.
- Teles grandes: la página se ensancha desde 2000px y llena la pantalla.
- Modo tele: botón «Volver arriba» al bajar por la página.
- Nueva sección «Sin registrarse»: webs gratis que no piden cuenta.
- «YouTube films» abre ahora la vista «Gratis con anuncios».
- Turnstr+: indica elegir «Continue as Guest» en su acceso.
- HBO Max: TNT Sports es un plan aparte, no un extra de los planes.
- Título oculto en la parrilla: los lectores de pantalla no saltan niveles.
- «CBS en Pluto TV» abre el canal CSI 24 horas de Pluto, no su portada.
- Tarjeta CBS: fuera Matlock, que no está en Pluto TV en UK.
- Tarjeta CBS: añadido JAG, con canal propio gratis en Pluto TV UK.
- YouTube: las series gratis están en EE. UU. y Australia, no solo en EE. UU.
- App 5: añadido 5SELECT; fuera la línea de los canales de Paramount.
- Shudder: el canal de Prime Video cuesta 5,99 £, no 4,99 £.
- Descargas de Channel 4: basta una cuenta gratis, no hace falta Channel 4+.
- Catálogo: fuera BBC iPlayer de Teletubbies y Regular Show.
- Catálogo: Teen Titans Go! no está en BBC iPlayer; Nosferatu ya no está en NOW.
- Nueva sección para adultos: 36 películas con calificación 18, revisadas.
- Nueva sección de madrugada: qué emiten los canales gratis desde las 10.
- Botón 18+ en los filtros para saltar a la sección de adultos.
- Las series 18 pasan también a la sección de adultos.
- Fight Club, Fatal Attraction y Unfaithful son 15 en el Reino Unido, no 18.
- La fila de Toonami ahora enlaza con HBO Max y nombra dónde se ven sus series.
- Nueva línea bajo las fichas nocturnas: ningún canal británico tiene hueco fijo de anime.
- La fila de Adult Swim ahora nombra HBO Max y Disney+ y su botón dice HBO Max.
- Los botones nombran el servicio al que abren cuando no es una emisión en directo.
- ITV1 a ITV4 y los canales de 5 abren ya sus reproductores en directo.
- 5STAR abre ya su propia página en directo y no la general de 5.
- ITV1 abre ya su reproductor en directo sin pasar por la redirección.
- Añadidos los canales para adultos del Reino Unido a la lista en directo, con notas 18+.
- Añadida una línea de aviso 18+ sobre los canales para adultos.
- Television X enlaza ya con su sitio oficial.
- Xpanded TV enlaza ya con su sitio oficial.
- Los tres canales de Aylo enlazan ya con la página del pack de adultos de Aylo.
- Los resultados de búsqueda de canales para adultos llevan ya el aviso 18+.
- Añadido XVideos a las filas para adultos, como web y no como canal.
- Añadido Pornhub a las filas para adultos, como web y no como canal.
- Añadidos XNXX y YouPorn a las filas para adultos, con sus notas de acceso en el Reino Unido.
- Las filas para adultos indican ya que no están en Sky Glass ni Sky Stream.
- La nota de control parental cubre ya los canales para adultos de Freeview y Freely.
- Los avisos 18+ ya no dicen que Freeview y Freely usen un PIN propio.
- La fila de Babestation en Sky ya no habla de un PIN: Sky esconde los canales.
- Adult Channel enlaza ya con el pack de Aylo; su antiguo dominio está en venta.
- Sky 902 emite todo el día y los canales de Freely necesitan antena.
- Añadido Xumo Play a los servicios gratis; en el Reino Unido solo está en Sky Glass y Stream.
- La fila de XXX Girl Girl menciona ya la ventana gratis de 20:00 a 22:10 de los listados.
- Añadido Boared Games TV, un sintonizador gratis de canales retro, a la lista sin cuenta.
- Añadido BackWhen TV, otro reproductor gratis de canales retro, a la lista sin cuenta.
- Boared Games TV y BackWhen TV aparecen ya entre las cuatro primeras fichas sin cuenta.
- Acortados los textos de Boared Games y BackWhen para que las filas no se estiren.
- Servicios gratis: 5SELECT ahora es 5DRAMA y Xumo Play también está en Sky Q.
- Boared Games TV no tiene app para iPhone; en Internet Archive los derechos varían.
- Aclarados los límites sin anuncios de ITVX y Channel 4, y textos de Samsung y YouTube.
- Acortados los textos de CBS en Pluto TV y Xumo Play para igualar las filas.
- En la lista gratis cada fila mide lo de su ficha más alta, no el bloque.
- En móviles estrechos las fichas gratis y sin registro se ajustan al texto.
- En móviles las fichas se ajustan al texto también por encima de 380 px.
- Los estilos de las fichas usan un solo selector; nada cambia de aspecto.
- Los enlaces de las fichas tienen ahora un área táctil de 40 px, en móvil y
  en tablet.
- Los botones largos de las fichas pasan a una segunda línea en vez de
  ensanchar la página.
- En pantallas anchas la guía de canales muestra cuatro fichas por fila, no
  cinco.
- En español y en pantallas anchas la guía de canales muestra tres fichas por
  fila, así caben los dos botones.
- La guía de pantalla ancha empieza ahora a 1300 px en vez de 1400 px.
- Las fichas de la guía en español tienen ahora un ancho mínimo de 380 px.
- Así el paso a tres fichas por fila empieza a 1230 px, no a 1300 px.
- Desde 1780 px la página es más ancha y en español caben cuatro fichas de
  guía, con los botones en una línea.
- En pantallas muy anchas la guía en español se queda en cuatro fichas, así
  que ninguna queda sola en una fila.
- La página ahora muestra la dirección web completa de cada descarga, así
  que cualquiera puede bajar el zip y las guías sin cuenta.
- La página ahora tiene el ancho exacto de la pantalla del móvil, así que el
  interruptor más largo ya no la desplaza de lado en español a 320 px.
- Warhammer TV ya está en la lista de tele en directo, con su precio y la
  nota de que es una app de pago, no un canal con número.
- Las guías para imprimir y para el móvil ya incluyen Warhammer TV en los
  dos idiomas, y dicen que se comprobaron el 9 de diciembre de 2026.
- El botón de Warhammer TV abre ahora warhammertv.com, la web del servicio, en
  vez de la página de venta de Warhammer+.
- Los botones de S4C, Talking Pictures TV y That's TV abren ya páginas que
  funcionan; las direcciones viejas daban 404, o estaban en venta o aparcadas.
- Playlet, la app gratuita de YouTube para Roku, ya está en la lista de TV en
  directo, en los dos idiomas. No tiene número de canal porque es una app, no
  un canal.
- Su botón abre la página de la tienda de Roku, y no lleva botón de Android
  porque no hay versión para Android. Las guías también lo incluyen.
- Los botones de 39 canales pequeños abren ya la app o la web del propio
  canal, no la de otro servicio. Por ejemplo, Islam Channel (antes EWTN),
  SonLife (antes GOD TV), NHK, Euronews, France 24, NDTV, TRT World y Arirang
  (antes Al Jazeera o CNBC), Bloomberg (antes CNBC), TJC, Gemporia,
  HobbyMaker, Must Have Ideas e Ideal World (antes QVC), Racing TV, MUTV y
  LFCTV (antes Premier Sports), Travelxp, GINX y Red Bull TV (antes Blaze), y
  B4U, Zee en ZEE5 y Star Plus, Star Gold, Star Bharat y Colors en JioHotstar
  (antes todos en Blaze).
- RTÉ One, RTÉ2 y RTÉjr abren el RTÉ Player, TG4 abre tg4.ie y Cúla4 abre
  cula4.com. RTÉjr y Cúla4 son ahora dos filas, con un botón cada una.
- Sony TV, Sony Max, Sony SAB, Sony Max 2, Colors Rishtey, Colors Gujarati y
  Colors Cineplex no tienen app propia en el Reino Unido, así que dicen «Solo
  en satélite y cable — sin app» en vez de abrir otro servicio.
- Las seis guías, impresas y para el móvil, listan ya 213 canales, con RTÉjr y
  Cúla4 en líneas separadas.
- El botón de Daystar abre ahora daystar.com/live, su emisión en directo, y no
  una página de ayuda.
- El botón de U&Eden abre ahora la página de canales de UKTV: U ya no tiene
  página de Eden, así que u.co.uk/channel/eden llevaba a la portada de U.
- La fila de U&Eden ya no dice «app U»: el canal no tiene página ni
  programas en U, así que la fila acaba en sus números de canal.
- En español, 12 etiquetas de canal estaban una fila más arriba de lo debido
  (Sky History decía «MysteryX», Shudder decía «Warhammer TV», etc.). Ahora
  cada una está en su canal, y las guías también.
- Los enlaces de Channel 4, ITV, QVC y Paramount+ no cambian: se comprobaron
  desde servidores de otros países, donde los cuatro cargan.
- El botón de Bloomberg abre ahora bloomberg.com/live: la dirección anterior,
  /live/uk, daba 404 en todos los servidores que respondieron.
- El botón de EWTN se queda: ewtn.co.uk tiene una comprobación antirobot que
  frenó a todos los navegadores automáticos que probé, así que no se pudo
  confirmar desde fuera del Reino Unido.
- NDTV y ZEE5 se comprobaron desde servidores de otros países, donde los dos
  cargan, así que ambos botones se quedan.
- Todos los enlaces de apps, servicios y descargas fuera de la lista de TV en
  directo se comprobaron; todos cargan.
- Abrir el archivo HTML guardado en el móvil ya no muestra un botón «Instalar
  app» que allí no puede funcionar: la página dice que abras la dirección web.
- La sección de instalación de los dos README dice ahora al principio que un
  archivo guardado no se puede instalar y que hace falta la dirección web.
- La zona de instalación comprueba ahora si la dirección permite instalar, así
  que una copia abierta por http sin cifrar o como enlace content: dice dónde
  instalar en vez de mostrar un botón que no puede funcionar.
- La sección de instalación de los dos README ahora termina con una lista
  corta para probar la instalación en un móvil real: botón, ventana de
  instalación, cajón de aplicaciones, Ajustes, copia sin conexión, idioma y
  la descarga.
- En una tele o en cualquier pantalla de 1200px o más, el aviso «esta copia
  no se puede instalar» se oculta con el resto de la zona de instalación, así
  que la fila de películas se queda donde estaba.
- Una línea corta bajo la zona de instalación explica ahora cómo verlo en la
  tele: abrir la dirección en el navegador de la tele o enviar la página desde
  Chrome en el móvil.
- La línea de ver en la tele dice ahora «los tres puntos (⋮)» en vez de un
  símbolo suelto, va en tres frases y se alinea a la izquierda en el móvil.
- La línea de ver en la tele ya no deja una palabra suelta al final en 320px:
  ahora dice «Los dos deben usar la misma wifi.».
- La línea de ver en la tele reparte sus líneas, así que la última nunca deja
  una palabra suelta como «wifi.» en el móvil. Ya ocupaba todo el ancho del
  texto, así que no se ha ensanchado.
- Spectrum TV está ya en la página de TV en directo, en la lista de pago: es
  un servicio de cable y streaming de Charter Communications de Estados
  Unidos. La tarjeta dice claramente que solo se vende allí y que no se puede
  ver desde el Reino Unido, y nombra Virgin TV y Sky como lo más parecido.
- La tarjeta de Spectrum TV se ve ya en el móvil sin tocar «Más
  suscripciones»: va con las primeras tarjetas de la lista de pago, y las
  demás tarjetas extra siguen detrás del botón.
- Añadida «Cincuenta sombras de Grey» (2015) a las películas con las luces
  bajas. En el Reino Unido solo se alquila: Amazon Prime Video, Apple TV
  Store, Sky Store y Rakuten TV (JustWatch UK, consultado el 9/12/2026).
- Añadidas las otras dos películas de Cincuenta sombras: «Cincuenta sombras
  más oscuras» (2017) y «Cincuenta sombras liberadas» (2018), para tener la
  trilogía junta. En el Reino Unido solo se alquilan (JustWatch UK, 9/12/2026).
- Las tres tarjetas de Cincuenta sombras dicen ya qué película va primero,
  segunda y última, para que se vea la trilogía y su orden.
- Acortadas esas tres descripciones para que un móvil estrecho muestre todo el
  texto.
- Las películas para mayores de 18 años salen ya en la lista normal de
  Películas además de en la estantería 18+. Las series 18 siguen solo allí.
- Añadidas cuatro películas de zombis: «Train to Busan» (2016), «Guerra
  mundial Z» (2013), «Zombieland» (2009) y «28 semanas después» (2007).
  Disponibilidad en el Reino Unido, JustWatch UK, 9-10/12/2026.
- Añadidas cuatro películas de monstruos: «Godzilla Minus One» (2023),
  «Tiburón» (1975), «Monstruoso» (2008) y «Titanes del Pacífico» (2013).
  Disponibilidad en el Reino Unido, JustWatch UK, 10/12/2026.
- Las series para mayores de 18 años salen ya en la lista normal de Series
  además de en la estantería 18+, igual que las películas 18.
- Se acabaron las fichas repetidas: la estantería 18+ repetía cada película y
  serie 18 que ya está en las listas, así que desaparece. El botón «18+» ahora
  filtra solo títulos 18. La TV en directo muestra cada canal una vez.
- Nuevo botón de género «Zombis» junto a Terror, con las cuatro películas
  de zombis: Train to Busan, Guerra mundial Z, Zombieland y 28 semanas
  después.
- Siete películas más que las apps de la tele tienen gratis ahora: Hell or
  High Water, Gosford Park, Sound of Metal y The Lady in the Van en BBC
  iPlayer; The Holdovers, Men in Black y Pearl en Channel 4. 10/12/2026.
- La nota de control parental cubre ya los canales para adultos: dónde están
  en Sky y Virgin, por qué Sky Glass y Sky Stream no tienen, y cómo ocultarlos
  o bloquearlos en Freeview, Freely y una tele inteligente.
- Corregidas las notas de canales para adultos, que salieron cambiadas en la
  primera publicación: el inglés muestra ya el texto en inglés.
- La lista de canales tiene ya el botón de descarga al principio de la sección
  además de al final, para bajar el CSV de todos los canales de una vez.
- Seis películas más gratis en ITVX ahora mismo: Deadpool, Pequeña Miss
  Sunshine, Educando a Rita, Apolo 13, Enemigo a las puertas y El águila ha
  aterrizado, según las páginas de ITVX del 10/12/2026.
- El CSV de canales ya no incluye las webs para adultos (cuatro filas),
  acorta las celdas más largas y añade una tercera columna con los
  números de Sky y Freeview.
- Los pasos de «En la tele» cubren ya Vizio: SmartCast y VIZIO OS no tienen
  navegador ni lo ofrecen en su tienda, así que la página se envía desde
  Chrome en un ordenador o con Google Home en un móvil Android.
- Las guías de TV en directo llevan también la nota de Vizio: la tele no
  tiene navegador, así que la guía se abre en Chrome y se envía a la tele.
  Eso cubre los dos PDF de imprimir, los dos del móvil y las dos webs.
- El CSV de canales tiene ahora una columna Sky y otra Sky Glass/Stream,
  así que los números del deco y los de Glass y Stream no se mezclan, y
  cada número regional conserva su zona, p. ej. «131, 132 (Escocia)».
- El CSV de canales conserva los números de Freely junto a los de Freeview:
  la última columna es ahora «Freeview / Freely» y dice «671 · Freely 742»,
  así que ningún número de Freely se pierde.
- Cada fila de canal que Freely tiene lleva ya su número de Freely junto al
  de Freeview, p. ej. «Freeview 9 · Freely 11»: 95 filas, según la lista de
  canales de freely.co.uk. Donde Freely solo llega al canal por antena, el
  número dice «solo por antena». El CSV llena con esas filas su columna
  Freeview / Freely, así que 100 filas llevan ya número en los dos idiomas.
- Tres filas de canales se leen mejor: los infantiles dicen «Freeview 205
  (en streaming) · Freely 353 (solo por antena)», la de That's TV solo dice
  «antena» una vez, y las de NHK World Japan y SonLife llevan el número de
  Freely junto al de Freeview en vez de tras la nota.
- Legend ya muestra su número de Freely: el 38.
- La fila de Great! Player ya no dice «solo por antena» y streaming a la vez.
- Siete filas que daban número de Freely pero no de Freeview dan ya los dos:
  BBC One 1, BBC Two 2, ITV1 3, ITV2 6, Channel 4 4 (7 en Gales), E4 13 y
  Film4 14.
- S4C (resto del Reino Unido) pone ya «Freely 63» delante, como las demás.
- Great! Mystery dice ya «Freeview 50 (de 5:00 a 3:00)», así que la hora no
  parece parte del número.
- Tres filas para adultos dan ya a cada número su palabra: Xpanded TV dice
  «Freeview 671 (solo por antena) · Freely 742 (solo por antena)», y no
  «solo por antena» para los dos números. Babestation y SmileTV3 igual.
- Los nombres en español con una nota en inglés la dicen ya en español, p.
  ej. «S4C (resto del Reino Unido)».
- BBC One, BBC Two, ITV1, ITV2, Channel 4, E4 y Film4 acaban ya con
  «— gratis», como las demás filas gratis.
- Babestation en español dice ya «Babestation (Babenation en Sky)», así
  que no queda inglés en el nombre.
- CBBC, CBeebies, BBC News, TBN UK, Daystar, Revelation y bctv acaban ya
  con «— gratis», como las demás filas gratis. BBC News dice «YouTube —
  gratis» en vez de «YouTube (gratis)».
- Todas las filas gratis acaban ya con «— gratis»: 44 filas cambiadas. Las
  notas sobre una zona, un número más o una plataforma que falta van ahora
  antes de la etiqueta, y las seis filas de compras dicen «canal de compras —
  gratis». Las filas que solo son gratis parte del día, o solo en algunas
  plataformas, mantienen esa nota después de la etiqueta, porque un «— gratis»
  a secas sería falso.
- Novedad en la página de tele en directo: una guía de práctica. Un control
  va de las 18:00 a medianoche y ocho canales gratis muestran un programa
  inventado para esa hora; al elegir un canal se ve toda su noche. El
  apartado dice claramente que es un ejemplo, que no se reproduce nada y
  que la programación real de esta noche está en la guía de arriba.
- Las tres filas de música que decían «en abierto en Sky Q» acaban ya con
  «— gratis»: NOW 70s / NOW 80s, NOW 90s & 00s / NOW Rock y Clubland TV.
  Las notas de Samsung TV Plus y de NOW XMAS van antes de la etiqueta.
- La guía de práctica de la página de tele en directo tiene ya doce
  canales gratis en vez de ocho: BBC News, ITV2, More4 y 5USA se suman a
  la lista, cada uno con su noche inventada. La introducción dice ya doce.
- Nueva fila de canal: The CW, junto a las otras cadenas de EE. UU. Dice
  que no se emite en directo en el Reino Unido, que sus series llegan
  después a servicios de streaming británicos y que la app gratuita de CW
  solo funciona en EE. UU.
- Nueva fila de canal: AMC. Dice que el canal cerró en el Reino Unido el
  28 de septiembre de 2023, que la rama británica de AMC gestiona ahora
  True Crime, Legend, Acorn TV y Shudder, y que AMC+ solo funciona en EE. UU.
- Nueva fila de canal: Hallmark Channel (Hallmark TV). No hay canal de
  Hallmark en la tele británica, así que la fila dice que las películas y
  series llegan por el canal adicional Hallmark TV en Prime Video, 4,49 £/mes
  tras 7 días de prueba, y que Hallmark+ solo funciona en EE. UU. Enlaza
  directamente con el canal adicional.
- Peacock ya estaba en la lista, así que se ha actualizado su fila en vez
  de repetirla: ahora dice «Peacock TV», da la fecha exacta del cierre de
  la app británica (9 de enero de 2024) y añade ITVX a Sky, NOW y Hayu
  como sitios donde aparecen sus series.
- Rewind TV y That's TV ya estaban en la lista, así que se han revisado y
  corregido sus números: Rewind TV incluye ya Freesat 164 y dice que no
  está en Virgin, Sky Glass ni Sky Stream. Cinco canales relacionados son
  nuevos: That's TV 2 (Freeview 65, Freely 45), That's Classics (93, 405),
  your TV (71, 46), Blimey! (86 y 144, Gran Mánchester) y TV Warehouse
  (87 y 459, más Sky 673 y el +1). Cada número se comprobó con listas de
  Freeview, Freely, Freesat y Sky.
- Nueva fila: Anime-Planet. No es un canal de televisión: la fila dice que
  es una web y app de anime gratis con anuncios, hecha por fans y con
  episodios con licencia, y que no tiene número en Freeview ni en Sky.
  Enlaza con la página de vídeos del sitio y con la app de Android.

- Se han comprobado los números de canal fila por fila con las listas de
  Freeview, Freesat y Sky, y se han corregido los que estaban mal o
  faltaban. BBC Three ya no dice 24 en Escocia, porque ese número es el de
  BBC Four allí. BBC Four dice ya 24 en Escocia. 5STAR dice ya Sky 129 en
  Escocia. La fila de Sky One es ahora Sky Showcase, porque Sky One pasó a
  llamarse Sky Showcase en 2021; sus números no cambian.

- Nueva fila: BCVHS TV. No es un canal de emisión: bcvhs.tv emite 56 canales
  gratis de tele antigua de EE. UU., grabada de la emisión con sus anuncios
  originales, desde Internet Archive. La fila dice que el horario es el del
  Pacífico de EE. UU. y que no tiene número en Freeview ni en Sky. Enlaza con
  la web; la app de Fire TV se instala aparte, así que la fila no tiene
  enlace a Play Store.

- Nueva fila: Movy (movy.sx). No es un servicio con licencia: emite
  películas, series y anime sin el permiso de los titulares de los derechos,
  y algunas películas siguen en el cine. La fila lo dice primero, dice que
  solo es una web y que no tiene número en Freeview ni en Sky, y avisa de
  que se use bajo la propia responsabilidad. No tiene enlace a Play Store,
  porque no hay app para el móvil. La nota de debajo de las listas la nombra
  ahora como la única excepción a «sin streams pirata».

- Se han rehecho las guías para imprimir con la lista nueva: los PDF a dos
  columnas, los PDF de una columna para el móvil y las dos páginas HTML, en
  inglés y en español. Ya incluyen Movy y llevan fecha de comprobación del
  11 de diciembre de 2026. La web ya no dice que el PDF de imprenta tenga
  cuatro páginas, porque ahora tiene cinco.

- Dos servicios gratis nuevos en la lista sin registro: The Roku Channel y
  LG Channels. Los dos son legales y se pagan con anuncios. The Roku Channel
  ofrece más de 500 canales en directo, películas y originales de Roku en el
  Reino Unido, en reproductores Roku, teles Samsung compatibles y Fire TV.
  LG Channels viene de serie en las teles LG de 2016 en adelante y tiene más
  de 100 canales aquí. Ninguno necesita cuenta y ninguno es un canal de
  emisión, así que no entran en la tabla de canales.

- Nueva fila: Crunchyroll (anime, de pago). Dice dónde se ve (Sky Glass y
  Sky Stream, móviles, tabletas y teles inteligentes) y que cuesta desde
  5,99 £ al mes, sin plan gratis desde el 31 de diciembre de 2025. No tiene
  número en Freeview ni en Sky, porque no es un canal de emisión.
- Reescrita la nota de anime de la sección de madrugada. Cartoon Network no
  tiene bloque de anime en el Reino Unido: Toonami va en Cartoon Network
  solo en EE. UU., y el bloque Adult Swim de E4 terminó en octubre de 2025.
  La nota dice qué puede ver el público británico: Pokémon Horizons en CBBC
  los fines de semana y todas sus series en BBC iPlayer, y diez sagas de One
  Piece en iPlayer.

- Arregladas las guías en español: las filas de música de la guía web y del
  PDF para el móvil llevaban números de canal bajo cada canal de música,
  porque el generador usaba las líneas españolas de la lista de canales para
  la lista de música. Ahora llevan sus propias líneas. La nota final ya no
  se queda sola en una última página casi vacía, así que la guía española
  para el móvil vuelve a tener 12 páginas.

- Nueva fila: Christmas 24 (antes Movies 24), colocada después de Talking
  Pictures TV. Da los números: Sky 312, Sky Glass/Stream 313 y Virgin 419, y
  las versiones +1 en Sky 315, Sky Glass/Stream 314 y Virgin 420. Dice que el
  canal es el nombre de invierno de Movies 24, de octubre a principios de
  enero, y que viene con los paquetes de Sky y Virgin sin coste extra. Los
  números se comprobaron el 12 de diciembre de 2026 en la lista de Sky para
  Sky Glass y Sky Stream, en la guía de satélite de Sky y en la guía de
  canales de Virgin.

- Se han rehecho las guías con la fila nueva, en los dos idiomas, y ahora
  llevan fecha de comprobación del 12 de diciembre de 2026.

- La fila de Hallmark ahora dice dónde encontrar el mismo tipo de película en
  diciembre: Channel 5 emite películas de Navidad del estilo de Hallmark. Las
  películas propias de Hallmark siguen solo en el canal adicional Hallmark TV
  en Prime Video en el Reino Unido.

- Nueva fila en Directo: Scholastic TV (227 canales). Una app gratis, no un
  canal en directo: Clifford, The Magic School Bus, la serie original de
  Goosebumps y más, en Roku, Fire TV, Apple TV y Android, con anuncios.

- La página de la carpeta on-the-box/ del zip lleva ahora también las guías
  dentro, en on-the-box/guides/. Antes sus seis enlaces a las guías apuntaban
  a una carpeta guides que no estaba ahí, así que daban un error de página no
  encontrada. Esa copia es la que este archivo dice que subas a un
  alojamiento estático, así que sus enlaces a las guías ya funcionan solos,
  en los dos idiomas.
