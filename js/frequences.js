// Ce que l'application dit des fréquences : ce qui a été mesuré, ce qui vient de la tradition, et les précautions.
window.Frequences = (() => {
const B = Ambiance.BUTS, DIT = {
  som: 'Trois battements par seconde, le rythme lent du sommeil profond.',
  cal: 'Six battements par seconde, le rythme de la somnolence et de la méditation.',
  att: 'Dix battements par seconde, le rythme de l\'éveil calme, yeux fermés.',
  ene: 'Quinze battements par seconde, le rythme de l\'attention active.' };
const SAIT = '<p><b>Les battements.</b> Deux notes très proches se mélangent, et le son se met à palpiter. Des essais trouvent un effet petit à moyen sur l\'anxiété et l\'attention, mais ils sont courts, souvent fragiles, et presque toujours faits avec un casque. L\'idée que le cerveau se cale sur ce rythme n\'est pas confirmée : sur 14 études, 5 la soutiennent et 8 la contredisent.</p><p><b>432 et 528 Hz.</b> C\'est l\'accord des notes. Leur pouvoir de guérison vient de la tradition, pas de la science. À 432 Hz, un essai sur 43 personnes trouve un cœur plus lent de deux battements par minute qu\'à 443 Hz. À 528 Hz, une petite étude sur 9 personnes trouve moins de tension.</p><p>Prends ce fond comme un son agréable qui accompagne la séance, pas comme un soin.</p>';
const GARDE = 'En cas d\'épilepsie ou de pacemaker, coupe les battements et demande l\'avis d\'un médecin. Garde un volume doux, et n\'écoute pas ces sons en conduisant.';
const nom = (k) => `${B[k].b} Hz, accord ${B[k].a} Hz`;
return {
  fiche: (k) => { const b = Ambiance.get().bat; return `<p class="mute"><b>${B[k].n} : ${b ? nom(k) : `accord ${B[k].a} Hz`}.</b> ${b ? DIT[k] : 'Notes tenues, sans battements.'}</p><details class="avis"><summary>Ce qu'on sait de ces fréquences</summary>${SAIT}<p>${GARDE} Le réglage « Battements » est dans les Réglages.</p></details>`; },
  reglages: () => `<h4>Fréquences adaptées</h4><p class="mute">L'application choisit selon le but de la séance. Pas besoin de casque.</p><ul class="fql">${Object.keys(B).map((k) => `<li><button data-fq="${k}" aria-label="Écouter ${B[k].n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><span><b>${B[k].n}</b><small>${nom(k)}. ${DIT[k]}</small></span></li>`).join('')}</ul><div class="cbs"><label class="cb"><input type="checkbox" data-s="bat"${Ambiance.get().bat ? ' checked' : ''}>Battements</label></div><p class="mute">${GARDE}</p><details class="avis"><summary>Ce qu'on sait de ces fréquences</summary>${SAIT}</details>`,
};
})();
