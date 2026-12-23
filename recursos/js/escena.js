const verd = '#315C45';
const crema = '#F7F5ED';
const verdSuau = '#A8C5A0';
const text = '#26332B';
const escena = document.querySelector('#escena');
const cursor = document.querySelector('#cursor');
const camera = document.querySelector('#camera');
let racio = 0;
let seleccionat = 4;
let girada = false;

// Els textos es dibuixen en textures canvas per conservar els accents.
function dibuix(id, fons, amplada, alcada, pintar) {
    const canvas = document.querySelector('#' + id);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvas.width / amplada, 0, 0, canvas.height / alcada, 0, 0);
    ctx.clearRect(0, 0, amplada, alcada);
    if (fons) {
        ctx.fillStyle = fons;
        ctx.fillRect(0, 0, amplada, alcada);
    }
    pintar(ctx);
    // Actualitza la textura quan canvia la selecció o la ració.
    document.querySelectorAll('a-plane').forEach(function (pla) {
        const mesh = pla.getObject3D('mesh');
        if (mesh && mesh.material && mesh.material.map && mesh.material.map.image === canvas) {
            mesh.material.map.needsUpdate = true;
        }
    });
}

function escriu(ctx, frase, x, y, mida, color, negreta, alineacio) {
    ctx.font = (negreta ? 'bold ' : '') + mida + 'px Arial, sans-serif';
    ctx.fillStyle = color;
    ctx.textAlign = alineacio || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frase, x, y);
}

function boto(id, frase, actiu, w, h) {
    dibuix(id, actiu ? verd : '#E5EBE1', w, h, function (ctx) {
        escriu(ctx, frase, w / 2, h / 2, 27, actiu ? '#FFFFFF' : verd, true);
    });
}

function actualitza() {
    boto('text-girar', girada ? 'Veure frontal' : 'Girar caixa', true, 370, 76);
    boto('text-100', '100 g', racio === 0, 220, 60);
    boto('text-30', 'Ració 30 g', racio === 1, 220, 60);
    dades.forEach(function (n, i) {
        dibuix('text-' + i, i === seleccionat ? verdSuau : crema, 456, 50, function (ctx) {
            escriu(ctx, n.nom, 12, 25, 23, text, i === seleccionat, 'left');
            escriu(ctx, n.valor[racio], 444, 25, 23, verd, true, 'right');
        });
    });
    const n = dades[seleccionat];
    dibuix('text-detall', null, 416, 160, function (ctx) {
        escriu(ctx, n.nom, 208, 22, 28, verd, true);
        escriu(ctx, n.valor[racio], 208, 77, 54, verd, true);
        escriu(ctx, n.detall[racio], 208, 131, 25, text, false);
    });
    dibuix('text-peu', null, 416, 124, function (ctx) {
        escriu(ctx, n.peu[0], 208, 23, 18, verd, true);
        escriu(ctx, n.peu[1], 208, 60, 19, text, false);
        escriu(ctx, n.extra ? n.extra[racio] + ' · Equivalència aproximada' : 'Equivalència aproximada del nutrient.', 208, 98, 17, text, false);
    });
    representa(n);
}

const configuracio = {
    pa: { max: 3, escala: 0.78, pas: 0.65, rot: '0 0 0' },
    formatge: { max: 4, escala: 1.15, pas: 0.50, rot: '90 -25 0' },
    sucre: { max: 4, pas: 0.47 }
};

