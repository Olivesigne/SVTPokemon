const CARD_DATABASE = {
    evil: [
        {
            id: 'bacterie',
            name: 'Bactérie',
            type: 'evil',
            hp: 40,
            maxHp: 40,
            attack: { name: 'Charge', damage: 10, effect: 'pile' },
            weakness: 'Phagocyte',
            resistance: null,
            count: 4,
            evolution: { from: null, to: 'bacterie_dev', condition: 'kill' },
            emoji: '🦠',
            scientificInfo: "Les bactéries sont des micro-organismes. Elles peuvent se reproduire rapidement par multiplication et certaines sont pathogènes, causant des infections dans l'organisme."
        },
        {
            id: 'virus',
            name: 'Virus',
            type: 'evil',
            hp: 40,
            maxHp: 40,
            attack: { name: 'Charge', damage: 10, effect: 'pile' },
            weakness: 'Phagocyte',
            resistance: null,
            count: 4,
            evolution: { from: null, to: 'virus_dev', condition: 'kill' },
            emoji: '🦠',
            scientificInfo: "Les virus sont des agents infectieux qui ne peuvent se multiplier qu'en infectant une cellule. Ils détournent le fonctionnement de la cellule."
        },
        {
            id: 'bacterie_dev',
            name: 'Bactérie Développée',
            type: 'evil',
            hp: 90,
            maxHp: 90,
            attack: { name: 'Méga Charge', damage: 50, effect: null },
            weakness: 'Phagocyte',
            resistance: null,
            count: 3,
            evolution: { from: 'bacterie', to: null },
            emoji: '🦠',
            scientificInfo: "Quand les bactéries trouvent un environnement favorable, elles se multiplient exponentiellement."
        },
        {
            id: 'virus_dev',
            name: 'Virus Développé',
            type: 'evil',
            hp: 80,
            maxHp: 80,
            attack: { name: 'Infection', damage: 40, effect: 'poison' },
            weakness: 'Phagocyte',
            resistance: null,
            count: 3,
            evolution: { from: 'virus', to: 'cellule_infectee', condition: 'evolution_card' },
            emoji: '🦠',
            scientificInfo: "Les virus évolués ont optimisé leur capacité d'infection."
        },
        {
            id: 'cellule_infectee',
            name: 'Cellule infectée par un virus',
            type: 'evil',
            hp: 110,
            maxHp: 110,
            attack: { name: 'Offensive', damage: 50, effect: 'pile_bonus' },
            weakness: 'Lymphocyte',
            resistance: null,
            count: 2,
            evolution: { from: 'virus_dev', to: null },
            emoji: '🧬',
            scientificInfo: "Une cellule infectée devient une usine à virus et ne s'arrête pas d'en reproduire."
        }
    ],
    good: [
        {
            id: 'globule_blanc',
            name: 'Globule Blanc',
            type: 'good',
            hp: 70,
            maxHp: 70,
            attack: { name: 'Charge', damage: 40, effect: null },
            weakness: 'Bactérie développée',
            resistance: null,
            count: 4,
            evolution: { from: null, to: 'armee_globules', condition: 'kill' },
            emoji: '⚪',
            scientificInfo: "Les leucocytes (globules blancs) sont les cellules de défense du système immunitaire. Ils patrouillent dans le sang et les tissus, détectant et neutralisant les agents pathogènes. Il existe plusieurs types : lymphocytes, phagocytes ..."
        },
        {
            id: 'phagocyte',
            name: 'Phagocyte',
            type: 'good',
            hp: 30,
            maxHp: 30,
            attack: { name: 'Phagocytose', damage: 50, effect: null },
            weakness: null,
            resistance: null,
            count: 4,
            evolution: { from: null, to: 'armee_phagocytes', condition: 'kill' },
            emoji: '🔴',
            scientificInfo: "Les phagocytes sont les acteurs de phagocytose : ils attrapent et digèrent les bactéries et virus."
        },
        {
            id: 'armee_globules',
            name: 'Armée de globules blancs',
            type: 'good',
            hp: 110,
            maxHp: 110,
            attack: { name: 'Méga Charge', damage: 60, effect: 'pile_bonus' },
            weakness: null,
            resistance: null,
            count: 2,
            evolution: { from: 'globule_blanc', to: null },
            emoji: '⚪',
            scientificInfo: "Lors d'une infection, les globules blancs se multiplient rapidement pour éliminer plus efficacement l'ennemi"
        },
        {
            id: 'armee_phagocytes',
            name: 'Armée de phagocytes',
            type: 'good',
            hp: 90,
            maxHp: 90,
            attack: { name: 'Méga phagocytose', damage: 70, effect: null },
            weakness: null,
            resistance: null,
            count: 3,
            evolution: { from: 'phagocyte', to: null },
            emoji: '🔴',
            scientificInfo: "Une armée de phagocytes sert à éliminer l'ennemi plus rapidement."
        },
        {
            id: 'lymphocyte',
            name: 'Lymphocyte',
            type: 'good',
            hp: 80,
            maxHp: 80,
            attack: { name: 'Piège', damage: 50, effect: 'virus_bonus' },
            weakness: null,
            resistance: null,
            count: 3,
            evolution: { from: 'phagocyte', to: null },
            emoji: '🟡',
            scientificInfo: "Les lymphocytes (T et B) constituent l'immunité adaptative. Les lymphocytes T tueurs détectent et détruisent les cellules infectées. Les lymphocytes B produisent des anticorps spécifiques qui neutralisent les virus."
        }
    ],
    items: [
        {
            id: 'soin',
            name: 'Soin',
            type: 'item',
            effect: 'heal_50',
            count: 1,
            emoji: '💊',
            scientificInfo: "Représente les médicaments anti-inflammatoires et les traitements qui aident les cellules immunitaires à récupérer. Dans le corps, certaines molécules comme les interleukines régulent l'inflammation et favorisent la guérison."
        },
        {
            id: 'rappel',
            name: 'Rappel',
            type: 'item',
            effect: 'revive_75',
            count: 1,
            emoji: '✨',
            scientificInfo: "Symbolise la régénération cellulaire et les cellules souches qui peuvent remplacer les cellules détruites. Le système immunitaire a une capacité remarquable à se reconstituer après une infection."
        },
        {
            id: 'evolution',
            name: 'Evolution',
            type: 'item',
            effect: 'evolve',
            count: 1,
            emoji: '🧬',
            scientificInfo: "Représente l'activation et la différenciation cellulaire. Les signaux chimiques (cytokines) peuvent transformer des cellules immunitaires immatures en combattants spécialisés plus puissants, adaptés à la menace spécifique."
        },
        {
            id: 'coup_poker',
            name: 'Coup de poker',
            type: 'item',
            effect: 'damage_50_percent',
            count: 1,
            emoji: '🎰',
            scientificInfo: "Symbolise les traitements agressifs comme les antibiotiques puissants ou les antiviraux qui peuvent rapidement réduire la charge pathogène, mais comportent des risques d'effets secondaires s'ils sont mal utilisés."
        }
    ]
};

