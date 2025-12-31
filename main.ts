/******************************
 * VOCABULAIRE PÉDAGOGIQUE
 ******************************/

enum OuiNon {
    //% block="OUI"
    OUI = 1,
    //% block="NON"
    NON = 0
}

enum CapteurAscenseur {
    //% block="fin de course haut"
    FinCourseHaut,
    //% block="fin de course bas"
    FinCourseBas,
    //% block="bouton appel haut"
    BoutonHaut,
    //% block="bouton appel bas"
    BoutonBas
}

enum ActionAscenseur {
    //% block="monter"
    Monter,
    //% block="descendre"
    Descendre,
    //% block="arrêter"
    Arreter
}

enum Voyant {
    //% block="voyant haut"
    Haut,
    //% block="voyant bas"
    Bas
}

/******************************
 * MAPPING MATÉRIEL (INTERNE)
 ******************************/

function pinCapteur(capteur: CapteurAscenseur): DigitalPin {
    switch (capteur) {
        case CapteurAscenseur.FinCourseHaut: return DigitalPin.P1
        case CapteurAscenseur.FinCourseBas: return DigitalPin.P15
        case CapteurAscenseur.BoutonHaut: return DigitalPin.P14
        case CapteurAscenseur.BoutonBas: return DigitalPin.P0
    }
}

function pinMonter(): DigitalPin {
    return DigitalPin.P12
}

function pinDescendre(): DigitalPin {
    return DigitalPin.P8
}

function pinVoyantHaut(): DigitalPin {
    return DigitalPin.P2
}

function pinVoyantBas(): DigitalPin {
    return DigitalPin.P16
}

/******************************
 * BLOCS MAKECODE (ÉLÈVES)
 ******************************/

/**
 * Extension pédagogique pour ascenseur
 */
//% color=#6a329f weight=100 icon="\uf239"
namespace ascenseur {

    /**
     * Indique si un capteur est activé
     */
    //% block="capteur %capteur activé"
    export function capteurActif(capteur: CapteurAscenseur): OuiNon {
        return pins.digitalReadPin(pinCapteur(capteur)) == 1
            ? OuiNon.OUI
            : OuiNon.NON
    }

    /**
     * Version logique pour les conditions "si"
     */
    //% block="capteur %capteur est activé"
    export function capteur(capteur: CapteurAscenseur): boolean {
        return pins.digitalReadPin(pinCapteur(capteur)) == 1
    }

    /**
     * Commande le moteur de l'ascenseur
     */
    //% block="moteur ascenseur : %action"
    export function moteur(action: ActionAscenseur): void {
        switch (action) {
            case ActionAscenseur.Monter:
                pins.digitalWritePin(pinMonter(), 1)
                pins.digitalWritePin(pinDescendre(), 0)
                break

            case ActionAscenseur.Descendre:
                pins.digitalWritePin(pinMonter(), 0)
                pins.digitalWritePin(pinDescendre(), 1)
                break

            case ActionAscenseur.Arreter:
                pins.digitalWritePin(pinMonter(), 0)
                pins.digitalWritePin(pinDescendre(), 0)
                break
        }
    }

    /**
     * Commande les voyants
     */
    //% block="allumer %voyant"
    export function voyantOn(voyant: Voyant): void {
        if (voyant == Voyant.Haut) {
            pins.digitalWritePin(pinVoyantHaut(), 1)
        } else {
            pins.digitalWritePin(pinVoyantBas(), 1)
        }
    }

    //% block="éteindre %voyant"
    export function voyantOff(voyant: Voyant): void {
        if (voyant == Voyant.Haut) {
            pins.digitalWritePin(pinVoyantHaut(), 0)
        } else {
            pins.digitalWritePin(pinVoyantBas(), 0)
        }
    }
}