function representa(n) {
    const total = n.quantitat[racio] / n.unitat;
    const tipus = n.tipus;
    const mesura = Boolean(n.capacitat);
    const grupActiu = mesura ? 'mesura' : tipus;
    ['alvocat', 'pa', 'pera', 'formatge', 'sucre', 'sal', 'mesura'].forEach(function (grup) {
        document.querySelector('#grup-' + grup).setAttribute('visible', grup === grupActiu);
    });
    ['oli', 'llet'].forEach(function (k) {
        document.querySelector('#referencia-' + k).setAttribute('visible', k === tipus);
    });

    if (tipus === 'sal') {
        // Total és la fracció d'una culleradeta de 5 g. El volum varia amb el cub de l'escala.
        const escala = Math.pow(total, 1 / 3);
        document.querySelector('#porcio-sal').setAttribute('scale', { x: escala, y: escala, z: escala });
        return;
    }

    if (tipus === 'alvocat' || tipus === 'pera') {
        const meitats = Math.round(total * 2);
        const sencera = document.querySelector('#' + tipus + '-0');
        const mitja = document.querySelector(tipus === 'pera' ? '#pera-1' : '#alvocat-mig');
        sencera.setAttribute('visible', meitats >= 2);
        mitja.setAttribute('visible', meitats % 2 === 1);

    
    if (tipus === 'alvocat') {
            document.querySelector('#alvocat-1').setAttribute('visible', meitats >= 4);
        } else {
            const separacio = meitats === 3 ? 0.46 : 0;
            sencera.setAttribute('position', { x: -separacio, y: 0, z: 0 });
            mitja.setAttribute('position', { x: separacio, y: 0, z: 0 });
        }
        return;
    }

    if (mesura) {
        // Massa equivalent / capacitat de referència. Secció constant: V = A * h.
        const altura = 0.8 * total / n.capacitat;
        const contingut = document.querySelector('#contingut-mesura');
        contingut.setAttribute('height', altura);
        contingut.setAttribute('position', { x: 0, y: 0.06 + altura / 2, z: 0 });
        contingut.setAttribute('color', n.color);

        // Graduacions en grams, alineades amb les cinc marques del recipient.
        dibuix('text-escala', null, 70, 200, function (ctx) {
            for (let i = 0; i <= 4; i++) {
                const valor = n.capacitat * (4 - i) / 4;
                const etiqueta = valor.toLocaleString('ca-ES') + ' g';
                escriu(ctx, etiqueta, 5, 20 + i * 40, 19, verd, true, 'left');
            }
        });
        return;
    }

    if (tipus === 'pa') {
        const c = configuracio.pa;
        const visibles = Math.min(c.max, Math.max(0, Math.round(total)));
        for (let i = 0; i < c.max; i++) {
            const objecte = document.querySelector('#pa-' + i);
            objecte.setAttribute('visible', i < visibles);
            if (i >= visibles) continue;
            const x = (i - (visibles - 1) / 2) * c.pas;
            objecte.setAttribute('scale', { x: c.escala, y: c.escala, z: c.escala });
            objecte.setAttribute('rotation', c.rot);
            objecte.setAttribute('position', { x: x, y: 0, z: 0 });
        }
        return;
    }

    if (tipus === 'formatge') {
        const c = configuracio.formatge;
        const arrodonit = Math.round(total * 2) / 2;
        const visibles = Math.ceil(arrodonit);

        for (let i = 0; i < c.max; i++) {
            const objecte = document.querySelector('#formatge-' + i);
            const f = Math.max(0, Math.min(1, arrodonit - i));
            objecte.setAttribute('visible', f > 0);
            if (!f) continue;

            // Repartim la fracció entre els dos eixos de la cara i mantenim el gruix.
            const escalaCara = c.escala * Math.sqrt(f);
            const x = (i - (visibles - 1) / 2) * c.pas;
            objecte.setAttribute('scale', { x: escalaCara, y: c.escala, z: escalaCara });
            objecte.setAttribute('rotation', c.rot);
            objecte.setAttribute('position', { x: x, y: 0.132 * escalaCara, z: 0 });
        }
        return;
    }

    if (tipus === 'sucre') {
        const c = configuracio.sucre;
        const visibles = Math.ceil(total);

        for (let i = 0; i < c.max; i++) {
            const objecte = document.querySelector('#sucre-' + i);
            const f = Math.max(0, Math.min(1, total - i));

            objecte.setAttribute('visible', f > 0);
            if (!f) continue;

            const x = (i - (visibles - 1) / 2) * c.pas;

            objecte.setAttribute('scale', { x: f, y: 1, z: 1 });
            objecte.setAttribute('position', { x: x, y: 0.195, z: 0 });
        }
    }
}

function enquadrar() {
    // Manté les tres zones dins del camp visual, fins i tot a l'iframe.
    const aspecte = window.innerWidth / Math.max(window.innerHeight, 1);
    const migAngle = Math.atan(Math.max(2.45 / 5.15, 4.10 / (5.0 * aspecte)));
    camera.setAttribute('camera', 'fov', Math.min(155, migAngle * 360 / Math.PI));
}

// En pantalles tàctils, A-Frame 0.6.1 només gira horitzontalment.
const dispositiuTactil = AFRAME.utils.device.isMobile() ||
    (navigator.maxTouchPoints > 0 && window.matchMedia('(pointer: coarse)').matches) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function configuraCursor() {
    const immersiu = escena.is('vr-mode');
    cursor.setAttribute('cursor', 'rayOrigin', 'entity');
    cursor.setAttribute('cursor', 'fuse', immersiu);
    cursor.setAttribute('cursor', 'fuseTimeout', 1200);
    // El control tàctil propi només s'utilitza en mode no immersiu.
    camera.setAttribute('look-controls', 'enabled', !dispositiuTactil || immersiu);
}

