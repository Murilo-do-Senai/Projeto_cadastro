import styles from './styles.module.css';
import { DefaultInputs } from '../Componentes/Inputs'
import { Cartao } from '../Componentes/Cartao';
import {Pencil,X} from 'lucide-react';

export interface Curso{
    id:string;
    nome:string;
    periodo:string;
}

interface ListaCursoProps{
    cursos:Curso[];
    aoEditar:(curso:Curso)=>void;
    aoExcluir:(id:string)=>void;
}


export function ListarCurso({cursos,aoEditar,aoExcluir}:ListaCursoProps){


    return (
        <>
        <Cartao Titulo={"Listas de Cursos"} Subtitulo={""}>
        <section className={styles.listaContainer}>

            <h2 className={styles.titulo}>
                Lista de Cursos
            </h2>

            <div className={styles.buscarContainer}>
                <DefaultInputs
                type='text'
                placeholder='buscar pelo nome'/>
            </div>

            <table className={styles.tabela}>
                <thead>
                <tr>

                    <th>Curso</th>
                    <th>Periodo</th>
                    <th>Ações</th>

                </tr>
                </thead>

                <tbody>
                    {cursos.map((curso)=>(
                        <tr key={curso.id}>
                            <td>{curso.nome}</td>
                            <td>{curso.periodo}</td>
                            <td>
                                <button 
                                className={styles.actionButton} 
                                title='Editar' 
                                onClick={()=>aoEditar(curso)}>

                                    <span><Pencil size={18}></Pencil></span>

                                </button>

                                <button 
                                className={`${styles.actionButton} ${styles.btnExcluir}`} 
                                title='Excluir' 
                                onClick={()=>aoExcluir(curso.id)}>

                                    <span><X size={18}></X></span>

                                </button>

                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </section>

        </Cartao>
        </>
    )
}