let gameState = {
    initialized: false,
    playerTeam: null,
    opponentTeam: null,
    turn: 1,
    phase: "player",
    currentPlayer: "player",
    playerHealth: 100,
    opponentHealth: 100,
    playerDeck: [],
    opponentDeck: [],
    playerHand: [],
    opponentHand: [],
    playerGraveyard: [],
    opponentGraveyard: [],
    playerActivePokemon: null,
    opponentActivePokemon: null,
    poisonCounters: { player: 0, opponent: 0 },
    turnActions: { attack: false, item: false },
    actionLog: []
};

function selectTeam(team) {
    gameState.playerTeam = team;
    gameState.opponentTeam = team === 'good' ? 'evil' : 'good';

    document.querySelector('.team-btn.selected')?.classList.remove('selected');
    event.target.classList.add('selected');

    if(team === 'good') {
        showInfoPopup(
            "🛡️ Vous avez choisi les Gentils !",
            "Vous incarnez le système immunitaire ! Vos globules blancs, phagocytes et lymphocytes défendent l'organisme contre les infections. Le système immunitaire est une armée complexe de cellules qui travaillent ensemble pour détecter, combattre et éliminer les bactéries, virus et autres agents pathogènes. C'est une bataille microscopique qui se déroule constamment dans notre corps !"
        );
    } else {
        showInfoPopup(
            "☠️ Vous avez choisi les Méchants !",
            "Vous incarnez les agents pathogènes ! Vos bactéries et virus tentent d'infecter l'organisme. Les pathogènes ont développé des stratégies d'attaque sophistiquées au fil de millions d'années d'évolution : détournement cellulaire, multiplication rapide, évasion immunitaire... Leur objectif : se reproduire en exploitant les ressources de l'hôte."
        );
    }

    setTimeout(() => {
        initGame();
    }, 5000);
}

