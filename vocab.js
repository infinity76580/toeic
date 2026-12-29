// Vocabulaire : un thème par jour. Chaque ligne : anglais | français | phrase d'exemple
const VOCAB = [
{t:"Au bureau",w:`a meeting|une réunion|The meeting starts at nine in room four.
a colleague|un collègue|My colleague plays tennis with me on Sundays.
a schedule|un planning, un horaire|Please check the schedule before you leave.
a deadline|une date limite|The deadline for this report is Friday.
to attend|assister à (faux ami !)|All engineers must attend the safety training.
to postpone|reporter, repousser|We had to postpone the race because of the rain.
to submit|remettre, soumettre|Please submit your drawings before Friday.
available|disponible|Is Ms. Carter available this afternoon?
an agenda|un ordre du jour (faux ami !)|The first item on the agenda is the budget.
a department|un service|She works in the engineering department.
to be in charge of|être responsable de|Who is in charge of this project?
a supervisor|un responsable direct|Ask your supervisor to sign the form.
to handle|gérer, s'occuper de|I will handle the problem with the pipe.
office supplies|les fournitures de bureau|We need to order more office supplies.
to remind|rappeler (quelque chose à quelqu'un)|Please remind him to charge the car.
currently|actuellement (« actually » veut dire « en fait »)|The manager is currently out of the office.`},
{t:"Recrutement",w:`to hire|embaucher|The plant plans to hire twenty technicians.
an applicant|un candidat|Each applicant must know how to read a technical drawing.
to apply for|postuler à|She applied for the position last week.
a position|un poste|The position requires three years of experience.
a résumé|un CV (anglais américain)|Please attach your résumé to the email.
a job interview|un entretien d'embauche|His job interview lasted almost an hour.
qualified|qualifié|We are looking for a qualified technician.
a requirement|une exigence, une condition|A driver's license is a requirement for this race.
a salary|un salaire|The salary depends on your experience.
an employee|un salarié|Every employee receives a security badge.
an employer|un employeur|Her former employer wrote a reference letter.
full-time|à temps plein|He was offered a full-time contract at the plant.
a skill|une compétence|Patience is an important skill in fly fishing.
training|la formation|New staff receive two weeks of training.
to retire|prendre sa retraite|When I retire, I will go fishing every week.
to be promoted|être promu|She was promoted to branch manager.`},
{t:"Voyages et transports",w:`a flight|un vol|Our flight to Guadalajara was canceled.
to board|embarquer|Passengers may now board at gate twelve.
a delay|un retard|There is a delay at the border because of the weather.
luggage|les bagages (indénombrable)|My luggage stayed in Mexico for two days.
a boarding pass|une carte d'embarquement|Please have your boarding pass ready.
to book|réserver|I would like to book the karting track for ten people.
a reservation|une réservation|I have a reservation under the name of Clark.
a round trip|un aller-retour|A round trip to Mexico is cheaper in November.
the fare|le prix du billet|The bus fare went up last month.
a departure|un départ|Check the departure time on the screen.
to arrive|arriver|The train should arrive in ten minutes.
an itinerary|un itinéraire de voyage|The agency sent me a detailed itinerary.
a destination|une destination|What is your final destination?
to rent a car|louer une voiture|We rented an electric car at the airport.
crowded|bondé|The platform is always crowded in the morning.
a traffic jam|un embouteillage|The car showed us a traffic jam on the map.`},
{t:"Achats et commandes",w:`to purchase|acheter|He purchased a new guitar last weekend.
an order|une commande|Your order of fishing equipment will be shipped tomorrow.
a receipt|un ticket de caisse, un reçu|Keep your receipt in case of a problem.
a refund|un remboursement|The shop gave me a full refund for the jacket.
a discount|une remise|Club members get a ten percent discount on tennis shoes.
to deliver|livrer|We deliver to your home for free.
a customer|un client|A customer is trying on a blue shirt.
in stock|en stock|This racing game is no longer in stock.
an item|un article|One item is missing from my order.
affordable|abordable|It is hard to find an affordable single malt.
a warranty|une garantie|The battery comes with an eight-year warranty.
to return|rendre, retourner|You may return the product within thirty days.
a sale|une vente, des soldes|The winter sale ends on Saturday.
to exchange|échanger|I would like to exchange this polo shirt for a larger one.
a shipment|une expédition, un envoi|The shipment arrived two days late.
defective|défectueux|We will replace the defective parts.`},
{t:"Argent et banque",w:`an invoice|une facture (entre entreprises)|Please pay the invoice within thirty days.
a bill|une facture, une addition|The electricity bill is higher since we bought the car.
an account|un compte|I would like to open a bank account.
a loan|un prêt|The bank approved our loan yesterday.
to afford|avoir les moyens de|We cannot afford a new boat this year.
a budget|un budget|The marketing budget was reduced.
an expense|une dépense|Travel expenses must be approved in advance.
a profit|un bénéfice|The company made a profit last year.
to increase|augmenter|Sales increased by fifteen percent.
to decrease|diminuer|The number of complaints decreased in May.
an estimate|un devis, une estimation|Could you send us an estimate for the charging station?
a fee|des frais|There is a small fee for late payment.
income|le revenu|His income is higher than last year.
to save|économiser, sauvegarder|Driving slowly will save a lot of battery.
a payment|un paiement|We have not received your payment yet.
to reimburse|rembourser (des frais)|The company will reimburse your hotel costs.`},
{t:"Hôtel et restaurant",w:`the front desk|la réception|Please return your key to the front desk.
to check in|s'enregistrer à l'arrivée|Guests can check in after three o'clock.
to check out|régler et quitter l'hôtel|We need to check out before eleven.
a guest|un client d'hôtel, un invité|Breakfast is free for all hotel guests.
to include|inclure|The price includes a helmet and two races.
a meal|un repas|He always orders red meat for his main meal.
to serve|servir|Dinner is served from six to ten.
a banquet|un banquet|The banquet will be held in the main hall.
to recommend|recommander|Can you recommend a good whiskey from Scotland?
a view|une vue|All our rooms have a view of the river.
a complaint|une réclamation|The manager listened to the guest's complaint.
to cater|assurer le service traiteur|A local company will cater the barbecue.
a chef|un chef cuisinier (faux ami !)|The chef prepares a new menu every week.
a dish|un plat|This Mexican dish is made with grilled beef.
fully booked|complet|The hotel is fully booked this weekend.
convenient|pratique|This location is very convenient for charging your car.`},
{t:"Réunions et téléphone",w:`to call back|rappeler (au téléphone)|I will call you back in ten minutes.
to leave a message|laisser un message|Would you like to leave a message?
to hold the line|rester en ligne|Please hold the line while I check.
to reach someone|joindre quelqu'un|You can reach me on my cell phone.
an appointment|un rendez-vous (médecin, bureau…)|I have an appointment to have my guitar repaired.
to reschedule|déplacer à une autre date|Can we reschedule our call for Thursday?
to confirm|confirmer|I am calling to confirm your reservation.
to cancel|annuler|They had to cancel the tennis tournament.
to discuss|discuter de (sans « about »)|We need to discuss the size of the pipe.
to agree|être d'accord|I agree with your suggestion.
a suggestion|une suggestion|Thank you for your helpful suggestion.
to look forward to|attendre avec impatience (+ -ing)|I look forward to visiting the distillery.
to forward|transférer (un message)|Could you forward this email to the team?
an attachment|une pièce jointe|The attachment is too large to open.
to be on time|être à l'heure|Please be on time for the presentation.
to take notes|prendre des notes|She took notes during the meeting.`},
{t:"Usine et production",w:`a factory|une usine|The factory makes flexible pipes for the sea.
a plant|une usine, une plante|The new plant will open next spring.
equipment|le matériel (indénombrable)|All equipment must be checked every week.
to manufacture|fabriquer|They manufacture equipment for the energy industry.
a warehouse|un entrepôt|The boxes are stored in the warehouse.
safety|la sécurité (accidents)|Safety is our first priority.
to wear|porter (un vêtement)|Drivers must wear a helmet on the track.
an assembly line|une chaîne de montage|The assembly line stopped for two hours.
to repair|réparer|A technician came to repair the machine.
maintenance|l'entretien|The elevator is closed for maintenance.
raw materials|les matières premières|The price of raw materials is rising.
a supplier|un fournisseur|We found a cheaper supplier in Spain.
to inspect|inspecter, contrôler|An engineer inspects the pipes every morning.
a shift|un poste, une équipe (horaires)|He is working the night shift this week.
heavy|lourd|The barbecue is too heavy to lift alone.
to operate|faire fonctionner|Only trained staff can operate this machine.`},
{t:"Informatique",w:`a computer|un ordinateur|My computer is very slow today.
software|les logiciels (indénombrable)|The new software is easy to use.
to install|installer|The technician will install the charger tonight.
a password|un mot de passe|You should change your password regularly.
to update|mettre à jour|The car updates its software at night.
a device|un appareil|Connect the game console to this device.
a screen|un écran|The speed appears on the big screen.
to print|imprimer|Could you print ten copies of this document?
a printer|une imprimante|The printer on the second floor is broken.
out of order|en panne|The coffee machine is out of order.
to fix|réparer|It took an hour to fix the problem.
technical support|l'assistance technique|Call technical support if you need help.
to download|télécharger|You can download the whole series before your flight.
a file|un fichier, un dossier|I saved the drawing in the shared folder.
to replace|remplacer|We will replace all the old monitors.
reliable|fiable|This is the most reliable electric car on the market.`},
{t:"Marketing et ventes",w:`an advertisement|une publicité|I saw your advertisement in the newspaper.
to advertise|faire de la publicité|They advertise their products on the radio.
to launch|lancer|The company will launch a new racing game in March.
a brand|une marque|This American clothing brand is popular in Europe.
a survey|un sondage, une enquête|The survey shows that customers are satisfied.
a campaign|une campagne|The campaign was a great success.
to promote|promouvoir|The actor travels a lot to promote his new film.
a trend|une tendance|The report describes the latest market trends.
a competitor|un concurrent|Our main competitor lowered its prices.
sales figures|les chiffres de vente|The sales figures are better than expected.
a sample|un échantillon|Would you like a sample of our oldest whiskey?
to attract|attirer|The new design should attract more customers.
a trade show|un salon professionnel|We met several clients at the offshore trade show.
feedback|un retour, des avis (indénombrable)|We received positive feedback from our clients.
a target|un objectif, une cible|The team reached its sales target.
successful|qui a du succès, réussi|The product launch was very successful.`},
{t:"Immobilier et travaux",w:`a building|un bâtiment|The building has twelve floors.
a tenant|un locataire|The tenant pays the rent on the first of the month.
the rent|le loyer|The rent includes water and heating.
a lease|un bail|We signed a three-year lease.
to renovate|rénover|They plan to renovate the tennis club this summer.
a floor|un étage, un sol|Our office is on the third floor.
construction|la construction, les travaux|Construction will begin in September.
an architect|un architecte|The architect showed us the plans.
to move|déménager, bouger|We will move to a larger office in May.
a location|un emplacement (faux ami !)|This is a perfect location for a store.
spacious|spacieux|The garden is spacious enough for a barbecue.
a landlord|un propriétaire (qui loue)|The landlord agreed to fix the roof.
a neighborhood|un quartier|It is a quiet neighborhood with many cats.
furniture|les meubles (indénombrable)|The furniture will be delivered on Tuesday.
a ladder|une échelle|A man is standing on a ladder.
to complete|terminer, achever|The work should be completed by June.`},
{t:"Santé et sécurité",w:`a patient|un patient|The patient is waiting in the next room.
a prescription|une ordonnance|You need a prescription for this medicine.
an injury|une blessure (faux ami !)|He stopped playing tennis because of a knee injury.
sick leave|un arrêt maladie|She has been on sick leave since Monday.
insurance|l'assurance|Does your insurance cover this treatment?
a pharmacy|une pharmacie|The pharmacy closes at seven.
healthy|sain, en bonne santé|The cafeteria offers healthy meals.
a procedure|une procédure|Follow the safety procedure at all times.
an emergency|une urgence|Use this exit in case of emergency.
to prevent|empêcher, prévenir|These rules help prevent accidents.
a treatment|un traitement|The treatment lasts about six weeks.
to avoid|éviter (+ -ing)|Avoid driving fast on wet roads.
aware|conscient, au courant|Are you aware of the new rules?
to allow|autoriser, permettre|Cats are not allowed on the plane without a box.
a warning|un avertissement|There is a warning sign on the door.
mandatory|obligatoire|A helmet is mandatory for all drivers.`},
{t:"Événements et loisirs",w:`an event|un événement|The karting event will take place outdoors.
to take place|avoir lieu|The ceremony takes place every year.
to register|s'inscrire|You must register for the tournament before Friday.
a venue|un lieu (d'événement)|The venue can hold two hundred people.
an exhibition|une exposition|The exhibition opens to the public on Sunday.
a performance|une représentation, un résultat|The guitar performance starts at eight.
an audience|un public|The audience enjoyed the last episode.
a speaker|un orateur, un intervenant|Our first speaker is Dr. Lee.
to hold an event|organiser, tenir un événement|We hold a workshop every month.
an award|un prix, une récompense|She received an award for her work.
to celebrate|fêter|We are celebrating his birthday with a barbecue.
an invitation|une invitation|Thank you for your kind invitation.
free of charge|gratuit|Parking is free of charge after six.
a refreshment|un rafraîchissement|Refreshments will be served after the talk.
to look for|chercher|I am looking for the main entrance.
outdoors|en plein air|The concert will be held outdoors.`},
{t:"Contrats et administration",w:`an agreement|un accord|Both companies signed the agreement.
to sign|signer|Please sign at the bottom of the page.
a contract|un contrat|The contract ends in December.
to renew|renouveler|Would you like to renew your streaming subscription?
a policy|une politique, un règlement|The shop's return policy has changed.
to approve|approuver|The director approved the plan.
to require|exiger, nécessiter|This job requires good language skills.
a form|un formulaire|Please fill out this form.
to fill out|remplir (un document)|I filled out the application online.
according to|selon, d'après|According to the report, sales are up.
a delay in payment|un retard de paiement|We apologize for the delay in payment.
a lawyer|un avocat|A lawyer will review the contract.
to provide|fournir|The club provides rackets and balls.
regarding|concernant|I am writing regarding your invoice.
effective|efficace, en vigueur|The new policy is effective from May first.
to meet a deadline|respecter une date limite|We worked late to meet the deadline.`},
{t:"Mots qui relient",w:`however|cependant|The price is high; however, the quality is excellent.
therefore|donc, par conséquent|He was sick; therefore, he stayed at home.
although|bien que|Although it was raining, they lit the barbecue.
despite|malgré (+ nom)|Despite the rain, he caught three fish.
because of|à cause de (+ nom)|The road is closed because of an accident.
in addition|de plus|In addition, the track offers free parking.
instead of|au lieu de|I took the electric car instead of the train.
unless|à moins que|The store is closed on Sunday unless it is a holiday.
until|jusqu'à (durée)|The office is open until six.
by|au plus tard (date limite)|Please answer by Friday.
during|pendant (+ nom)|Phones are not allowed during the film.
while|pendant que (+ phrase)|Please wait while the car is charging.
as soon as|dès que|Call me as soon as the race starts.
due to|en raison de|The flight was canceled due to fog.
such as|tel que|He likes sports such as tennis and karting.
so that|afin que|Speak slowly so that everyone understands.`},
{t:"Votre univers",w:`a race|une course|The last race of the day starts at five.
to win|gagner|He won the race by two seconds.
a track|un circuit, une piste|The track is closed when it rains.
the speed|la vitesse|The speed is limited to sixty in this area.
to charge|recharger, faire payer|It takes thirty minutes to charge the car.
a trip|un voyage|Our trip to Guadalajara lasted two weeks.
abroad|à l'étranger|She has worked abroad for six years.
an episode|un épisode|We watched the first episode last night.
a character|un personnage|My favorite character dies at the end.
a river|une rivière, un fleuve|There are many fish in this river.
to catch|attraper|He hopes to catch a big fish today.
a barrel|un tonneau, un baril|The whiskey stays in the barrel for twelve years.
taste|le goût|This single malt has a strong taste of smoke.
to grill|griller|We are going to grill some steaks tonight.
to practice|s'entraîner|I practice the guitar for twenty minutes a day.
a pipe|un tuyau|This pipe is made of steel and plastic.`}
].map((x,i)=>({id:'v'+(i+1),t:x.t,w:x.w.split('\n').map((l,j)=>{const[e,f,s]=l.split('|');return{id:'v'+(i+1)+'-'+(j+1),e,f,s}})}));
if(typeof module!=='undefined')module.exports={VOCAB};
