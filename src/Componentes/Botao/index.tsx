import styles from './styles.module.css'
import type { ButtonHTMLAttributes } from 'react'

interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement>{}

export function BotaoPadrao({className,children}:BotaoProps){
    return(
        <>
        <button className={`${styles.botao} ${className || ''}`}>
            {children}
        </button>
        </>
    )
}