function initGame() {
    if (gameState.initialized) return;

    document.getElementById('teamSelector').style.display = 'none';
    document.getElementById('gameInfo').style.display = 'flex';
    document.getElementById('gameBoard').style.display = 'grid';
    document.getElementById('gameControls').style.display = 'flex';

    document.getElementById('playerTeamName').textContent =
        gameState.playerTeam === 'good' ? '🛡️ Gentils' : '☠️ Méchants';
    document.getElementById('opponentTeamName').textContent =
        gameState.opponentTeam === 'good' ? '🛡️ Gentils' : '☠️ Méchants';

    gameState.playerDeck = createDeck(gameState.playerTeam);
    gameState.opponentDeck = createDeck(gameState.opponentTeam);

    shuffleDeck(gameState.playerDeck);
    shuffleDeck(gameState.opponentDeck);

    for(let i = 0; i < 7; i++) {
        drawCard('player', false);
        drawCard('opponent', false);
    }

    gameState.initialized = true;
    updateTurnIndicator();
    updateActionStatus();
    updateDisplay();
    logAction(`🎮 ${gameState.playerTeam === 'good' ? 'Les Gentils' : 'Les Méchants'} contre ${gameState.opponentTeam === 'good' ? 'les Gentils' : 'les Méchants'} !`);
    logAction("🎯 Jouez votre première créature !");
    logAction("💡 Vous pouvez faire 1 attaque et utiliser 1 objet par tour maximum.");

    setTimeout(() => {
        showRulesModal();
    }, 1000);
}

function createDeck(team) {
    let deck = [];

    CARD_DATABASE[team].forEach(cardTemplate => {
        for(let i = 0; i < cardTemplate.count; i++) {
            deck.push({
                ...cardTemplate,
                uniqueId: Date.now() + Math.random(),
                hp: cardTemplate.hp
            });
        }
    });

    CARD_DATABASE.items.forEach(cardTemplate => {
        for(let i = 0; i < cardTemplate.count; i++) {
            deck.push({
                ...cardTemplate,
                uniqueId: Date.now() + Math.random()
            });
        }
    });

    return deck;
}

