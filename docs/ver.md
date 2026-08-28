El parallax actual está técnicamente conectado al scroll, pero visualmente es demasiado poco evidente y además estás
moviendo la imagen en una dirección que no produce una sensación clara de profundidad.
La HeroWave está funcionando como una banda de color pegada debajo del Hero, no como una prolongación orgánica del
fondo.

En tu captura, esto:

Hero
────────────────────────────────────

        espacio vacío

~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  ← banda teal

es justamente lo que queremos evitar.

Yo lo haría así:

              HERO
┌───────────────────────────────────┐
│                                   │
│  contenido          imagen        │
│                                   │
│                                   │
│                         ╭─────────│
│                  ╭──────╯         │
│────────────╮─────╯                │
│            ╰───────────────────────┤
│             siguiente sección      │
└───────────────────────────────────┘

Es decir: la wave debe ser el borde del siguiente fondo, no una franja independiente.

Además, hay una corrección importante en tu código actual: HeroWave está importado correctamente, pero el archivo que mostraste define HeroWave y ya no SectionWave. Eso está bien si el archivo realmente es HeroWave.tsx.

1. Primero arreglemos el parallax

Tu código actualmente hace:

const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 70],
);

Eso significa:

inicio:
imagen y = 0

scroll:
imagen y = +70

Pero el frame completo del Hero está desplazándose hacia arriba mientras haces scroll. La imagen intenta bajar dentro del frame, y el resultado puede ser bastante difícil de percibir.

Para un efecto más claro, haría que la fotografía se desplace hacia arriba dentro del frame, mientras el frame continúa bajando por el documento:

const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -90],
);

Y aumentaría ligeramente el zoom:

const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1.06, 1.06] : [1.08, 1.18],
);

Ahora el efecto será mucho más perceptible:

FRAME
┌─────────────────────┐
│     ┌───────────┐   │
│     │   IMAGE   │   │
│     │     ↓     │   │
│     │           │   │
│     └───────────┘   │
└─────────────────────┘

          ↓ scroll

┌─────────────────────┐
│   IMAGE             │
│      ↑              │
│                     │
│                     │
└─────────────────────┘
2. Pero hay otro problema

Tu scrollYProgress depende de:

offset: ['start start', 'end start']

Esto hace que el efecto se ejecute mientras el Hero atraviesa toda la pantalla.

Está bien, pero para una landing como la tuya yo prefiero:

const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end 30%'],
});

Así el parallax termina antes.

Esto hace que el usuario vea el efecto durante el momento más importante del Hero, en vez de repartirlo por demasiado recorrido.

3. Versión corregida del bloque parallax

Reemplaza tus Motion Values por:

const heroRef = useRef<HTMLElement>(null);

const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end 30%'],
});

const blobY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 120],
);

const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -90],
);

const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1.06, 1.06] : [1.08, 1.18],
);

const activityY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -45],
);

Ahora tienes:

                    PARALLAX

blob             ↓↓↓↓↓↓↓↓↓ 120px

image             ↑↑↑↑↑↑↑  -90px

activity card      ↑↑↑↑    -45px

content                  0px

Eso sí crea capas con diferentes velocidades.

4. El frame de la imagen

Yo también cambiaría ligeramente tu frame.

Actualmente:

<div className="
    relative
    aspect-[5/4]
    overflow-hidden
    rounded-[2rem]
    bg-card
    shadow-[var(--shadow-lift)]
">

Lo dejaría:

<div
    className="
        relative
        aspect-[5/4]
        overflow-hidden
        rounded-[2rem]
        bg-card
        shadow-[var(--shadow-lift)]
        will-change-transform
    "
>

Y la imagen:

<motion.img
    src="/img/hero-parent-child.jpg"
    alt={t('hero:heroImageAlt')}
    width={1280}
    height={1024}
    style={{
        y: imageY,
        scale: imageScale,
    }}
    className="
        absolute
        inset-0
        h-full
        w-full
        object-cover
        will-change-transform
"
/>

Esto es importante:

el frame NO se mueve.

Solo:

FRAME → estático
IMAGE → parallax
5. Ahora arreglemos realmente la Wave

Aquí está el problema principal de tu HeroWave.

Tienes:

<path
    d="
        M0,45
        C120,78 240,18 390,40
        C540,62 650,82 800,45
        C950,8 1070,25 1200,48
        L1200,100
        L0,100
        Z
    "
    fill="var(--chipaal-teal-soft)"
/>

Eso necesariamente crea una superficie teal debajo de la curva.

Por eso visualmente obtienes:

───────────────
~~~~~~~~~~~~~~~  ← color
~~~~~~~~~~~~~~~

