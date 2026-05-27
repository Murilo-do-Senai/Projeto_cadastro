import styles from './styles.module.css';
import type { InputHTMLAttributes } from 'react';

interface InputsProps extends
InputHTMLAttributes<HTMLInputElement>{}

export function DefaultInputs({className,...rest}:InputsProps) {
    return (
        <>
        <label></label>
        <input 
        className={`${styles.input}
         ${className || ''}`} {...rest}
         />
        </>
    )
}