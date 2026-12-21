
const RAYONS = {"legumes":"Fruits & légumes","viande":"Viande, poisson & œufs","cremerie":"Crèmerie & fromage","epicerie":"Épicerie","surgeles":"Surgelés","boulangerie":"Boulangerie"};
const CATALOG = {"poulet-blanc":["blancs de poulet","viande","4","poulet"],"poulet-cuisse":["cuisses de poulet","viande","4","poulet"],"poulet-emince":["poulet émincé","viande","500 g","poulet"],"dinde":["escalopes de dinde","viande","4","dinde"],"boeuf-emince":["bœuf émincé","viande","400 g","bœuf"],"boeuf-hache":["bœuf haché","viande","400 g","bœuf haché"],"porc-cotes":["côtes de porc","viande","4","porc"],"porc-emince":["échine de porc émincée","viande","500 g","porc"],"saucisses":["saucisses de volaille","viande","4","saucisses"],"merguez":["merguez","viande","4","merguez"],"veau":["escalopes de veau","viande","4","veau"],"agneau":["côtelettes d'agneau","viande","8","agneau"],"magret":["magret de canard","viande","2","magret de canard"],"lardons":["lardons","viande","150 g","lardons"],"jambon":["tranches de jambon blanc","viande","4","jambon"],"saumon":["pavés de saumon","viande","4","saumon"],"saumon-fume":["saumon fumé","viande","4 tranches","saumon fumé"],"cabillaud":["filets de cabillaud","viande","4","cabillaud"],"lieu":["filets de lieu noir","viande","4","lieu noir"],"thon":["steaks de thon frais","viande","4","thon"],"crevettes":["crevettes décortiquées","viande","400 g","crevettes"],"moules":["moules","viande","1 kg","moules"],"saint-jacques":["noix de Saint-Jacques","viande","400 g","Saint-Jacques"],"oeufs":["œufs","viande","6","œufs"],"tofu":["tofu ferme","cremerie","400 g","tofu"],"riz":["riz basmati","epicerie","250 g","riz"],"riz-risotto":["riz à risotto","epicerie","300 g","riz à risotto"],"pates":["pâtes (penne ou fusilli)","epicerie","400 g","pâtes"],"pates-completes":["pâtes complètes","epicerie","400 g","pâtes complètes"],"spaghetti":["spaghetti","epicerie","400 g","spaghetti"],"nouilles":["nouilles chinoises","epicerie","250 g","nouilles"],"nouilles-riz":["nouilles de riz","epicerie","250 g","nouilles de riz"],"gnocchi":["gnocchi frais","epicerie","500 g","gnocchi"],"semoule":["semoule","epicerie","300 g","semoule"],"quinoa":["quinoa","epicerie","250 g","quinoa"],"boulgour":["boulgour","epicerie","250 g","boulgour"],"polenta":["polenta","epicerie","250 g","polenta"],"pommes-terre":["pommes de terre","legumes","1 kg","pommes de terre"],"patate-douce":["patates douces","legumes","800 g","patates douces"],"pain":["pain","boulangerie","1 baguette","pain"],"courgette":["courgettes","legumes","3","courgettes"],"aubergine":["aubergines","legumes","2","aubergines"],"poivron":["poivrons","legumes","2","poivrons"],"tomate":["tomates","legumes","4","tomates"],"tomate-cerise":["tomates cerises","legumes","500 g","tomates cerises"],"carotte":["carottes","legumes","3","carottes"],"brocoli":["brocoli","legumes","1","brocoli"],"chou-fleur":["chou-fleur","legumes","1","chou-fleur"],"epinard":["épinards frais","legumes","300 g","épinards"],"haricot-vert":["haricots verts","legumes","400 g","haricots verts"],"champignon":["champignons de Paris","legumes","300 g","champignons"],"oignon":["oignons","legumes","2","oignons"],"ail":["gousses d'ail","legumes","3","ail"],"echalote":["échalotes","legumes","2","échalotes"],"salade":["salade verte","legumes","1","salade"],"concombre":["concombre","legumes","1","concombre"],"fenouil":["fenouil","legumes","2","fenouil"],"asperge":["asperges vertes","legumes","1 botte","asperges"],"petits-pois":["petits pois surgelés","surgeles","300 g","petits pois"],"mais":["maïs en boîte","epicerie","1 boîte","maïs"],"celeri":["branches de céleri","legumes","2","céleri"],"potimarron":["potimarron","legumes","1/2","potimarron"],"poireau":["poireaux","legumes","2","poireaux"],"betterave":["betteraves cuites","epicerie","1 paquet","betteraves"],"avocat":["avocats","legumes","2","avocat"],"germes-soja":["germes de soja","legumes","150 g","germes de soja"],"aneth":["aneth frais","legumes","1 petite botte","aneth"],"persil":["persil plat","legumes","1 petite botte","persil"],"basilic":["basilic frais","legumes","1 petite botte","basilic"],"coriandre":["coriandre fraîche","legumes","1 petite botte","coriandre"],"ciboulette":["ciboulette","legumes","1 botte","ciboulette"],"gingembre":["gingembre frais","legumes","1 morceau","gingembre"],"thym":["thym frais","legumes","1 branche","thym"],"beurre":["beurre","cremerie","30 g","beurre"],"creme":["crème liquide","cremerie","20 cl","crème"],"lait":["lait","cremerie","25 cl","lait"],"mozzarella":["mozzarella","cremerie","2 boules","mozzarella"],"parmesan":["parmesan râpé","cremerie","50 g","parmesan"],"chevre":["fromage de chèvre frais","cremerie","1 bûche","chèvre"],"comte":["comté râpé","cremerie","100 g","comté"],"yaourt":["yaourt nature","cremerie","2","yaourt"],"huile":["huile d'olive","epicerie","",null,true],"sel":["sel","epicerie","",null,true],"poivre":["poivre","epicerie","",null,true],"eau":["eau","epicerie","",null,true],"soja":["sauce soja","epicerie","3 c. à soupe","sauce soja"],"sesame":["huile de sésame","epicerie","1 c. à café","huile de sésame"],"lait-coco":["lait de coco","epicerie","40 cl","lait de coco"],"tomate-concentree":["tomate concentrée","epicerie","1 c. à soupe","tomate concentrée"],"tomates-pellees":["tomates pelées en boîte","epicerie","1 boîte","tomates pelées"],"tomates-concassees":["tomates concassées en boîte","epicerie","1 boîte","tomates concassées"],"curry":["curry en poudre","epicerie","2 c. à soupe","curry"],"curcuma":["curcuma","epicerie","1 c. à café","curcuma"],"cumin":["cumin","epicerie","1 c. à café","cumin"],"paprika":["paprika fumé","epicerie","1 c. à café","paprika"],"piment":["piment doux","epicerie","1 c. à café","piment"],"herbes":["herbes de Provence","epicerie","2 c. à café","herbes de Provence"],"olives":["olives dénoyautées","epicerie","100 g","olives"],"capres":["câpres","epicerie","1 c. à soupe","câpres"],"moutarde":["moutarde","epicerie","2 c. à soupe","moutarde"],"vinaigre":["vinaigre","epicerie","1 c. à soupe","vinaigre"],"miel":["miel","epicerie","1 c. à soupe","miel"],"bouillon":["bouillon de légumes en cube","epicerie","1 cube","bouillon"],"chapelure":["chapelure","epicerie","4 c. à soupe","chapelure"],"cacahuetes":["cacahuètes non salées","epicerie","50 g","cacahuètes"],"sucre":["sucre roux","epicerie","1 c. à soupe","sucre roux"],"gingembre-poudre":["gingembre en poudre","epicerie","1 c. à café","gingembre en poudre"],"muscade":["muscade râpée","epicerie","1 pincée","muscade"],"origan":["origan séché","epicerie","1 c. à café","origan"],"lentilles":["lentilles corail","epicerie","300 g","lentilles corail"],"pois-chiches":["pois chiches en boîte","epicerie","2 boîtes","pois chiches"],"haricots-rouges":["haricots rouges en boîte","epicerie","2 boîtes","haricots rouges"],"thon-boite":["thon en boîte","epicerie","2 boîtes","thon"],"pate-feuilletee":["pâte feuilletée","surgeles","1 rouleau","pâte feuilletée"],"pate-brisee":["pâte brisée","surgeles","1 rouleau","pâte brisée"],"citron":["citron","legumes","2","citron"],"citron-vert":["citrons verts","legumes","2","citrons verts"],"chou":["chou vert","legumes","1/2","chou"],"colombo":["épice colombo","epicerie","2 c. à soupe","colombo"],"farine":["farine","epicerie","4 c. à soupe","farine"],"choucroute":["choucroute","epicerie","500 g","choucroute"],"sarrasin":["sarrasin (kasza)","epicerie","300 g","sarrasin"],"fromage-frire":["fromage à frire (type hermelín)","cremerie","4","fromage à frire"],"mayonnaise":["mayonnaise","epicerie","3 c. à soupe","mayonnaise"],"fromage-blanc":["fromage blanc (tvorog)","cremerie","400 g","fromage blanc"],"noix":["cerneaux de noix","epicerie","80 g","noix"],"cornichons":["cornichons","epicerie","6","cornichons"]};
Object.assign(CATALOG, {"chorizo":["chorizo","viande","150 g","chorizo"],"andouille":["andouille","viande","2","andouille"],"saucisson":["saucisson sec en tranches","viande","8 tranches","saucisson"],"ailes-poulet":["ailes de poulet","viande","8","ailes de poulet"],"feta":["feta","cremerie","200 g","feta"],"halloumi":["halloumi","cremerie","250 g","halloumi"],"camembert":["camembert","cremerie","1","camembert"],"cheddar":["cheddar râpé","cremerie","100 g","cheddar"],"yaourt-grec":["yaourt grec","cremerie","2","yaourt grec"],"tempeh":["tempeh","cremerie","300 g","tempeh"],"seitan":["seitan","cremerie","300 g","seitan"],"tofu-soyeux":["tofu soyeux","cremerie","300 g","tofu soyeux"],"pak-choi":["pak-choï","legumes","2","pak-choï"],"edamame":["edamame (fèves de soja)","surgeles","300 g","edamame"],"shiitake":["shiitake frais","legumes","250 g","shiitake"],"kale":["chou kale","legumes","200 g","kale"],"panais":["panais","legumes","3","panais"],"rutabaga":["rutabaga","legumes","1/2","rutabaga"],"topinambour":["topinambour","legumes","400 g","topinambour"],"nouilles-udon":["nouilles udon","epicerie","400 g","udon"],"soba":["nouilles soba","epicerie","300 g","soba"],"vermicelles-riz":["vermicelles de riz","epicerie","200 g","vermicelles de riz"],"lasagnes":["lasagnes sèches","epicerie","250 g","lasagnes"],"tortillas":["tortillas de maïs","epicerie","8","tortillas"],"frites-surgeles":["frites surgelées","surgeles","500 g","frites surgelées"],"nuggets":["nuggets de poulet","surgeles","400 g","nuggets"],"nems":["nems au porc surgelés","surgeles","8","nems"],"pesto":["pesto","epicerie","3 c. à soupe","pesto"],"tapenade":["tapenade noire","epicerie","3 c. à soupe","tapenade"],"harissa":["harissa","epicerie","1 c. à café","harissa"],"ras-el-hanout":["ras el hanout","epicerie","1 c. à soupe","ras el hanout"],"pate-curry-rouge":["pâte de curry rouge","epicerie","2 c. à soupe","curry rouge"],"epices-tandoori":["épices tandoori","epicerie","2 c. à soupe","tandoori"],"garam-masala":["garam masala","epicerie","1 c. à café","garam masala"],"nuoc-mam":["nuoc-mam","epicerie","2 c. à soupe","nuoc-mam"],"sauce-huitre":["sauce d'huître","epicerie","1 c. à soupe","sauce huître"],"citronnelle":["bâton de citronnelle","legumes","1","citronnelle"],"mirin":["mirin","epicerie","2 c. à soupe","mirin"],"miso":["miso","epicerie","1 c. à soupe","miso"],"wasabi":["wasabi","epicerie","1 c. à café","wasabi"],"nori":["feuilles de nori","epicerie","4","nori"],"pignons":["pignons de pin","epicerie","30 g","pignons"],"salsa":["salsa en bocal","epicerie","1 pot","salsa"],"lentilles-vertes":["lentilles vertes sèches","epicerie","250 g","lentilles vertes"],"pomme":["pommes","legumes","4","pomme"]});

