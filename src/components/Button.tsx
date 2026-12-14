// Steg 2 · En återanvändbar knapp.                                //vi bygger en knappkomponent som kan användas över allt på webbsidan
// UPPGIFT: Rendera en <button type="button"> som visar children.    // skapa en knapp med typen button, texten på knappen ska vara det som skickas in till children
//   - className: `${styles.knapp} ${styles[variant]}`              //propen className ska ha två styles
//   - disabled ska styras av prop:en disabled                       //disabled styrs av prop disabled, om ngn klicka rär den avstängd
//   - variant har standardvärdet "primar" (redan satt nedan)       //default värde primar
import type { ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonProps = {
    //Mall Interface ButtonProps
    children: ReactNode
    variant?: 'primar' | 'sekundar'
    disabled?: boolean
}

export default function Button({
    children,
    variant = 'primar',
    disabled = false
}: ButtonProps) {
    //ButtonProps
    //  void styles;
    //  void children;
    //  void variant;
    // void disabled;
    return (
        <button
            type="button"
            className={`${styles.knapp} ${styles[variant]}`}
            disabled={disabled}
        >
            {children}
        </button>
    )
}
