import style from './styles.module.css'
type props ={
    children:React.ReactNode;
}
export function Container({children}:props) {
    return (
        <>
        <div className={style.container}>{children}</div>
        </>
    )
}