// Projecta un raig des del punt de la pantalla que s'ha tocat.
function seleccionaTactil(x, y, canvas) {
    const rect = canvas.getBoundingClientRect();
    if (!escena.camera || !rect.width || !rect.height) return;
    const punt = new AFRAME.THREE.Vector2(
        (x - rect.left) / rect.width * 2 - 1,
        -(y - rect.top) / rect.height * 2 + 1
    );
    const raig = new AFRAME.THREE.Raycaster();
    escena.object3D.updateMatrixWorld(true);
    escena.camera.updateMatrixWorld(true);
    raig.setFromCamera(punt, escena.camera);
    let mesProper = null;
    document.querySelectorAll('.interactiu').forEach(function (element) {
        const malla = element.getObject3D('mesh');
        if (!malla || !malla.visible || !element.object3D.visible) return;
        const impactes = raig.intersectObject(malla, true);
        if (impactes.length && (!mesProper || impactes[0].distance < mesProper.distancia)) {
            mesProper = { element: element, distancia: impactes[0].distance, impacte: impactes[0] };
        }
    });
    if (mesProper) {
        mesProper.element.emit('click', { cursorEl: cursor, intersection: mesProper.impacte }, false);
    }
}

function configuraTactil() {
    if (!dispositiuTactil) return;
    const canvas = escena.canvas;
    if (!canvas) {
        escena.addEventListener('render-target-loaded', configuraTactil, { once: true });
        return;
    }
    canvas.style.touchAction = 'none';
    let gest = null;
    const opcions = { passive: false };

    canvas.addEventListener('touchstart', function (e) {
        if (escena.is('vr-mode')) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.touches.length !== 1) { gest = null; return; }
        const t = e.touches[0];
        const r = camera.getAttribute('rotation');
        gest = {
            id: t.identifier, x: t.clientX, y: t.clientY,
            pitch: r.x, yaw: r.y, mogut: false
        };
    }, opcions);

    canvas.addEventListener('touchmove', function (e) {
        if (escena.is('vr-mode')) return;
        e.preventDefault();
        e.stopPropagation();
        if (!gest || e.touches.length !== 1) { gest = null; return; }
        const t = e.touches[0];
        if (t.identifier !== gest.id) { gest = null; return; }
        const dx = t.clientX - gest.x;
        const dy = t.clientY - gest.y;
        if (Math.hypot(dx, dy) > 8) gest.mogut = true;
        if (!gest.mogut) return;
        // Rotació en els dos eixos, amb límit vertical per evitar capgirar la vista.
        camera.setAttribute('rotation', {
            x: Math.max(-85, Math.min(85, gest.pitch - dy * 0.20)),
            y: gest.yaw - dx * 0.20,
            z: 0
        });
    }, opcions);

    canvas.addEventListener('touchend', function (e) {
        if (escena.is('vr-mode')) { gest = null; return; }
        e.preventDefault();
        e.stopPropagation();
        if (gest && !gest.mogut && e.touches.length === 0) {
            const t = e.changedTouches[0];
            if (t && t.identifier === gest.id && Math.hypot(t.clientX - gest.x, t.clientY - gest.y) <= 8) {
                seleccionaTactil(t.clientX, t.clientY, canvas);
            }
        }
        gest = null;
    }, opcions);

    canvas.addEventListener('touchcancel', function () { gest = null; });
}

function inicia() {
    dibuix('text-titol', null, 1360, 130, function (ctx) {
        escriu(ctx, 'Explora l’etiqueta nutricional', 680, 42, 54, verd, true);
        escriu(ctx, 'Selecciona un nutrient · Les equivalències no són ingredients', 680, 100, 30, text, false);
    });
    dibuix('text-cap', '#FFFFFF', 456, 54, function (ctx) {
        escriu(ctx, 'Informació nutricional', 228, 27, 35, verd, true);
    });
    dades.forEach(function (n, i) {
        document.querySelector('#nutrient-' + i).addEventListener('click', function () {
            seleccionat = i;
            actualitza();
        });
    });
    document.querySelector('#boto-100').addEventListener('click', function () { racio = 0; actualitza(); });
    document.querySelector('#boto-30').addEventListener('click', function () { racio = 1; actualitza(); });
    document.querySelector('#boto-girar').addEventListener('click', function () {
        girada = !girada;
        document.querySelector('#caixa-cereals').setAttribute('rotation', girada ? '0 180 0' : '0 -15 0');
        actualitza();
    });
    actualitza();
    enquadrar();
    configuraCursor();
    configuraTactil();
    window.addEventListener('resize', enquadrar);
    escena.addEventListener('enter-vr', configuraCursor);
    escena.addEventListener('exit-vr', configuraCursor);
}

if (escena.hasLoaded) { inicia(); }
else { escena.addEventListener('loaded', inicia); }