function shuffleDeck(deck) {
    for(let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function drawCard(player, updateUI = true) {
    const isPlayer = player === 'player';
    const deck = isPlayer ? gameState.playerDeck : gameState.opponentDeck;
    const hand = isPlayer ? gameState.playerHand : gameState.opponentHand;

    if(deck.length > 0) {
        const card = deck.pop();
        hand.push(card);

        if(isPlayer) {
            logAction(`🎴 Vous piochez ${card.name}`);

            if(card.scientificInfo) {
                showInfoPopup(
                    `🔬 ${card.emoji} ${card.name}`,
                    card.scientificInfo
                );
            }
        } else {
            logAction(`🤖 L'adversaire pioche une carte`);
        }

        if(updateUI) updateDisplay();
    }
}

function showInfoPopup(title, message) {
    const popup = document.getElementById('infoPopup');
    popup.innerHTML = `
                <h3>${title}</h3>
                <p>${message}</p>
            `;
    popup.style.display = 'block';

    setTimeout(() => {
        popup.style.display = 'none';
    }, 4000);
}

function showRulesModal() {
    document.getElementById('rulesModal').style.display = 'block';
}

function closeRulesModal() {
    document.getElementById('rulesModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('rulesModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

function createCard(card, owner) {
    const teamClass = card.type === 'good' ? 'good-card' :
        card.type === 'evil' ? 'evil-card' : 'item-card';

    let cardContent = `
                <div class="card ${teamClass}" onclick="selectCard('${card.uniqueId}', '${owner}')" data-id="${card.uniqueId}">
                    <div class="team-indicator ${card.type === 'good' ? 'good-indicator' : card.type === 'evil' ? 'evil-indicator' : ''}">${card.type === 'good' ? '🛡️' : card.type === 'evil' ? '☠️' : '⚙️'}</div>
                    <div class="card-front">
                        <div class="card-image">${card.emoji}</div>
                        <div class="card-name">${card.name}</div>
            `;

    if(card.type !== 'item') {
        cardContent += `
                    <div class="card-stats">
                        <span>❤️ ${card.hp}/${card.maxHp}</span>
                    </div>
                    <div class="card-attack">
                        <div class="attack-name">${card.attack.name}</div>
                        <div>Dégâts: ${card.attack.damage}</div>
                        ${card.attack.effect ? `<div>Effet: ${getEffectDescription(card.attack.effect)}</div>` : ''}
                    </div>
                    ${owner === 'player' && gameState.playerActivePokemon?.uniqueId === card.uniqueId && gameState.phase === 'player' && !gameState.turnActions.attack ?
            `<button class="btn attack-btn" onclick="useAttack('${card.uniqueId}')">Attaquer</button>` : ''}
                `;

        if(card.weakness || card.resistance) {
            cardContent += `<div class="weakness-resistance">`;
            if(card.weakness) cardContent += `<div class="weakness">Faible: ${card.weakness}</div>`;
            if(card.resistance) cardContent += `<div class="resistance">Résiste: ${card.resistance}</div>`;
            cardContent += `</div>`;
        }
    } else {
        cardContent += `
                    <div class="card-effect">
                        ${getItemDescription(card.effect)}
                    </div>
                    ${owner === 'player' && gameState.phase === 'player' && !gameState.turnActions.item ? `<button class="btn item-btn" onclick="useItem('${card.uniqueId}')">Utiliser</button>` : ''}
                `;
    }

    cardContent += `</div></div>`;
    return cardContent;
}

function getEffectDescription(effect) {
    switch(effect) {
        case 'pile': return '+10 si pile à 🪙';
        case 'poison': return '+10 au prochain tour';
        case 'pile_bonus': return '+20 si pile à 🪙';
        case 'virus_bonus': return '+20 vs cellule infectée';
        default: return '';
    }
}

function getItemDescription(effect) {
    switch(effect) {
        case 'heal_50': return 'Régénère 50% des PV du pokémon';
        case 'revive_75': return 'Ressuscite un pokémon avec 75% de ses PV';
        case 'evolve': return 'Fait évoluer un pokémon';
        case 'damage_50_percent': return 'Enlève 50% des PV du pokémon adverse';
        default: return '';
    }
}

function selectCard(cardId, owner) {
    if(owner !== 'player') return;

    const card = gameState.playerHand.find(c => c.uniqueId == cardId);
    if(!card) return;

    if(card.type === 'item') {
        return;
    }

    if(!gameState.playerActivePokemon) {
        playCreature(card, 'player');
    } else {
        logAction("❌ Vous avez déjà une créature active !");
    }
}

function playCreature(card, player) {
    const isPlayer = player === 'player';

    if(isPlayer) {
        gameState.playerActivePokemon = card;
        gameState.playerHand = gameState.playerHand.filter(c => c.uniqueId !== card.uniqueId);
        logAction(`🎯 Vous jouez ${card.name} !`);
    } else {
        gameState.opponentActivePokemon = card;
        gameState.opponentHand = gameState.opponentHand.filter(c => c.uniqueId !== card.uniqueId);
        logAction(`🤖 L'adversaire joue ${card.name} !`);
    }

    updateDisplay();
}

function useAttack(cardId) {
    if(gameState.phase !== 'player') {
        logAction("❌ Ce n'est pas votre tour !");
        return;
    }

    if(gameState.turnActions.attack) {
        logAction("❌ Vous avez déjà attaqué ce tour !");
        return;
    }

    const attacker = gameState.playerActivePokemon;
    const target = gameState.opponentActivePokemon;

    if(!attacker || !target) {
        logAction("❌ Pas de créature en combat !");
        return;
    }

    if(attacker.uniqueId != cardId) {
        logAction("❌ Ce n'est pas votre créature active !");
        return;
    }

    gameState.turnActions.attack = true;
    performAttack(attacker, target, 'player');
    updateActionStatus();

    if(gameState.turnActions.attack && gameState.turnActions.item) {
        setTimeout(() => {
            logAction("🔄 Toutes vos actions utilisées, passage au tour adverse...");
            setTimeout(switchToOpponentTurn, 1500);
        }, 1000);
    }
}

function performAttack(attacker, target, attackerOwner) {
    let damage = attacker.attack.damage;
    const attackName = attacker.attack.name;

    switch(attacker.attack.effect) {
        case 'pile':
        case 'pile_bonus':
            const coinResult = flipCoin();
            if(coinResult) {
                const bonus = attacker.attack.effect === 'pile_bonus' ? 20 : 10;
                damage += bonus;
                logAction(`🪙 Pile ! +${bonus} dégâts bonus !`);
            } else {
                logAction(`🪙 Face ! Pas de bonus.`);
            }
            break;

        case 'poison':
            if(attackerOwner === 'player') {
                gameState.poisonCounters.opponent = 10;
            } else {
                gameState.poisonCounters.player = 10;
            }
            logAction(`☠️ ${target.name} est empoisonné ! (+10 dégâts au prochain tour)`);
            break;

        case 'virus_bonus':
            if(target.id === 'cellule_infectee') {
                damage += 20;
                logAction(`🦠 Bonus contre cellule infectée ! +20 dégâts !`);
            }
            break;
    }

    if(target.weakness && attacker.name.includes(target.weakness)) {
        damage = Math.floor(damage * 1.5);
        logAction(`💥 Faiblesse exploitée ! Dégâts augmentés !`);
    }

    target.hp -= damage;
    logAction(`💥 ${attacker.name} utilise ${attackName} ! ${damage} dégâts à ${target.name} !`);

    if(target.hp <= 0) {
        handleKO(target, attacker, attackerOwner);
    }

    updateDisplay();
}

function handleKO(koedCreature, killer, killerOwner) {
    logAction(`💀 ${koedCreature.name} est K.O. !`);

    if(killerOwner === 'player') {
        gameState.opponentGraveyard.push(koedCreature);
        gameState.opponentActivePokemon = null;
        gameState.opponentHealth -= 20;

        checkEvolution(killer, 'player');

        setTimeout(() => {
            const nextCreature = gameState.opponentHand.find(c => c.type !== 'item');
            if(nextCreature) {
                playCreature(nextCreature, 'opponent');
            }
        }, 1500);

    } else {
        gameState.playerGraveyard.push(koedCreature);
        gameState.playerActivePokemon = null;
        gameState.playerHealth -= 20;

        checkEvolution(killer, 'opponent');

        logAction("🎯 Choisissez votre prochaine créature !");
    }
}

function checkEvolution(creature, owner) {
    if(!creature.evolution || !creature.evolution.to) return;

    if(creature.evolution.condition === 'kill') {
        const evolutionData = findCardData(creature.evolution.to);
        if(evolutionData) {
            const evolvedCreature = {
                ...evolutionData,
                uniqueId: creature.uniqueId,
                hp: evolutionData.hp
            };

            if(owner === 'player') {
                gameState.playerActivePokemon = evolvedCreature;
            } else {
                gameState.opponentActivePokemon = evolvedCreature;
            }

            logAction(`✨ ${creature.name} évolue en ${evolvedCreature.name} !`);
        }
    }
}

function findCardData(cardId) {
    for(let team of ['good', 'evil']) {
        const found = CARD_DATABASE[team].find(c => c.id === cardId);
        if(found) return found;
    }
    return null;
}

function useItem(cardId) {
    if(gameState.phase !== 'player') {
        logAction("❌ Ce n'est pas votre tour !");
        return;
    }

    if(gameState.turnActions.item) {
        logAction("❌ Vous avez déjà utilisé un objet ce tour !");
        return;
    }

    const item = gameState.playerHand.find(c => c.uniqueId == cardId);
    if(!item || item.type !== 'item') return;

    gameState.turnActions.item = true;

    switch(item.effect) {
        case 'heal_50':
            if(gameState.playerActivePokemon) {
                const healAmount = Math.floor(gameState.playerActivePokemon.maxHp * 0.5);
                gameState.playerActivePokemon.hp = Math.min(
                    gameState.playerActivePokemon.hp + healAmount,
                    gameState.playerActivePokemon.maxHp
                );
                logAction(`💊 ${gameState.playerActivePokemon.name} récupère ${healAmount} PV !`);
            } else {
                logAction("❌ Aucune créature à soigner !");
                gameState.turnActions.item = false;
                return;
            }
            break;

        case 'revive_75':
            if(gameState.playerGraveyard.length > 0) {
                const deadCreature = gameState.playerGraveyard.pop();
                deadCreature.hp = Math.floor(deadCreature.maxHp * 0.75);
                gameState.playerHand.push(deadCreature);
                logAction(`✨ ${deadCreature.name} est ressuscité avec ${deadCreature.hp} PV !`);
            } else {
                logAction("❌ Aucune créature dans le cimetière !");
                gameState.turnActions.item = false;
                return;
            }
            break;

        case 'evolve':
            if(gameState.playerActivePokemon && gameState.playerActivePokemon.evolution?.to) {
                const evolutionData = findCardData(gameState.playerActivePokemon.evolution.to);
                if(evolutionData) {
                    const oldName = gameState.playerActivePokemon.name;
                    gameState.playerActivePokemon = {
                        ...evolutionData,
                        uniqueId: gameState.playerActivePokemon.uniqueId,
                        hp: evolutionData.hp
                    };
                    logAction(`🧬 ${oldName} évolue en ${gameState.playerActivePokemon.name} !`);
                }
            } else {
                logAction("❌ Impossible d'évoluer cette créature !");
                gameState.turnActions.item = false;
                return;
            }
            break;

        case 'damage_50_percent':
            if(gameState.opponentActivePokemon) {
                const damage = Math.floor(gameState.opponentActivePokemon.hp * 0.5);
                gameState.opponentActivePokemon.hp -= damage;
                logAction(`🎰 Coup de poker ! ${damage} dégâts à ${gameState.opponentActivePokemon.name} !`);

                if(gameState.opponentActivePokemon.hp <= 0) {
                    handleKO(gameState.opponentActivePokemon, {name: "Coup de poker"}, 'player');
                }
            } else {
                logAction("❌ Aucune cible adverse !");
                gameState.turnActions.item = false;
                return;
            }
            break;
    }

    gameState.playerHand = gameState.playerHand.filter(c => c.uniqueId !== item.uniqueId);
    updateActionStatus();
    updateDisplay();

    if(gameState.turnActions.attack && gameState.turnActions.item) {
        setTimeout(() => {
            logAction("🔄 Toutes vos actions utilisées, passage au tour adverse...");
            setTimeout(switchToOpponentTurn, 1500);
        }, 1000);
    }
}

function flipCoin() {
    return Math.random() < 0.5;
}

function opponentTurn() {
    if(!gameState.opponentActivePokemon && gameState.opponentHand.length > 0) {
        const creature = gameState.opponentHand.find(c => c.type !== 'item');
        if(creature) {
            playCreature(creature, 'opponent');
        }
    }

    let actionsUsed = { attack: false, item: false };

    const items = gameState.opponentHand.filter(c => c.type === 'item');
    if(items.length > 0 && Math.random() < 0.4) {
        const item = items[0];
        useOpponentItem(item);
        actionsUsed.item = true;
    }

    setTimeout(() => {
        if(gameState.opponentActivePokemon && gameState.playerActivePokemon && !actionsUsed.attack) {
            performAttack(gameState.opponentActivePokemon, gameState.playerActivePokemon, 'opponent');
            actionsUsed.attack = true;
        }

        setTimeout(() => {
            drawCard('opponent', false);
            logAction(`🤖 L'adversaire termine son tour et pioche.`);

            checkWinCondition();

            setTimeout(switchToPlayerTurn, 1000);
        }, 1500);

    }, 1000);
}

function useOpponentItem(item) {
    switch(item.effect) {
        case 'heal_50':
            if(gameState.opponentActivePokemon) {
                const healAmount = Math.floor(gameState.opponentActivePokemon.maxHp * 0.5);
                gameState.opponentActivePokemon.hp = Math.min(
                    gameState.opponentActivePokemon.hp + healAmount,
                    gameState.opponentActivePokemon.maxHp
                );
                logAction(`🤖 L'adversaire soigne ${gameState.opponentActivePokemon.name} (+${healAmount} PV) !`);
            }
            break;

        case 'damage_50_percent':
            if(gameState.playerActivePokemon) {
                const damage = Math.floor(gameState.playerActivePokemon.hp * 0.5);
                gameState.playerActivePokemon.hp -= damage;
                logAction(`🤖 L'adversaire utilise Coup de poker ! ${damage} dégâts !`);

                if(gameState.playerActivePokemon.hp <= 0) {
                    handleKO(gameState.playerActivePokemon, {name: "Coup de poker"}, 'opponent');
                }
            }
            break;
    }

    gameState.opponentHand = gameState.opponentHand.filter(c => c.uniqueId !== item.uniqueId);
}

function endTurn() {
    if(gameState.phase !== 'player') {
        logAction("❌ Ce n'est pas votre tour !");
        return;
    }

    switchToOpponentTurn();
}

function switchToOpponentTurn() {
    gameState.phase = 'opponent';
    gameState.turnActions = { attack: false, item: false };

    applyPoisonDamage();

    updateTurnIndicator();
    logAction(`🤖 Tour de l'adversaire...`);

    disablePlayerActions();

    setTimeout(opponentTurn, 1500);
}

function switchToPlayerTurn() {
    gameState.phase = 'player';
    gameState.turn++;
    gameState.turnActions = { attack: false, item: false };

    drawCard('player');

    updateTurnIndicator();
    updateActionStatus();
    logAction(`🎯 Tour ${gameState.turn} - C'est votre tour !`);

    enablePlayerActions();
    updateDisplay();
}

function updateTurnIndicator() {
    const indicator = document.getElementById('turnIndicator');
    if(gameState.phase === 'player') {
        indicator.textContent = 'Votre tour';
        indicator.style.color = '#27ae60';
    } else {
        indicator.textContent = 'Tour adverse';
        indicator.style.color = '#e74c3c';
    }
}

function updateActionStatus() {
    const status = document.getElementById('actionStatus');
    const attackStatus = gameState.turnActions.attack ? '❌' : '✅';
    const itemStatus = gameState.turnActions.item ? '❌' : '✅';
    status.innerHTML = `Actions: Attaque ${attackStatus} | Objet ${itemStatus}`;
}

function disablePlayerActions() {
    const endTurnBtn = document.getElementById('endTurnBtn');
    endTurnBtn.disabled = true;
    endTurnBtn.style.opacity = '0.5';
}

function enablePlayerActions() {
    const endTurnBtn = document.getElementById('endTurnBtn');
    endTurnBtn.disabled = false;
    endTurnBtn.style.opacity = '1';
}

function applyPoisonDamage() {
    if(gameState.poisonCounters.player > 0) {
        if(gameState.playerActivePokemon) {
            gameState.playerActivePokemon.hp -= gameState.poisonCounters.player;
            logAction(`☠️ Poison ! ${gameState.poisonCounters.player} dégâts à votre créature !`);

            if(gameState.playerActivePokemon.hp <= 0) {
                handleKO(gameState.playerActivePokemon, {name: "Poison"}, 'opponent');
            }
        }
        gameState.poisonCounters.player = 0;
    }

    if(gameState.poisonCounters.opponent > 0) {
        if(gameState.opponentActivePokemon) {
            gameState.opponentActivePokemon.hp -= gameState.poisonCounters.opponent;
            logAction(`☠️ Poison ! ${gameState.poisonCounters.opponent} dégâts à la créature adverse !`);

            if(gameState.opponentActivePokemon.hp <= 0) {
                handleKO(gameState.opponentActivePokemon, {name: "Poison"}, 'player');
            }
        }
        gameState.poisonCounters.opponent = 0;
    }
}

function checkWinCondition() {
    if(gameState.playerHealth <= 0) {
        logAction("💀 DÉFAITE ! Vous avez perdu tous vos PV !");
        setTimeout(() => alert("Défaite ! L'adversaire a gagné !"), 500);
    } else if(gameState.opponentHealth <= 0) {
        logAction("🏆 VICTOIRE ! Vous avez vaincu l'adversaire !");
        setTimeout(() => alert("Victoire ! Vous avez gagné !"), 500);
    } else if(gameState.playerDeck.length === 0) {
        logAction("📚 Plus de cartes ! Défaite par deck vide !");
        setTimeout(() => alert("Défaite ! Plus de cartes dans votre deck !"), 500);
    }
}

function resetGame() {
    gameState = {
        initialized: false,
        playerTeam: null,
        opponentTeam: null,
        turn: 1,
        phase: "player",
        currentPlayer: "player",
        playerHealth: 100,
        opponentHealth: 100,
        playerDeck: [],
        opponentDeck: [],
        playerHand: [],
        opponentHand: [],
        playerGraveyard: [],
        opponentGraveyard: [],
        playerActivePokemon: null,
        opponentActivePokemon: null,
        poisonCounters: { player: 0, opponent: 0 },
        turnActions: { attack: false, item: false },
        actionLog: []
    };

    document.getElementById('teamSelector').style.display = 'flex';
    document.getElementById('gameInfo').style.display = 'none';
    document.getElementById('gameBoard').style.display = 'none';
    document.getElementById('gameControls').style.display = 'none';

    document.querySelector('.team-btn.selected')?.classList.remove('selected');

    document.getElementById('battleLog').innerHTML = '';
    document.getElementById('playerHand').innerHTML = '';

    logAction('🎮 Nouvelle partie ! Choisissez votre camp !');
}

function updateDisplay() {
    if(!gameState.initialized) return;

    document.getElementById('playerHealth').textContent = Math.max(0, gameState.playerHealth);
    document.getElementById('opponentHealth').textContent = Math.max(0, gameState.opponentHealth);
    document.getElementById('playerHealthBar').style.width = `${Math.max(0, gameState.playerHealth)}%`;
    document.getElementById('opponentHealthBar').style.width = `${Math.max(0, gameState.opponentHealth)}%`;

    document.getElementById('playerDeckCount').textContent = gameState.playerDeck.length;
    document.getElementById('opponentDeckCount').textContent = gameState.opponentDeck.length;
    document.getElementById('playerGraveyardCount').textContent = gameState.playerGraveyard.length;
    document.getElementById('opponentGraveyardCount').textContent = gameState.opponentGraveyard.length;

    document.getElementById('currentTurn').textContent = gameState.turn;

    updateTurnIndicator();
    if(gameState.phase === 'player') {
        updateActionStatus();
    }

    const playerActiveDiv = document.getElementById('playerActivePokemon');
    if(gameState.playerActivePokemon) {
        playerActiveDiv.innerHTML = createCard(gameState.playerActivePokemon, 'player');
    } else {
        playerActiveDiv.innerHTML = '<div class="card-name">Aucune créature active</div>';
    }

    const opponentActiveDiv = document.getElementById('opponentActivePokemon');
    if(gameState.opponentActivePokemon) {
        opponentActiveDiv.innerHTML = createCard(gameState.opponentActivePokemon, 'opponent');
    } else {
        opponentActiveDiv.innerHTML = '<div class="card-name">Aucune créature active</div>';
    }

    const handDiv = document.getElementById('playerHand');
    if(gameState.playerHand.length > 0) {
        handDiv.innerHTML = gameState.playerHand.map(card =>
            createCard(card, 'player')
        ).join('');
    } else {
        handDiv.innerHTML = '<div style="color: rgba(255,255,255,0.7); font-style: italic; padding: 20px;">Aucune carte en main</div>';
    }
}

function logAction(message) {
    const logDiv = document.getElementById('battleLog');
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `${new Date().toLocaleTimeString()} - ${message}`;
    logDiv.appendChild(entry);
    logDiv.scrollTop = logDiv.scrollHeight;

    gameState.actionLog.push(message);
}

window.addEventListener('load', () => {
    logAction('🎮 Bienvenue dans Gentils vs Méchants !');
    logAction('🎯 Choisissez votre camp pour commencer...');
    logAction('📋 Règles: 1 attaque + 1 objet maximum par tour !');

    setTimeout(() => {
        showInfoPopup(
            "🧬 Bataille Cellulaire : La Guerre Microscopique",
            "Dans ce jeu, vous allez revivre la bataille quotidienne qui se déroule dans notre corps ! Le système immunitaire affronte constamment des millions de bactéries et virus. C'est une guerre invisible mais vitale, où chaque cellule joue un rôle crucial dans notre survie. Prêt à découvrir ce monde fascinant ?"
        );
    }, 1000);
});
