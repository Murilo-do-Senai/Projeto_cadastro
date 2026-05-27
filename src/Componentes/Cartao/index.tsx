import styles from './styles.module.css'
type props = {
    children:React.ReactNode;
    Titulo:String;
    Subtitulo:String;
    
}

export function Cartao({children,Titulo,Subtitulo,...rest}:props) {
    return (
        <>
        <div className={styles.cartao} >
            <div className={styles.titulos}>
            <h1 className={styles.Titulo1} {...rest}>{Titulo}</h1>
            <h2 className={styles.Titulo2} {...rest}>{Subtitulo}</h2>
            </div>
            {children}
            
            </div>
        </>
    )
}