En tu caso yo haría que la wave sea el comienzo de la siguiente sección.

HeroWave.tsx

Déjalo así:

interface HeroWaveProps {
    className?: string;
}

export function HeroWave({
    className = '',
}: HeroWaveProps) {
    return (
        <div
            className={`
                pointer-events-none
                absolute
                bottom-0
                left-0
                z-0
                h-24
                w-full
                overflow-hidden
                sm:h-28
                ${className}
            `}
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 1440 160"
                preserveAspectRatio="none"
                className="absolute bottom-0 h-full w-full"
            >
                <path
                    d="
                        M0,105
                        C180,145 330,65 520,92
                        C710,120 810,150 1000,105
                        C1160,70 1300,75 1440,105
                        L1440,160
                        L0,160
                        Z
                    "
                    fill="var(--chipaal-teal-soft)"
                />
            </svg>
        </div>
    );
}

Pero hay una cosa muy importante.

Tu Hero debe tener suficiente espacio para que esa wave esté realmente en el borde inferior.

Y sobre todo:

<section
    ref={heroRef}
    id="hero"
    className="
        relative
        overflow-hidden
        bg-background
    "
>

está bien.

6. Pero para que realmente se integre...

Aquí está la decisión de diseño que yo tomaría.

Si Hero termina con:

#F8FAFC

y la siguiente sección es:

#FFFFFF

no usaría:

Hero
    ↓
teal wave
    ↓
white section

porque genera exactamente el efecto que estás viendo:

gris claro
──────────────

teal
~~~~~~~~~~~~~~

blanco
──────────────

La wave debería representar el fondo de la siguiente sección.

Por ejemplo:

Hero
background: #F8FAFC

          ╭───────────────
──────╮───╯
      ╰───────────────
      teal-soft section

Entonces:

Hero
<section
    ref={heroRef}
    id="hero"
    className="
        relative
        overflow-hidden
        bg-background
    "
>
ValueProps

Haz que la sección siguiente tenga:

<section
    id="propuesta"
    className="relative bg-[var(--chipaal-teal-soft)]"
>

De esa manera la wave y la sección tienen exactamente el mismo color.

Visualmente desaparecerá la línea de separación:

          HERO
────────────────────────────
       ╭────────────╮
───────╯            ╰──────
       VALUE PROPS
       teal-soft

Eso es lo que yo llamaría una transición integrada.

7. Y quitaría el espacio enorme que aparece en tu captura

En tu screenshot tienes aproximadamente:

Hero content
      ↓

      muchísimo espacio vacío

      ↓

Wave

Eso hace que el Hero parezca accidentalmente demasiado alto.

La wave está al final del flujo porque tienes:

<div className="section-pad ...">

y luego:

<HeroWave />

La wave está después del grid, por lo que forma parte del layout normal.

Yo haría que la wave sea absolute y el Hero tenga padding inferior controlado.

Por ejemplo:

<section
    ref={heroRef}
    id="hero"
    className="
        relative
        overflow-hidden
        bg-background
        pb-24
        sm:pb-28
    "
>

y:

<HeroWave />

absoluta al fondo.

8. Estructura final

Tu Hero quedaría conceptualmente:

<section HERO>
│
├── background blob
│       └── parallax 120px
│
├── content
│   ├── badge
│   ├── title
│   ├── description
│   └── CTA
│
├── image frame
│   └── image
│       └── parallax -90px
│
├── activity card
│       └── parallax -45px
│
└── HeroWave
        └── teal-soft
             ↓
        ValueProps
        teal-soft

Y la sensación será:

          SCROLL ↓

background          ↓↓↓↓↓

image               ↑↑↑↑↑

floating card        ↑↑↑

text                  ───

                 ╭───────────╮
───────────────╯             ╰──────
               VALUE PROPS
Un último punto

En la captura que me muestras no puedo juzgar si el parallax "se ve" porque la captura es estática; lo que sí puedo decir es que los valores anteriores son suficientemente grandes para que, al desplazarte, el movimiento sea claramente perceptible. Si después de poner imageY: [0, -90] y imageScale: [1.08, 1.18] sigues sin ver ningún movimiento, entonces ya no estaríamos ante un problema de sensibilidad del efecto: habría que revisar cómo está funcionando useScroll/scrollYProgress en tu árbol de componentes.

Y en tu código hay una última corrección que haría ya: no uses HeroWave como parte del flujo normal debajo del grid. Hazla absoluta al bottom del Hero. Esa es la pieza que hará que deje de parecer una banda añadida y pase a sentirse como una continuación natural del fondo.