;


"use strict";
/* Données fournies par le script précédent : CATALOG, RAYONS, RECETTES (chaque recette a un rid) */

const UN_JOUR = 86400000;
const RAYON_ORDRE = ["legumes", "viande", "cremerie", "epicerie", "surgeles", "boulangerie"];

let dateSelectionnee = new Date();
let vue = "jour";
let filtreDispo = "";
let selFav = new Set();
let dispo = lireDispo();
let pers = parseInt(localStorage.getItem("pers-v1"), 10) || 4;
let lastApercu = null;
const TAGS = ["chill", "protéiné", "végétarien", "léger", "réconfortant", "express"];
const APP_VERSION = "2.0.0";
const CAT_LABELS = {"airfryer": "🥘 Airfryer (Ninja 4 modes)"};
const AIRFRYER_MODES = {"air-fry":"Air Fry (friture à air)","roast":"Roast (rôtissage)","reheat":"Reheat (réchauffage)","dehydrate":"Dehydrate (déshydratation)"};

/* ---------- quantités selon le nombre de personnes ---------- */
function qteScalee(qte, base){
  if (!qte) return "";
  const ratio = pers / (base || 4);
  if (ratio === 1) return qte;
  const s = String(qte);
  const range = s.match(/^(\d+(?:[.,]\d+)?)\s*(?:à|–|-)\s*(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (range){
    const f = n => { const r = Math.round(parseFloat(n.replace(",", ".")) * ratio); return r < 1 ? 1 : r; };
    return f(range[1]) + " à " + f(range[2]) + (range[3] ? " " + range[3] : "");
  }
  const m = s.match(/^(\d+(?:\s*\/\s*\d+)?(?:[.,]\d+)?)\s*(.*)$/);
  if (!m) return qte;
  let v;
  if (m[1].indexOf("/") >= 0){ const p = m[1].split("/").map(Number); v = p[1] ? p[0] / p[1] : p[0]; }
  else v = parseFloat(m[1].replace(",", "."));
  if (isNaN(v)) return qte;
  const unit = (m[2] || "").trim();
  const nv = v * ratio;
  const fmt = x => String(Math.round(x * 100) / 100).replace(".", ",");
  if (/^kg/i.test(unit)) return fmt(nv) + " kg";
  if (/^g\b/i.test(unit)){
    if (nv >= 1000) return fmt(nv / 1000) + " kg";
    return Math.round(nv) + " g";
  }
  if (/^cl/i.test(unit)){
    if (nv >= 100) return fmt(nv / 100) + " L";
    return Math.round(nv) + " cl";
  }
  if (/^ml/i.test(unit)){
    if (nv >= 1000) return fmt(nv / 1000) + " L";
    return Math.round(nv) + " ml";
  }
  const r = Math.round(nv);
  return (r < 1 ? 1 : r) + (unit ? " " + unit : "");
}
function qteHtml(i, r){ return i.qte ? "<b>" + esc(qteScalee(i.qte, r.pers)) + "</b> " : ""; }
function htmlTags(r){
  return '<div class="badges">' +
    (r.origine ? '<span class="badge">' + esc(r.origine) + "</span>" : "") +
    (r.tags || []).map(t => '<span class="badge tag">' + esc(t) + "</span>").join("") +
  "</div>";
}
function htmlSelectPers(){
  const opts = [2, 3, 4, 5, 6, 8].map(n => '<option value="' + n + '"' + (n === pers ? " selected" : "") + ">" + n + "</option>").join("");
  return '<label class="lbl-pers">Personnes&nbsp;: <select class="selPers">' + opts + "</select></label>";
}
function htmlRandFiltres(){
  const origines = Array.from(new Set(RECETTES.map(r => r.origine))).sort();
  const o = localStorage.getItem("rand-origine") || "";
  const t = localStorage.getItem("rand-tag") || "";
  return '<label class="lbl-pers">Origine&nbsp;: <select class="selRandO">' +
      '<option value="">Toutes</option>' + origines.map(x => '<option value="' + esc(x) + '"' + (x === o ? " selected" : "") + ">" + esc(x) + "</option>").join("") +
    "</select></label>" +
    '<label class="lbl-pers">Thème&nbsp;: <select class="selRandT">' +
      '<option value="">Tous</option>' + TAGS.map(x => '<option value="' + esc(x) + '"' + (x === t ? " selected" : "") + ">" + esc(x) + "</option>").join("") +
    "</select></label>";
}

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- dates & recettes ---------- */
function cleJour(d){ return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / UN_JOUR); }
function ajouterJours(d, n){ const r = new Date(d.getFullYear(), d.getMonth(), d.getDate()); r.setDate(r.getDate() + n); return r; }
function formatDate(d){ return d.toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long", year:"numeric"}); }
function recetteBase(d){ return RECETTES[((cleJour(d) % RECETTES.length) + RECETTES.length) % RECETTES.length]; }

/* ---------- éditions de la recette du jour ---------- */
function lireEdits(){ try { return JSON.parse(localStorage.getItem("edit-v1") || "{}"); } catch(e){ return {}; } }
function cleEdit(d){ return "j" + cleJour(d); }
function getRecette(d){ const o = lireEdits()[cleEdit(d)]; return o ? Object.assign({}, recetteBase(d), o) : recetteBase(d); }
function hasEdit(d){ return !!lireEdits()[cleEdit(d)]; }
function sauverEdit(d, data){
  const e = lireEdits(); e[cleEdit(d)] = data;
  localStorage.setItem("edit-v1", JSON.stringify(e));
}
function supprimerEdit(d){
  const e = lireEdits(); delete e[cleEdit(d)];
  localStorage.setItem("edit-v1", JSON.stringify(e));
}

/* ---------- favoris ---------- */
function cleFav(r){ return "r" + (r.rid != null ? r.rid : "x" + (r.nom || "")); }
function lireFavoris(){ try { return JSON.parse(localStorage.getItem("favoris-v1") || "[]"); } catch(e){ return []; } }
function sauverFavoris(f){ localStorage.setItem("favoris-v1", JSON.stringify(f)); }
function estFavori(r){ const k = cleFav(r); return lireFavoris().some(f => f.cle === k); }
function toggleFavori(r){
  const f = lireFavoris(); const k = cleFav(r); const i = f.findIndex(x => x.cle === k);
  if (i >= 0) f.splice(i, 1);
  else f.push({ cle: k, nom: r.nom, ajouteLe: Date.now(), recette: JSON.parse(JSON.stringify(r)) });
  sauverFavoris(f); majCompteur();
}
function majCompteur(){ const n = lireFavoris().length; $("nbFav").textContent = n ? "(" + n + ")" : ""; }

/* ---------- utilitaires édition ---------- */
function devinerRayon(nom){
  const n = String(nom).toLowerCase();
  if (/poulet|dinde|bœuf|boeuf|porc|veau|agneau|canard|magret|saumon|cabillaud|lieu|thon|crevette|moules|saint-jacques|jambon|lardon|œuf|oeuf|saucisse|merguez|tofu/.test(n)) return "viande";
  if (/lait|crème|creme|beurre|fromage|chèvre|chevre|mozzarella|parmesan|comté|yaourt/.test(n)) return "cremerie";
  if (/pain|baguette/.test(n)) return "boulangerie";
  if (/surgel/.test(n)) return "surgeles";
  if (/courgette|aubergine|poivron|tomate|carotte|brocoli|chou|épinard|epinard|haricot|champignon|oignon|ail|échalote|echalote|salade|concombre|fenouil|asperge|céleri|celeri|potimarron|poireau|avocat|citron|persil|basilic|aneth|coriandre|ciboulette|gingembre|petits pois|germes|patate|betterave/.test(n)) return "legumes";
  return "epicerie";
}
/* ---------- rendu d'une carte recette ---------- */
function htmlAirfryer(r){
  if (!r.airfryer) return "";
  const a = r.airfryer;
  return '<span class="badge airfryer">🥘 Airfryer Ninja · ' + esc(AIRFRYER_MODES[a.mode] || a.mode) +
    (a.temp ? " · " + a.temp + " °C" : "") + (a.duree ? " · " + a.duree + " min" : "") + "</span>";
}
function htmlBadges(r){
  return '<div class="badges">' +
    '<span class="badge">Préparation : ' + r.prep + ' min</span>' +
    '<span class="badge cuisson">Cuisson : ' + r.cuisson + ' min (≤ 30 min)</span>' +
    htmlAirfryer(r) +
    '<span class="badge">Équilibré</span>' +
    '<span class="badge">' + (r.pers || 4) + ' pers.</span></div>';
}
function htmlRecette(r, opts){
  opts = opts || {};
  const fav = estFavori(r);
  return (opts.modale ? '<button class="fermer" data-fermer title="Fermer">✕</button>' : "") +
    "<h2>" + esc(r.nom) + "</h2>" +
    '<div class="sous-titre">' +
      [opts.jour ? formatDate(opts.jour) : "", opts.source ? esc(opts.source) : ""].filter(Boolean).join(" — ") +
    "</div>" +
    htmlBadges(r) +
    htmlTags(r) +
    '<div class="actions">' +
      htmlSelectPers() +
      '<button class="bouton etoile' + (fav ? " actif" : "") + '" data-fav="' + esc(cleFav(r)) + '">' +
        (fav ? "★ Retirer des favoris" : "☆ Ajouter aux favoris") + "</button>" +
      '<a class="bouton" target="_blank" rel="noopener noreferrer" href="https://www.marmiton.org/recettes/recherche.aspx?aqt=' + encodeURIComponent(r.nom.split(",")[0].trim()) + '">🔎 Voir sur Marmiton</a>' +
      (opts.editable ? '<div class="rand-groupe" title="Choisis une origine et un thème, puis tire un plat au hasard">' + htmlRandFiltres() + '<button class="bouton primaire" id="btnRandom">🎲 Plat aléatoire</button></div>' : "") +
      (opts.modale ? '<button class="bouton" data-fermer>Fermer</button>' : "") +
    "</div>" +
    "<h3>Ingrédients</h3><ul class='ingredients'>" +
      r.ingredients.map(i => "<li>" + qteHtml(i, r) + esc(i.nom) + "</li>").join("") +
    "</ul>" +
    "<h3>Préparation</h3><ol class='etapes'>" + r.etapes.map(e => "<li>" + esc(e) + "</li>").join("") + "</ol>" +
    (r.astuce ? '<div class="astuce"><b>Astuce :</b> ' + esc(r.astuce) + "</div>" : "");
}
function tirerAleatoire(d){
  const o = localStorage.getItem("rand-origine") || "";
  const t = localStorage.getItem("rand-tag") || "";
  let pool = RECETTES.filter(r => (!o || r.origine === o) && (!t || (r.tags || []).indexOf(t) >= 0));
  if (!pool.length) pool = RECETTES.slice();
  const cur = getRecette(d);
  let pick;
  do { pick = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && pick.rid === cur.rid);
  sauverEdit(d, JSON.parse(JSON.stringify(pick)));
  rendreTout();
}

function bindCarte(container, r, opts){
  container.querySelectorAll("[data-fav]").forEach(b => b.addEventListener("click", () => {
    toggleFavori(r);
    if (opts && opts.modale) { ouvrirApercu(r, opts.source); }
    else rendreTout();
  }));
  const br = container.querySelector("#btnRandom");
  if (br) br.addEventListener("click", () => tirerAleatoire((opts && opts.jour) || dateSelectionnee));
  container.querySelectorAll(".selRandO").forEach(s => s.addEventListener("change", () => { localStorage.setItem("rand-origine", s.value); }));
  container.querySelectorAll(".selRandT").forEach(s => s.addEventListener("change", () => { localStorage.setItem("rand-tag", s.value); }));
  container.querySelectorAll(".selPers").forEach(s => s.addEventListener("change", () => {
    pers = parseInt(s.value, 10) || 4;
    localStorage.setItem("pers-v1", String(pers));
    if (opts && opts.modale && lastApercu) ouvrirApercu(lastApercu.r, lastApercu.source);
    else rendreTout();
  }));
  container.querySelectorAll("[data-fermer]").forEach(b => b.addEventListener("click", fermerModale));
}

/* ---------- modale ---------- */
function ouvrirModale(html){ $("modaleContenu").innerHTML = html; $("modale").classList.remove("cache"); }
function fermerModale(){ $("modale").classList.add("cache"); }
function ouvrirApercu(r, source){
  lastApercu = { r: r, source: source };
  ouvrirModale(htmlRecette(r, {modale: true, source: source}));
  bindCarte($("modaleContenu"), r, {modale: true, source: source});
}

/* ---------- vue "Aujourd'hui" ---------- */
function rendreBande(){
  const el = $("bandeJours");
  el.innerHTML = "";
  for (let i = -3; i <= 3; i++){
    const d = ajouterJours(dateSelectionnee, i);
    const r = getRecette(d);
    const div = document.createElement("div");
    div.className = "jour" + (i === 0 ? " actif" : "");
    div.innerHTML =
      '<div class="j">' + d.toLocaleDateString("fr-FR", {weekday:"long"}) + '</div>' +
      '<div class="n">' + d.getDate() + '</div>' +
      '<div class="plat" title="' + esc(r.nom) + '">' + esc(r.nom.split(",")[0]) + '</div>' +
      (i === 0 ? '<span class="pastille">aujourd\'hui</span>' : (i === 1 ? '<span class="pastille">demain</span>' : ""));
    div.addEventListener("click", () => { dateSelectionnee = d; rendreTout(); });
    el.appendChild(div);
  }
}

function rendreRecetteJour(){
  const r = getRecette(dateSelectionnee);
  const el = $("recette");
  el.innerHTML = htmlRecette(r, {editable: true, jour: dateSelectionnee}) +
    (hasEdit(dateSelectionnee) ? '<p class="aide">Ce plat du jour a été tiré au hasard — <a href="#" id="lienReset">revenir à la recette du jour</a>.</p>' : "");
  bindCarte(el, r, {jour: dateSelectionnee});
  const lr = $("lienReset");
  if (lr) lr.addEventListener("click", (ev) => { ev.preventDefault(); supprimerEdit(dateSelectionnee); rendreTout(); });
}

/* ---------- liste de courses (demain) ---------- */
function cleCourses(d){ return "courses-" + d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate(); }
function lireCourses(d){ try { return JSON.parse(localStorage.getItem(cleCourses(d)) || "null"); } catch(e){ return null; } }
function sauverCourses(d, v){ localStorage.setItem(cleCourses(d), JSON.stringify(v)); }

function rendreCourses(){
  const demain = ajouterJours(dateSelectionnee, 1);
  const r = getRecette(demain);
  const coche = lireCourses(demain) || r.ingredients.map(() => false);
  while (coche.length < r.ingredients.length) coche.push(false);

  const groupes = {};
  r.ingredients.forEach((ing, i) => { (groupes[ing.rayon] = groupes[ing.rayon] || []).push({ing: ing, i: i}); });

  const cardDemain =
    '<div class="carte">' +
    "<h2>Demain — le plat prévu</h2>" +
    '<div class="sous-titre">' + formatDate(demain) + "</div>" +
    '<p class="plat-demain">' + esc(r.nom) + "</p>" +
    htmlBadges(r) +
    "<h3>Il faudra pour cette recette :</h3>" +
    '<ul class="ingredients">' +
      r.ingredients.map(i => "<li>" + qteHtml(i, r) + esc(i.nom) + "</li>").join("") +
    "</ul>" +
    '<div class="actions"><div class="rand-groupe" title="Choisis une origine et un thème, puis tire un plat au hasard pour demain">' +
      htmlRandFiltres() + '<button class="bouton primaire" id="btnRandomDemain">🎲 Plat aléatoire pour demain</button>' +
    "</div></div>" +
    '<a class="lienDemain" id="voirDemain">Voir la recette complète de demain →</a>' +
    "</div>";

  let html =
    '<div class="carte">' +
    "<h2>Liste de courses pour demain</h2>" +
    '<div class="sous-titre">À prévoir la veille — pour le plat du <b>' + formatDate(demain) + "</b> :<br><i>" + esc(r.nom) + "</i></div>" +
    '<span class="progression" id="prog"></span><div id="rayons">';
  RAYON_ORDRE.forEach(rayon => {
    if (!groupes[rayon]) return;
    html += '<div class="rayon"><h4>' + RAYONS[rayon] + "</h4>";
    groupes[rayon].forEach(g => {
      const id = "c-" + g.i;
      html += '<label class="article' + (coche[g.i] ? " coche" : "") + '" for="' + id + '">' +
        '<input type="checkbox" id="' + id + '"' + (coche[g.i] ? " checked" : "") + ">" +
        "<span>" + qteHtml(g.ing, r) + esc(g.ing.nom) + "</span></label>";
    });
    html += "</div>";
  });
  html += "</div>" +
    '<div class="actions">' +
      '<button class="bouton" id="toutCocher">Tout cocher</button>' +
      '<button class="bouton" id="toutDecocher">Tout décocher</button>' +
      '<button class="bouton primaire" id="imprimer">Imprimer la liste</button>' +
    "</div>" +
    "</div>";
  $("courses").innerHTML = cardDemain + html;

  const majProg = () => {
    const n = coche.filter(Boolean).length;
    $("prog").textContent = n + " / " + coche.length + " articles cochés";
  };
  majProg();
  r.ingredients.forEach((ing, i) => {
    $("c-" + i).addEventListener("change", (ev) => {
      coche[i] = ev.target.checked; sauverCourses(demain, coche);
      ev.target.closest(".article").classList.toggle("coche", coche[i]); majProg();
    });
  });
  $("toutCocher").addEventListener("click", () => {
    coche.fill(true); sauverCourses(demain, coche);
    document.querySelectorAll("#rayons input").forEach(c => { c.checked = true; c.closest(".article").classList.add("coche"); });
    majProg();
  });
  $("toutDecocher").addEventListener("click", () => {
    coche.fill(false); sauverCourses(demain, coche);
    document.querySelectorAll("#rayons input").forEach(c => { c.checked = false; c.closest(".article").classList.remove("coche"); });
    majProg();
  });
  $("imprimer").addEventListener("click", () => window.print());
  $("voirDemain").addEventListener("click", () => { dateSelectionnee = demain; rendreTout(); window.scrollTo({top: 0}); });
  const brd = $("btnRandomDemain");
  if (brd) brd.addEventListener("click", () => tirerAleatoire(demain));
  document.querySelectorAll("#courses .selRandO").forEach(s => s.addEventListener("change", () => { localStorage.setItem("rand-origine", s.value); }));
  document.querySelectorAll("#courses .selRandT").forEach(s => s.addEventListener("change", () => { localStorage.setItem("rand-tag", s.value); }));
}

/* ---------- vue "Favoris" ---------- */
function rendreFavoris(){
  const f = lireFavoris();
  const el = $("listeFavoris");
  if (!f.length){
    el.innerHTML = '<p class="vide">Aucune recette en favori pour le moment — ajoute-en avec ☆ sur n\'importe quelle recette.</p>';
    return;
  }
  el.innerHTML = f.map((x, i) =>
    '<div class="fav-item">' +
      '<input type="checkbox" class="sel-fav" data-i="' + i + '"' + (selFav.has(i) ? " checked" : "") + ">" +
      '<div class="fav-corps" data-voir="' + i + '"><b>' + esc(x.nom) + '</b>' +
      '<span class="fav-date">ajoutée le ' + new Date(x.ajouteLe).toLocaleDateString("fr-FR") +
      " — cuisson " + x.recette.cuisson + " min</span></div>" +
    "</div>").join("");
  el.querySelectorAll(".sel-fav").forEach(c => c.addEventListener("change", (ev) => {
    const i = parseInt(ev.target.dataset.i, 10);
    ev.target.checked ? selFav.add(i) : selFav.delete(i);
  }));
  el.querySelectorAll("[data-voir]").forEach(dv => dv.addEventListener("click", () => {
    const x = lireFavoris()[parseInt(dv.dataset.voir, 10)];
    if (x) ouvrirApercu(x.recette, "favori");
  }));
}
$("selTout").addEventListener("click", () => {
  lireFavoris().forEach((x, i) => selFav.add(i));
  document.querySelectorAll(".sel-fav").forEach(c => { c.checked = true; });
});
$("selRien").addEventListener("click", () => {
  selFav.clear();
  document.querySelectorAll(".sel-fav").forEach(c => { c.checked = false; });
});
$("supprSel").addEventListener("click", () => {
  if (!selFav.size) return;
  if (!confirm("Supprimer " + selFav.size + " recette(s) des favoris ?")) return;
  const f = lireFavoris().filter((x, i) => !selFav.has(i));
  sauverFavoris(f); selFav.clear(); majCompteur(); rendreFavoris();
});

/* ---------- vue "Recherche par ingrédients" ---------- */
function lireDispo(){ try { return new Set(JSON.parse(localStorage.getItem("dispo-v1") || "[]")); } catch(e){ return new Set(); } }
function sauverDispo(){ localStorage.setItem("dispo-v1", JSON.stringify(Array.from(dispo))); }

function construireDispo(){
  const map = {};
  RECETTES.forEach(r => r.ingredients.forEach(i => {
    if (i.base) return;
    if (!map[i.id]) map[i.id] = {
      id: i.id,
      nom: (CATALOG[i.id] ? CATALOG[i.id][0] : i.nom),
      rayon: i.rayon || devinerRayon(i.nom)
    };
  }));
  return Object.values(map).sort((a, b) =>
    RAYON_ORDRE.indexOf(a.rayon) - RAYON_ORDRE.indexOf(b.rayon) || a.nom.localeCompare(b.nom));
}

function rendreDispo(){
  const filtre = filtreDispo.toLowerCase();
  const items = construireDispo().filter(i => !filtre || i.nom.toLowerCase().includes(filtre));
  const parRayon = {};
  items.forEach(i => { (parRayon[i.rayon] = parRayon[i.rayon] || []).push(i); });
  let html = "";
  RAYON_ORDRE.forEach(rayon => {
    if (!parRayon[rayon]) return;
    html += '<details class="groupe-rayon" open><summary>' + RAYONS[rayon] + " (" + parRayon[rayon].length + ")</summary><div class='corps'>";
    parRayon[rayon].forEach(i => {
      html += '<label class="article' + (dispo.has(i.id) ? " coche" : "") + '">' +
        '<input type="checkbox" data-id="' + esc(i.id) + '"' + (dispo.has(i.id) ? " checked" : "") + ">" +
        "<span>" + esc(i.nom) + "</span></label>";
    });
    html += "</div></details>";
  });
  $("dispo").innerHTML = html || '<p class="vide">Aucun ingrédient ne correspond au filtre.</p>';
  $("dispo").querySelectorAll("input[data-id]").forEach(c => c.addEventListener("change", (ev) => {
    const id = ev.target.dataset.id;
    ev.target.checked ? dispo.add(id) : dispo.delete(id);
    sauverDispo();
    ev.target.closest(".article").classList.toggle("coche", ev.target.checked);
    rendreResultats();
  }));
}

function rendreResultats(){
  let res = RECETTES.map(r => ({ r: r, manquants: r.ingredients.filter(i => !i.base && !dispo.has(i.id)) }))
    .sort((a, b) => a.manquants.length - b.manquants.length || a.r.ingredients.length - b.r.ingredients.length);
  const stricte = $("stricte") && $("stricte").checked;
  if (stricte) res = res.filter(x => x.manquants.length === 0);
  const parfaites = res.filter(x => x.manquants.length === 0).length;
  $("nbResultats").textContent = dispo.size + " ingrédient(s) dispo — " + parfaites + " recette(s) réalisable(s) sans rien manquer";
  const top = res.slice(0, 60);
  $("resultats").innerHTML = top.map(x => {
    const m = x.manquants;
    return '<div class="resultat">' +
      '<h3><a data-apercu="' + x.r.rid + '">' + esc(x.r.nom) + "</a></h3>" +
      htmlBadges(x.r) +
      (m.length === 0
        ? '<span class="manque ok">✔ tout est disponible</span>'
        : '<span class="manque ko">il manque ' + m.length + " ingrédient" + (m.length > 1 ? "s" : "") + "</span>" +
          '<div class="etiquettes">' + m.slice(0, 8).map(i => esc(CATALOG[i.id] ? CATALOG[i.id][0] : i.nom)).join(", ") + (m.length > 8 ? "…" : "") + "</div>") +
      '<div class="actions">' +
        '<button class="bouton" data-apercu="' + x.r.rid + '">Voir la recette</button>' +
        '<button class="bouton etoile' + (estFavori(x.r) ? " actif" : "") + '" data-favr="' + x.r.rid + '">' +
          (estFavori(x.r) ? "★" : "☆") + "</button>" +
      "</div></div>";
  }).join("");
  $("resultats").querySelectorAll("[data-apercu]").forEach(b => b.addEventListener("click", () => {
    const r = RECETTES[parseInt(b.dataset.apercu, 10)];
    if (r) ouvrirApercu(r, "recherche");
  }));
  $("resultats").querySelectorAll("[data-favr]").forEach(b => b.addEventListener("click", (ev) => {
    const r = RECETTES[parseInt(b.dataset.favr, 10)];
    if (r){ toggleFavori(r); ev.target.classList.toggle("actif", estFavori(r));
      ev.target.textContent = estFavori(r) ? "★" : "☆"; }
  }));
}

/* ---------- export / import des données ---------- */
function exporterDonnees(){
  const data = {
    app: "recette-du-jour", version: 1, appVersion: APP_VERSION, exporteLe: new Date().toISOString(),
    favoris: lireFavoris(),
    edits: lireEdits(),
    courses: {},
    dispo: Array.from(dispo)
  };
  for (let i = 0; i < localStorage.length; i++){
    const k = localStorage.key(i);
    if (k && k.indexOf("courses-") === 0) data.courses[k] = localStorage.getItem(k);
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "recette-du-jour-donnees.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}
function importerDonnees(file){
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || data.app !== "recette-du-jour") throw new Error("fichier non reconnu (app ≠ recette-du-jour)");
      if (!confirm("Importer ces données ? Les favoris importés seront ajoutés aux tiens, les autres données remplacées.")) return;
      if (Array.isArray(data.favoris)){
        const f = lireFavoris();
        const cles = new Set(f.map(x => x.cle));
        data.favoris.forEach(x => { if (x && x.cle && !cles.has(x.cle)) f.push(x); });
        sauverFavoris(f);
      }
      if (data.edits && typeof data.edits === "object"){
        localStorage.setItem("edit-v1", JSON.stringify(Object.assign({}, lireEdits(), data.edits)));
      }
      if (data.courses && typeof data.courses === "object"){
        Object.keys(data.courses).forEach(k => localStorage.setItem(k, JSON.stringify(data.courses[k])));
      }
      if (Array.isArray(data.dispo)){ data.dispo.forEach(id => dispo.add(id)); sauverDispo(); }
      selFav.clear(); majCompteur(); rendreTout();
      alert("Données importées ✔");
    } catch(e){ alert("Import impossible : " + e.message); }
  };
  reader.readAsText(file);
}

/* ---------- vue "Catalogue" (filtres origine / thème) ---------- */
function rendreCatalogue(){
  const fo = $("filtreOrigine"), ft = $("filtreTag"), fc = $("filtreCat");
  if (!fo.dataset.rempli){
    const origines = Array.from(new Set(RECETTES.map(r => r.origine))).sort();
    const cats = Array.from(new Set(RECETTES.map(r => r.categorie).filter(Boolean))).sort();
    fo.innerHTML = '<option value="">Toutes origines</option>' + origines.map(o => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("");
    ft.innerHTML = '<option value="">Tous les thèmes</option>' + TAGS.map(t => '<option value="' + esc(t) + '">' + esc(t) + "</option>").join("");
    fc.innerHTML = '<option value="">Toutes catégories</option>' + cats.map(c => '<option value="' + esc(c) + '">' + esc(CAT_LABELS[c] || c) + "</option>").join("");
    fo.dataset.rempli = "1";
    fo.addEventListener("change", rendreCatalogue);
    ft.addEventListener("change", rendreCatalogue);
    fc.addEventListener("change", rendreCatalogue);
  }
  const o = fo.value, tg = ft.value, c = fc.value;
  const liste = RECETTES.filter(r => (!o || r.origine === o) && (!tg || (r.tags || []).indexOf(tg) >= 0) && (!c || r.categorie === c));
  $("nbCatalogue").textContent = liste.length + " recette(s) sur " + RECETTES.length;
  $("listeCatalogue").innerHTML = liste.map(r =>
    '<div class="resultat">' +
      '<h3><a data-apercu="' + r.rid + '">' + esc(r.nom) + "</a></h3>" +
      '<div class="badges">' +
        '<span class="badge">' + esc(r.origine || "") + "</span>" +
        (r.tags || []).map(t => '<span class="badge tag">' + esc(t) + "</span>").join("") +
        '<span class="badge cuisson">Cuisson : ' + r.cuisson + " min</span>" +
        '<span class="badge">Prépa : ' + r.prep + " min</span>" +
        htmlAirfryer(r) +
      "</div>" +
      '<div class="actions">' +
        '<button class="bouton" data-apercu="' + r.rid + '">Voir la recette</button>' +
        '<button class="bouton etoile' + (estFavori(r) ? " actif" : "") + '" data-favr="' + r.rid + '">' + (estFavori(r) ? "★" : "☆") + "</button>" +
      "</div></div>"
  ).join("");
  $("listeCatalogue").querySelectorAll("[data-apercu]").forEach(b => b.addEventListener("click", () => {
    const r = RECETTES[parseInt(b.dataset.apercu, 10)];
    if (r) ouvrirApercu(r, "catalogue");
  }));
  $("listeCatalogue").querySelectorAll("[data-favr]").forEach(b => b.addEventListener("click", (ev) => {
    const r = RECETTES[parseInt(b.dataset.favr, 10)];
    if (r){ toggleFavori(r); ev.target.classList.toggle("actif", estFavori(r)); ev.target.textContent = estFavori(r) ? "★" : "☆"; }
  }));
}

/* ---------- vue "Semaine" ---------- */
function lireSemaine(){ try { return JSON.parse(localStorage.getItem("semaine-v1") || "{}"); } catch(e){ return {}; } }
function sauverSemaine(s){ localStorage.setItem("semaine-v1", JSON.stringify(s)); }
function cleSemaine(d){ return "s" + cleJour(d); }
function getRecetteSemaine(d){
  const o = lireSemaine()[cleSemaine(d)];
  if (o != null && RECETTES[o]) return RECETTES[o];
  return getRecette(d);
}
function semaineJours(){
  const t = new Date();
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const out = [];
  for (let k = 0; k < 7; k++) out.push(ajouterJours(today, k));
  return out;
}
function optionsRecettes(curRid){
  const groupes = {};
  RECETTES.forEach(r => { const o = r.origine || "Autre"; (groupes[o] = groupes[o] || []).push(r); });
  let html = "";
  Object.keys(groupes).sort().forEach(o => {
    html += '<optgroup label="' + esc(o) + '">';
    groupes[o].forEach(r => { html += '<option value="' + r.rid + '"' + (r.rid === curRid ? " selected" : "") + ">" + esc(r.nom) + "</option>"; });
    html += "</optgroup>";
  });
  return html;
}
function tirerAleatoireSemaine(d){
  const o = localStorage.getItem("rand-origine") || "";
  const t = localStorage.getItem("rand-tag") || "";
  let pool = RECETTES.filter(r => (!o || r.origine === o) && (!t || (r.tags || []).indexOf(t) >= 0));
  if (!pool.length) pool = RECETTES.slice();
  const cur = getRecetteSemaine(d);
  let pick;
  do { pick = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && pick.rid === cur.rid);
  const s = lireSemaine(); s[cleSemaine(d)] = pick.rid; sauverSemaine(s);
}
function rendreSemaine(){
  const jours = semaineJours();
  const el = $("listeSemaine");
  el.innerHTML = jours.map((d, k) => {
    const r = getRecetteSemaine(d);
    return '<div class="carte jour-semaine">' +
      '<div class="js-head"><div>' +
        '<div class="j">' + d.toLocaleDateString("fr-FR", {weekday:"long"}) + " " + d.getDate() + "</div>" +
        '<div class="js-nom">' + esc(r.nom) + "</div></div>" +
        '<div class="actions">' +
          '<button class="bouton" data-voir="' + k + '">👁 Voir</button>' +
          '<button class="bouton" data-rand="' + k + '">🎲 Aléatoire</button>' +
          '<a class="bouton" target="_blank" rel="noopener noreferrer" href="https://www.marmiton.org/recettes/recherche.aspx?aqt=' + encodeURIComponent(r.nom.split(",")[0].trim()) + '">🔎 Marmiton</a>' +
        "</div></div>" +
      '<label class="lbl-recette">Choisir une recette dans le catalogue&nbsp;:' +
        '<select class="selRecette" data-k="' + k + '">' + optionsRecettes(r.rid) + "</select></label>" +
      '<div class="badges">' +
        (r.origine ? '<span class="badge">' + esc(r.origine) + "</span>" : "") +
        (r.tags || []).map(t => '<span class="badge tag">' + esc(t) + "</span>").join("") +
        '<span class="badge cuisson">Cuisson : ' + r.cuisson + " min</span>" +
        htmlAirfryer(r) +
      "</div></div>";
  }).join("");
  el.querySelectorAll("[data-voir]").forEach(b => b.addEventListener("click", () => {
    const r = getRecetteSemaine(jours[parseInt(b.dataset.voir, 10)]);
    if (r) ouvrirApercu(r, "semaine");
  }));
  el.querySelectorAll("[data-rand]").forEach(b => b.addEventListener("click", () => {
    tirerAleatoireSemaine(jours[parseInt(b.dataset.rand, 10)]);
    rendreSemaine();
  }));
  el.querySelectorAll(".selRecette").forEach(sel => sel.addEventListener("change", () => {
    const d = jours[parseInt(sel.dataset.k, 10)];
    const s = lireSemaine(); s[cleSemaine(d)] = parseInt(sel.value, 10); sauverSemaine(s);
    rendreSemaine();
  }));
  rendreCoursesSemaine();
}
function ingredientsSemaine(){
  const map = {};
  semaineJours().forEach(d => {
    const r = getRecetteSemaine(d);
    r.ingredients.forEach(i => {
      if (!map[i.id]) map[i.id] = { id: i.id, nom: (CATALOG[i.id] ? CATALOG[i.id][0] : i.nom), rayon: i.rayon || devinerRayon(i.nom), base: !!i.base, lignes: [] };
      map[i.id].lignes.push({ qte: qteScalee(i.qte, r.pers), recette: r.nom.split(",")[0] });
    });
  });
  return Object.values(map);
}
function rendreCoursesSemaine(){
  const ings = ingredientsSemaine();
  const nonBase = ings.filter(i => !i.base);
  $("nbIngSemaine").textContent = nonBase.length + " ingrédients — " + pers + " pers.";
  let html = "";
  RAYON_ORDRE.forEach(rayon => {
    const items = nonBase.filter(i => (i.rayon || "epicerie") === rayon).sort((a, b) => a.nom.localeCompare(b.nom));
    if (!items.length) return;
    html += '<details class="groupe-rayon" open><summary>' + (RAYONS[rayon] || rayon) + " (" + items.length + ")</summary><div class='corps'>";
    items.forEach(i => {
      html += '<div class="article"><span>' + i.lignes.map(l => (l.qte ? "<b>" + esc(l.qte) + "</b> " : "") + esc(i.nom) + " <i>(" + esc(l.recette) + ")</i>").join(" ; ") + "</span></div>";
    });
    html += "</div></details>";
  });
  $("coursesSemaine").innerHTML = html || '<p class="vide">Aucune recette planifiée.</p>';
}
function exporterSemaine(){
  const ings = ingredientsSemaine();
  const nonBase = ings.filter(i => !i.base);
  const base = ings.filter(i => i.base);
  const lignes = [];
  lignes.push("APP CUSINE — Liste de courses de la semaine du " + formatDate(semaineJours()[0]) + " (" + pers + " personnes)");
  lignes.push("");
  RAYON_ORDRE.forEach(rayon => {
    const items = nonBase.filter(i => (i.rayon || "epicerie") === rayon).sort((a, b) => a.nom.localeCompare(b.nom));
    if (!items.length) return;
    lignes.push("== " + (RAYONS[rayon] || rayon).toUpperCase() + " ==");
    items.forEach(i => lignes.push("- " + i.lignes.map(l => (l.qte ? l.qte + " " : "") + i.nom + " (" + l.recette + ")").join(" ; ")));
    lignes.push("");
  });
  if (base.length){
    lignes.push("== BASIQUES (supposés disponibles) ==");
    base.forEach(i => lignes.push("- " + i.nom));
  }
  const txt = lignes.join("\n");
  const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "courses-semaine.txt";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- navigation ---------- */
document.querySelectorAll(".onglet").forEach(b => b.addEventListener("click", () => { vue = b.dataset.vue; if (vue === "jour") dateSelectionnee = new Date(); rendreTout(); }));
$("avant").addEventListener("click", () => { dateSelectionnee = ajouterJours(dateSelectionnee, -1); rendreTout(); });
$("apres").addEventListener("click", () => { dateSelectionnee = ajouterJours(dateSelectionnee, 1); rendreTout(); });
$("filtreIng").addEventListener("input", (ev) => { filtreDispo = ev.target.value; rendreDispo(); });
$("dispoTout").addEventListener("click", () => {
  construireDispo().forEach(i => dispo.add(i.id));
  sauverDispo(); rendreDispo(); rendreResultats();
});
$("dispoRien").addEventListener("click", () => {
  dispo.clear(); sauverDispo(); rendreDispo(); rendreResultats();
});
$("stricte").addEventListener("change", () => rendreResultats());
$("btnExport").addEventListener("click", exporterDonnees);
$("fileImport").addEventListener("change", (ev) => {
  if (ev.target.files && ev.target.files[0]) importerDonnees(ev.target.files[0]);
  ev.target.value = "";
});
$("modale").addEventListener("click", (ev) => { if (ev.target === $("modale")) fermerModale(); });
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") fermerModale(); });

/* init onglet Semaine */
$("persSemaine").innerHTML = htmlSelectPers();
$("persSemaine").querySelectorAll(".selPers").forEach(s => s.addEventListener("change", () => {
  pers = parseInt(s.value, 10) || 4;
  localStorage.setItem("pers-v1", String(pers));
  rendreSemaine();
}));
$("randSemaine").innerHTML = htmlRandFiltres();
$("randSemaine").querySelectorAll(".selRandO").forEach(s => s.addEventListener("change", () => { localStorage.setItem("rand-origine", s.value); }));
$("randSemaine").querySelectorAll(".selRandT").forEach(s => s.addEventListener("change", () => { localStorage.setItem("rand-tag", s.value); }));
$("btnRandomSemaine").addEventListener("click", () => { semaineJours().forEach(d => tirerAleatoireSemaine(d)); rendreSemaine(); });
$("btnResetSemaine").addEventListener("click", () => { localStorage.removeItem("semaine-v1"); rendreSemaine(); });
$("btnExportSemaine").addEventListener("click", exporterSemaine);

function rendreTout(){
  const elV = $("appVersion");
  if (elV) elV.textContent = "AppCusine v" + APP_VERSION + " — " + RECETTES.length + " recettes";
  const elP = $("piedVersion");
  if (elP) elP.textContent = "AppCusine v" + APP_VERSION;
  $("dateDuJour").textContent = "Aujourd'hui, " + formatDate(new Date()) + " — " + formatDate(dateSelectionnee);
  document.querySelectorAll(".onglet").forEach(b => b.classList.toggle("actif", b.dataset.vue === vue));
  $("vue-jour").classList.toggle("cache", vue !== "jour");
  $("vue-favoris").classList.toggle("cache", vue !== "favoris");
  $("vue-catalogue").classList.toggle("cache", vue !== "catalogue");
  $("vue-recherche").classList.toggle("cache", vue !== "recherche");
  $("vue-semaine").classList.toggle("cache", vue !== "semaine");
  if (vue === "jour"){ rendreBande(); rendreRecetteJour(); rendreCourses(); }
  if (vue === "favoris") rendreFavoris();
  if (vue === "catalogue") rendreCatalogue();
  if (vue === "recherche"){ rendreDispo(); rendreResultats(); }
  if (vue === "semaine") rendreSemaine();
}

if (typeof RECETTES !== "undefined" && RECETTES && RECETTES.length){ majCompteur(); rendreTout(); }

