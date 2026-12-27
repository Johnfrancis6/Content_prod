"""012: the French text of every line (one short spoken sentence style, fits the English slot). `python3 fr_lines.py` writes 02_story/script_fr_voice.md and script_fr.md."""
import json
from pathlib import Path
V = Path(__file__).resolve().parents[2]
FR = {
"01.01.01": "Deux consoles sur la ligne de départ. La GameCube de Nintendo, et la PlayStation 2. Sur le papier, celle de Nintendo est la plus puissante. Elle se vend à vingt-deux millions.",
"01.01.02": "La plus faible, à plus de cent soixante millions.",
"01.02.01": "Alors Nintendo fait une chose étrange. La fois d'après, il en construit une faible. Exprès. Elle se vend à plus de cent millions.",
"01.02.02": "L'homme de ce pari s'appelle Satoru Iwata. Il en sort gagnant. Quelques années plus tard, le même pari lui coûte la moitié de son salaire.",
"01.03.01": "Pourquoi Nintendo gagne-t-il avec la machine la plus faible ?",
"01.03.02": "Et pourquoi, un jour, ça ne marche plus ?",
"02.01.01": "C'est un ado avec une calculatrice de poche. Les autres s'en servent pour les maths. Lui, il y écrit un jeu de baseball. Pas de joueurs, pas de balle, juste des chiffres. Ses copains adorent.",
"02.01.02": "Des années plus tard, il dira que personne ne pouvait critiquer les graphismes. Il n'y en avait pas.",
"02.02.01": "Il entre dans un tout petit studio de jeux. Employé numéro cinq. Son père n'est pas vraiment ravi.",
"02.02.02": "Son père n'a pas tort. En 1993, le studio frôle la faillite. On nomme Iwata patron. Drôle de promotion.",
"02.02.03": "Il le redresse, avec l'aide de Nintendo. En 2002, on lui confie un problème plus gros. Nintendo lui-même.",
"02.03.01": "Imaginez Nintendo comme une boutique, dans une rue où tout le monde vend des bolides. Et tous les cinq ou six ans, un plus gros moteur.",
"02.03.02": "Nintendo aussi vend des bolides. Regardez ses quatre derniers. Chacun s'est moins vendu que le précédent. Si c'était un escalier, Iwata vient d'être embauché tout en bas.",
"02.04.01": "Genyo Takeda construit les machines. Il sait ce qui arrive quand on vend de la puissance.",
"02.04.02": "« Donnez-leur-en un, ils en demandent deux. Donnez-leur-en deux, la fois d'après ils en voudront cinq, pas trois. »",
"02.04.03": "Cette course, on ne la gagne pas. On ne fait que la payer. Et si on descendait de la voiture ?",
"03.01.01": "La réponse est dans la maison depuis plus de vingt ans. Elle commence dans un train.",
"03.01.02": "On raconte que Gunpei Yokoi, qui fait des jouets pour Nintendo, regarde un employé qui s'ennuie. L'homme joue avec sa calculatrice. Il ne calcule rien. Il appuie sur les touches.",
"03.01.03": "Yokoi, lui, voit un jouet.",
"03.01.04": "Un petit écran pas cher, quelques boutons. Les usines savent déjà les faire. Il en fait un jeu de poche. Il s'en vend plus de quarante millions.",
"03.02.01": "Il appelle ça la technologie fanée. On dirait une insulte. Il veut dire de vieilles pièces : pas chères, et testées depuis des années. Pensez à un vélo.",
"03.02.02": "Personne n'a besoin de réinventer la roue pour vous. La chaîne ? Votre grand-mère l'a testée. Tout ce qui peut casser a déjà cassé, sur le vélo d'un autre.",
"03.02.03": "Les vieilles pièces ont trois avantages. Elles coûtent moins, elles marchent, et elles laissent de l'argent et du temps pour une seule pièce nouvelle, que personne n'attend.",
"03.02.04": "Voilà la moitié de la réponse. Faible, ce n'est pas le but. C'est ce qui reste quand on garde son argent pour l'idée.",
"03.02.05": "La balade vous plaît ? Abonnez-vous, juste ici !",
"03.02.06": "D'accord. Mais dans une rue pleine de bolides, qui veut d'un vélo ?",
"04.01.01": "En 2005, devant une salle pleine de créateurs de jeux, Iwata pose une question gênante.",
"04.01.02": "« Pendant que nous dépensons toujours plus de temps et d'argent pour les mêmes joueurs, qui laissons-nous de côté ? »",
"04.01.03": "Regardez encore la rue. Vous voyez les voitures. Vous voyez les pilotes. Maintenant, regardez le trottoir.",
"04.01.04": "Votre mère. Votre voisine. Votre grand-père. Personne ne leur vend rien. Ils n'ont jamais demandé un plus gros moteur. Ils n'ont jamais voulu d'un bolide.",
"04.02.01": "La prochaine machine est faite pour leur salon. Elle s'appelle la Wii. Elle est petite, et elle reste allumée la nuit. Iwata veut donc que son ventilateur se taise. Il explique, en riant :",
"04.02.02": "« J'imaginais déjà les mères, partout, arracher la prise du mur. »",
"04.02.03": "Et puis il y a la pièce nouvelle : une manette qu'on agite. Le tennis ? On frappe. Le bowling ? On lance. Mamie n'ouvre pas le mode d'emploi. Elle frappe.",
"04.02.04": "Adieu, la lampe.",
"04.03.01": "En face, Sony vend la PlayStation 3. Une merveille. Selon une estimation, au lancement, chaque grand modèle lui coûte environ deux cent quarante dollars de plus que son prix.",
"04.03.02": "Drôle de boutique. Plus elle vend, plus la caisse est vide.",
"04.03.03": "La machine d'Iwata coûte moins de la moitié. Et Nintendo dit qu'elle rapportera dès le premier jour.",
"04.03.04": "Plus de cent millions de vélos. Dans une rue de bolides.",
"05.01.01": "Mais y a-t-il vraiment de l'argent dans les vélos ? Regardez où ils vont tous.",
"05.01.02": "Au bout de la rue, il y a un parc. Les manèges, ce sont les jeux. Et chaque manège demande un ticket.",
"05.01.03": "Et dans le parc de Nintendo, on n'entre que sur un vélo Nintendo.",
"05.02.01": "Prenez un vélo plus récent, la Switch. Cent cinquante-sept millions vendues. Et les tickets ? Presque un milliard six cents millions de jeux.",
"05.02.02": "Combien de tickets, pour chaque vélo ?",
"05.02.03": "Dix.",
"05.02.04": "On vend le vélo une fois. Le ticket, dix fois. Et récemment, environ les trois quarts de l'argent des jeux viennent des manèges de Nintendo.",
"05.03.01": "De vieilles pièces. De nouveaux cyclistes. Son propre parc. Voilà comment la machine la plus faible gagne.",
"05.03.02": "Vous avez votre ticket ? Abonnez-vous, pour ne pas rater le prochain tour.",
"05.03.03": "Iwata a la recette. Il recommence. Cette fois, il tombe.",
"06.01.01": "En 2012, il sort la suivante. La Wii U. Sa manette a un écran au milieu.",
"06.01.02": "En langage vélo : le même vélo, avec une petite table sur le guidon.",
"06.01.03": "« Pardon. C'est un nouveau vélo ? Ou une table pour l'ancien ? »",
"06.01.04": "Iwata l'admet lui-même : certains croient que c'est l'ancienne machine, avec une tablette.",
"06.01.05": "Et la table n'est pas donnée. Au lancement, chaque machine est vendue moins cher qu'elle ne coûte. Pendant ce temps, les téléphones changent les habitudes de tout le monde. Même celles de Mamie.",
"06.02.01": "Nintendo espérait en vendre neuf millions en un an. Il doit barrer le chiffre, et écrire moins de trois.",
"06.02.02": "Faible, ça n'a jamais été le secret. Ça offre seulement de la place pour une idée. Si personne ne comprend l'idée, il ne reste qu'une machine faible.",
"06.03.01": "L'entreprise perd de l'argent. Un an, puis deux. Bientôt trois. Dans beaucoup d'entreprises, on connaît la suite. On licencie.",
"06.03.02": "En 2013, quelqu'un demande à Iwata pourquoi Nintendo n'a supprimé aucun poste. Il répond :",
"06.03.03": "« Je doute sincèrement que des employés qui ont peur d'être licenciés puissent créer des jeux capables d'impressionner le monde entier. »",
"06.03.04": "En langage de boutique : personne n'invente un bon vélo en faisant ses cartons.",
"06.03.05": "Alors, qui paie ?",
"06.03.06": "Lui. Il avait déjà coupé son salaire en deux, en 2012, après un autre mauvais départ. En janvier 2014, il recommence.",
"06.04.01": "Quelqu'un lui rappelle le petit studio qu'il a sauvé. Cette fois, il aurait pu choisir la facilité, et démissionner. Pourquoi ne l'a-t-il pas fait ?",
"06.04.02": "« Je n'ai jamais envisagé la démission. »",
"06.04.03": "Mais que construire, quand votre dernière idée est encore en vitrine ?",
"07.01.01": "À l'atelier, une équipe prépare quelque chose. Pendant des années, Nintendo a fait deux sortes de machines : une pour la maison, une pour la poche.",
"07.01.02": "Et s'il n'y en avait qu'une ? On roule à la maison. On le plie. On l'emmène dans le train.",
"07.01.03": "Ce n'est pas l'œuvre d'Iwata seul. Les décisions finales reviennent à trois collègues plus jeunes. Mais il y a mis beaucoup d'idées, et beaucoup de temps.",
"07.02.01": "Et le temps, c'est justement ce qui lui manque.",
"07.02.02": "Le 11 juillet 2015, Satoru Iwata meurt. Il a cinquante-cinq ans.",
"07.03.01": "Vingt mois plus tard, le vélo est en vitrine. C'est la Switch.",
"07.03.02": "De vieilles pièces ? Sa puce avait été annoncée deux ans plus tôt. Une idée nouvelle ? On la comprend en une seconde. Et le parc attend, au bout de la rue.",
"07.03.03": "Elle devient la machine la plus vendue de l'histoire de Nintendo.",
"07.03.04": "Il n'en a jamais vu une seule se vendre.",
"08.01.01": "Aujourd'hui, le vélo de Nintendo a pris un moteur. Il s'appelle Switch 2. Ce n'est pas un moteur de bolide. Mais en septembre, son prix américain est monté à cinq cents dollars. Le double de la Wii.",
"08.01.02": "Et les bolides ne sont pas morts. La puissance peut gagner aussi : la PlayStation 5 vient de passer les cent millions.",
"08.01.03": "Nintendo se souvient-il encore pourquoi il est descendu de la voiture ?",
"09.01.01": "Pourquoi Nintendo gagne-t-il avec la machine la plus faible ? Les vieilles pièces la rendent bon marché. Ça laisse de la place pour une idée. L'idée amène des gens à qui personne ne vendait rien. Et les tickets paient l'idée suivante.",
"09.01.02": "Enlevez l'idée, et ce n'est plus qu'un vélo lent.",
"09.02.01": "Vous vous souvenez de la salle pleine de créateurs, en 2005 ? Voilà comment il s'était présenté.",
"09.02.02": "« Sur ma carte de visite, je suis président d'entreprise. Dans ma tête, je suis créateur de jeux. Mais dans mon cœur, je suis un joueur. »",
"09.02.03": "Et vous, quelle machine faible avez-vous le plus aimée ? Dites-le en commentaire.",
"09.02.04": "Cloche, like, partage. Et attention à la lampe.",
}
UP = ("L02.04.02", "L03.02.05", "L04.01.02", "L04.02.02", "L05.03.02", "L06.01.03", "L06.03.03", "L06.04.02", "L09.02.02", "L09.02.04")
TONE = {"hook": "accroche", "calm": "calme", "irony": "ironie", "reveal": "révélation", "tension": "tension", "question": "question"}
if __name__ == "__main__":
    s = json.loads((V / "02_story/script.json").read_text()); voice = ["# 012: French voice text (D-138): one entry per line of script.json", ""]; read = ["# 012 : le script en français, à lire", "", "> « Nintendo avait la console la plus puissante. Il a perdu. ». La voix anglaise fait foi ; ce texte est celui de la piste française.", ""]
    seen = set()
    for sec in s["sections"]:
        read += [f"## {sec.get('title') or sec['id']}", ""]
        for b in sec["blocks"]:
            for l in b["lines"]:
                k = l["id"][1:]; seen.add(k); up = " · voix aiguë" if l["id"] in UP else ""
                voice.append(f"- `{l['id']}` ({TONE[l.get('tone') or 'calm']}{up}) {FR[k]}"); read.append(FR[k])
            read.append("")
    assert seen == set(FR), seen ^ set(FR)
    (V / "02_story/script_fr_voice.md").write_text("\n".join(voice) + "\n"); (V / "02_story/script_fr.md").write_text("\n".join(read))
    print(len(seen), "lines")
